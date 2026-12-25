#!/usr/bin/env python3
"""Local HTTP server + safe localhost-only subject/chapter JSON API for DAV Quiz."""

import functools
import http.server
import json
import os
import re
import shutil
import socket
import sys
import threading
import urllib.parse
import urllib.request
import webbrowser

ROOT_DIR = os.path.dirname(os.path.abspath(__file__))
DATA_DIR = os.path.join(ROOT_DIR, "data")
SLUG_RE = re.compile(r"^[a-z0-9][a-z0-9_-]{0,63}$")
MAX_BODY_BYTES = 15 * 1024 * 1024
LOCAL_IPS = {"127.0.0.1", "::1", "::ffff:127.0.0.1"}


def read_json(path, default=None):
    try:
        with open(path, encoding="utf-8") as f:
            return json.load(f)
    except Exception:
        return default


def write_json(path, data):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    tmp_path = f"{path}.tmp"
    with open(tmp_path, "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=2)
        f.write("\n")
    os.replace(tmp_path, path)


def subject_dir(slug: str) -> str:
    if not SLUG_RE.match(slug):
        raise ValueError("Mã môn học không hợp lệ (chỉ gồm chữ thường, số, - và _).")
    resolved = os.path.realpath(os.path.join(DATA_DIR, slug))
    data_real = os.path.realpath(DATA_DIR)
    if not resolved.startswith(data_real + os.sep):
        raise ValueError("Đường dẫn không hợp lệ.")
    return resolved


def scan_subject(slug: str) -> dict:
    sdir = subject_dir(slug)
    meta = read_json(os.path.join(sdir, "subject.json"), {}) or {}
    chapters = read_json(os.path.join(sdir, "chapters.json"), []) or []

    chapter_files = sorted(
        f for f in os.listdir(sdir) if re.fullmatch(r"questions_chapter_(\d+)\.json", f)
    )
    total_questions = 0
    for fname in chapter_files:
        items = read_json(os.path.join(sdir, fname), [])
        if isinstance(items, list):
            total_questions += len(items)

    return {
        "id": slug,
        "name": meta.get("name") or slug.upper(),
        "shortName": meta.get("shortName") or slug.upper(),
        "desc": meta.get("desc") or "",
        "chapterCount": max(len(chapters), len(chapter_files)),
        "questionCount": total_questions,
    }


def list_all_subjects(sync_index: bool = False) -> list:
    os.makedirs(DATA_DIR, exist_ok=True)
    existing_index = read_json(os.path.join(DATA_DIR, "subjects.json"), []) or []
    order = {item.get("id"): idx for idx, item in enumerate(existing_index) if isinstance(item, dict)}

    found = []
    for entry in sorted(os.listdir(DATA_DIR)):
        full = os.path.join(DATA_DIR, entry)
        if not os.path.isdir(full) or not SLUG_RE.match(entry):
            continue
        has_meta = os.path.exists(os.path.join(full, "subject.json"))
        has_ch = os.path.exists(os.path.join(full, "chapters.json"))
        has_q = any(re.fullmatch(r"questions_chapter_\d+\.json", f) for f in os.listdir(full))
        if has_meta or has_ch or has_q:
            found.append(scan_subject(entry))

    found.sort(key=lambda s: (order.get(s["id"], 9999), s["id"]))

    if sync_index:
        index_payload = [
            {
                "id": s["id"],
                "name": s["name"],
                "shortName": s["shortName"],
                "desc": s["desc"],
            }
            for s in found
        ]
        write_json(os.path.join(DATA_DIR, "subjects.json"), index_payload)

    return found


class QuizRequestHandler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Cache-Control", "no-store, no-cache, must-revalidate, max-age=0")
        self.send_header("Pragma", "no-cache")
        super().end_headers()

    def _is_local_client(self) -> bool:
        return self.client_address[0] in LOCAL_IPS

    def _send_json(self, status: int, payload: dict):
        body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def _read_body_json(self):
        try:
            length = int(self.headers.get("Content-Length", "0"))
        except ValueError:
            raise ValueError("Content-Length không hợp lệ.")
        if length <= 0:
            return {}
        if length > MAX_BODY_BYTES:
            raise ValueError("Dữ liệu quá lớn (vượt quá 15MB).")
        raw = self.rfile.read(length)
        try:
            return json.loads(raw.decode("utf-8"))
        except Exception as exc:
            raise ValueError(f"JSON gửi lên không hợp lệ: {exc}")

    def do_GET(self):
        parsed = urllib.parse.urlsplit(self.path)
        path = parsed.path

        if path == "/api/health":
            self._send_json(200, {"ok": True, "writable": self._is_local_client()})
            return

        if path == "/api/subjects":
            subjects = list_all_subjects(sync_index=False)
            self._send_json(200, {"ok": True, "subjects": subjects})
            return

        super().do_GET()

    def do_POST(self):
        parsed = urllib.parse.urlsplit(self.path)
        path = parsed.path

        if not path.startswith("/api/"):
            self._send_json(404, {"ok": False, "error": "Not found"})
            return

        if not self._is_local_client():
            self._send_json(403, {"ok": False, "error": "Chỉ cho phép ghi dữ liệu từ localhost."})
            return

        try:
            data = self._read_body_json()

            # POST /api/subjects -> create or update subject folder
            if path == "/api/subjects":
                slug = str(data.get("id", "")).strip().lower()
                name = str(data.get("name", "")).strip()
                short_name = str(data.get("shortName", "")).strip() or name or slug.upper()
                desc = str(data.get("desc", "")).strip()
                if not name:
                    raise ValueError("Thiếu tên môn học.")
                sdir = subject_dir(slug)
                os.makedirs(sdir, exist_ok=True)

                meta_path = os.path.join(sdir, "subject.json")
                existing_meta = read_json(meta_path, {}) or {}
                meta = {
                    "id": slug,
                    "name": name,
                    "shortName": short_name,
                    "desc": desc or existing_meta.get("desc") or f"Ôn tập trắc nghiệm môn {name}.",
                    "formulas": existing_meta.get("formulas", []),
                }
                write_json(meta_path, meta)

                ch_path = os.path.join(sdir, "chapters.json")
                if not os.path.exists(ch_path):
                    write_json(ch_path, [])

                subjects = list_all_subjects(sync_index=True)
                self._send_json(201, {"ok": True, "subject": scan_subject(slug), "subjects": subjects})
                return

            # POST /api/subjects/<slug>/meta -> update subject metadata / formulas
            m_meta = re.fullmatch(r"/api/subjects/([a-z0-9_-]+)/meta", path)
            if m_meta:
                slug = m_meta.group(1)
                sdir = subject_dir(slug)
                if not os.path.isdir(sdir):
                    self._send_json(404, {"ok": False, "error": f"Không tìm thấy thư mục môn {slug}."})
                    return
                meta_path = os.path.join(sdir, "subject.json")
                meta = read_json(meta_path, {"id": slug}) or {"id": slug}
                meta["id"] = slug
                if "name" in data and str(data["name"]).strip():
                    meta["name"] = str(data["name"]).strip()
                if "shortName" in data and str(data["shortName"]).strip():
                    meta["shortName"] = str(data["shortName"]).strip()
                if "desc" in data and str(data["desc"]).strip():
                    meta["desc"] = str(data["desc"]).strip()
                if isinstance(data.get("formulas"), list):
                    mode = str(data.get("formulasMode", "replace")).strip().lower()
                    if mode == "append":
                        existing_f = meta.get("formulas") if isinstance(meta.get("formulas"), list) else []
                        meta["formulas"] = existing_f + data["formulas"]
                    else:
                        meta["formulas"] = data["formulas"]
                meta.pop("essays", None)
                write_json(meta_path, meta)
                subjects = list_all_subjects(sync_index=True)
                self._send_json(
                    200,
                    {
                        "ok": True,
                        "file": f"data/{slug}/subject.json",
                        "formulaCount": len(meta.get("formulas", [])),
                        "subject": scan_subject(slug),
                        "subjects": subjects,
                    },
                )
                return

            # POST /api/subjects/<slug>/chapters/<ch> -> write questions_chapter_<ch>.json
            m_ch = re.fullmatch(r"/api/subjects/([a-z0-9_-]+)/chapters/(\d+)", path)
            if m_ch:
                slug = m_ch.group(1)
                ch_num = int(m_ch.group(2))
                if ch_num < 1 or ch_num > 99:
                    raise ValueError("Số chương phải nằm trong khoảng 1 đến 99.")

                sdir = subject_dir(slug)
                os.makedirs(sdir, exist_ok=True)

                questions_list = data.get("questions")
                if not isinstance(questions_list, list) or not questions_list:
                    raise ValueError("Danh sách câu hỏi phải là mảng không rỗng.")

                mode = str(data.get("mode", "replace")).strip().lower()
                ch_title = str(data.get("title", "")).strip()
                q_path = os.path.join(sdir, f"questions_chapter_{ch_num}.json")

                if mode == "append" and os.path.exists(q_path):
                    existing_qs = read_json(q_path, [])
                    if not isinstance(existing_qs, list):
                        existing_qs = []
                    used_ids = {str(q.get("id", "")) for q in existing_qs if isinstance(q, dict)}
                    next_num = len(existing_qs) + 1
                    appended_qs = []
                    for item in questions_list:
                        if not isinstance(item, dict):
                            continue
                        copied = dict(item)
                        qid = str(copied.get("id", "")).strip()
                        if not qid or qid in used_ids:
                            while f"CH{ch_num:02d}_Q{next_num:03d}" in used_ids:
                                next_num += 1
                            qid = f"CH{ch_num:02d}_Q{next_num:03d}"
                            copied["id"] = qid
                            next_num += 1
                        used_ids.add(qid)
                        appended_qs.append(copied)
                    final_questions = existing_qs + appended_qs
                    added_count = len(appended_qs)
                else:
                    final_questions = questions_list
                    added_count = len(questions_list)

                write_json(q_path, final_questions)

                # Ensure subject.json exists
                meta_path = os.path.join(sdir, "subject.json")
                if not os.path.exists(meta_path):
                    subj_name = str(data.get("subjectName", "")).strip() or slug.upper()
                    write_json(
                        meta_path,
                        {
                            "id": slug,
                            "name": subj_name,
                            "shortName": subj_name,
                            "desc": f"Ôn tập trắc nghiệm môn {subj_name}.",
                            "formulas": [],
                        },
                    )

                # Update chapters.json
                ch_path = os.path.join(sdir, "chapters.json")
                chapters = read_json(ch_path, []) or []
                updated = False
                for entry in chapters:
                    if Number_eq(entry.get("id"), ch_num):
                        if ch_title and ch_title != f"Chương {ch_num}":
                            entry["title"] = ch_title
                        entry["count"] = len(final_questions)
                        updated = True
                        break
                if not updated:
                    chapters.append(
                        {
                            "id": ch_num,
                            "title": ch_title or f"Chương {ch_num}",
                            "desc": "",
                            "topics": [],
                            "count": len(final_questions),
                        }
                    )
                chapters.sort(key=lambda c: int(c.get("id", 0)))
                write_json(ch_path, chapters)

                subjects = list_all_subjects(sync_index=True)
                self._send_json(
                    200,
                    {
                        "ok": True,
                        "file": f"data/{slug}/questions_chapter_{ch_num}.json",
                        "count": len(final_questions),
                        "added": added_count,
                        "mode": mode,
                        "chapters": chapters,
                        "subjects": subjects,
                    },
                )
                return

            self._send_json(404, {"ok": False, "error": "Endpoint không tồn tại."})
        except ValueError as exc:
            self._send_json(400, {"ok": False, "error": str(exc)})
        except Exception as exc:
            self._send_json(500, {"ok": False, "error": f"Lỗi máy chủ: {exc}"})

    def do_DELETE(self):
        parsed = urllib.parse.urlsplit(self.path)
        path = parsed.path

        if not path.startswith("/api/"):
            self._send_json(404, {"ok": False, "error": "Not found"})
            return

        if not self._is_local_client():
            self._send_json(403, {"ok": False, "error": "Chỉ cho phép xóa dữ liệu từ localhost."})
            return

        try:
            m_ch = re.fullmatch(r"/api/subjects/([a-z0-9_-]+)/chapters/(\d+)", path)
            if m_ch:
                slug = m_ch.group(1)
                ch_num = int(m_ch.group(2))
                sdir = subject_dir(slug)
                q_path = os.path.join(sdir, f"questions_chapter_{ch_num}.json")
                if os.path.exists(q_path):
                    os.remove(q_path)
                ch_path = os.path.join(sdir, "chapters.json")
                chapters = [c for c in (read_json(ch_path, []) or []) if not Number_eq(c.get("id"), ch_num)]
                write_json(ch_path, chapters)
                subjects = list_all_subjects(sync_index=True)
                self._send_json(200, {"ok": True, "chapters": chapters, "subjects": subjects})
                return

            m_subj = re.fullmatch(r"/api/subjects/([a-z0-9_-]+)", path)
            if m_subj:
                slug = m_subj.group(1)
                all_subjs = list_all_subjects(sync_index=False)
                if len(all_subjs) <= 1:
                    raise ValueError("Cần giữ lại ít nhất 1 môn học trong thư mục data/.")
                sdir = subject_dir(slug)
                if os.path.isdir(sdir):
                    shutil.rmtree(sdir)
                subjects = list_all_subjects(sync_index=True)
                self._send_json(200, {"ok": True, "subjects": subjects})
                return

            self._send_json(404, {"ok": False, "error": "Endpoint không tồn tại."})
        except ValueError as exc:
            self._send_json(400, {"ok": False, "error": str(exc)})
        except Exception as exc:
            self._send_json(500, {"ok": False, "error": f"Lỗi máy chủ: {exc}"})


def Number_eq(val, target: int) -> bool:
    try:
        return int(val) == target
    except (TypeError, ValueError):
        return False


class DualStackServer(http.server.ThreadingHTTPServer):
    address_family = socket.AF_INET6
    allow_reuse_address = True

    def server_bind(self):
        self.socket.setsockopt(socket.IPPROTO_IPV6, socket.IPV6_V6ONLY, 0)
        super().server_bind()


class IPv4Server(http.server.ThreadingHTTPServer):
    address_family = socket.AF_INET
    allow_reuse_address = True


def is_quiz_server_running(port: int) -> bool:
    for host in ("127.0.0.1", "[::1]"):
        try:
            with urllib.request.urlopen(f"http://{host}:{port}/api/health", timeout=0.35) as resp:
                if resp.status == 200:
                    data = json.loads(resp.read().decode("utf-8"))
                    if data.get("ok") and data.get("writable"):
                        return True
        except Exception:
            continue
    return False


def bind_server(port: int, handler):
    try:
        return DualStackServer(("::", port), handler)
    except OSError as exc:
        if exc.errno in (socket.EAI_ADDRFAMILY, getattr(socket, "EAFNOSUPPORT", 97), 97, 10047):
            return IPv4Server(("127.0.0.1", port), handler)
        try:
            test = IPv4Server(("127.0.0.1", port), handler)
            return test
        except OSError:
            raise exc


def open_browser_later(url: str):
    if os.environ.get("NO_BROWSER") == "1":
        return

    def _open():
        try:
            webbrowser.open(url)
        except Exception:
            pass

    threading.Timer(0.4, _open).start()


def main():
    os.chdir(ROOT_DIR)
    try:
        requested_port = int(sys.argv[1]) if len(sys.argv) > 1 and sys.argv[1].strip() else 8000
    except ValueError:
        requested_port = 8000

    handler = functools.partial(QuizRequestHandler, directory=ROOT_DIR)
    server = None
    active_port = requested_port

    try:
        server = bind_server(requested_port, handler)
    except OSError:
        if is_quiz_server_running(requested_port):
            url = f"http://localhost:{requested_port}"
            print(f"DAV Quiz dang chay san tai {url}", flush=True)
            print("Dang mo trinh duyet... (Neu muon khoi dong lai server, hay tat cua so terminal cu truoc.)", flush=True)
            if os.environ.get("NO_BROWSER") != "1":
                try:
                    webbrowser.open(url)
                except Exception:
                    pass
            return

        for candidate in range(requested_port + 1, requested_port + 51):
            try:
                server = bind_server(candidate, handler)
                active_port = candidate
                print(f"Cong {requested_port} dang ban, tu dong chuyen sang cong {active_port}.", flush=True)
                break
            except OSError:
                continue

    if server is None:
        print(f"Khong tim duoc cong trong tu {requested_port} den {requested_port + 50}.", file=sys.stderr)
        sys.exit(1)

    url = f"http://localhost:{active_port}"
    print(f"DAV Quiz dang chay tai: {url}", flush=True)
    print("Nhan Ctrl+C de dung server.", flush=True)
    open_browser_later(url)

    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nDa dung server.")
    finally:
        server.server_close()


if __name__ == "__main__":
    main()

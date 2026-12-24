#!/usr/bin/env python3
"""Local HTTP server launcher for QTTCDN Study Space."""

import functools
import http.server
import os
import socket
import sys
import threading
import urllib.request
import webbrowser

ROOT_DIR = os.path.dirname(os.path.abspath(__file__))


class NoCacheHandler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Cache-Control", "no-store, no-cache, must-revalidate, max-age=0")
        self.send_header("Pragma", "no-cache")
        super().end_headers()


class DualStackServer(http.server.ThreadingHTTPServer):
    address_family = socket.AF_INET6
    allow_reuse_address = True

    def server_bind(self):
        self.socket.setsockopt(socket.IPPROTO_IPV6, socket.IPV6_V6ONLY, 0)
        super().server_bind()


class IPv4Server(http.server.ThreadingHTTPServer):
    address_family = socket.AF_INET
    allow_reuse_address = True


def is_qttcdn_running(port: int) -> bool:
    for host in ("127.0.0.1", "[::1]"):
        try:
            with urllib.request.urlopen(f"http://{host}:{port}/index.html", timeout=0.35) as resp:
                if resp.status == 200 and b"QTTCDN" in resp.read(2048):
                    return True
        except Exception:
            continue
    return False


def bind_server(port: int, handler):
    try:
        return DualStackServer(("::", port), handler)
    except OSError as exc:
        # Retry IPv4-only if IPv6 is unavailable on this host, otherwise propagate bind error
        if exc.errno in (socket.EAI_ADDRFAMILY, getattr(socket, "EAFNOSUPPORT", 97), 97, 10047):
            return IPv4Server(("127.0.0.1", port), handler)
        # Check if IPv4 is actually free vs truly in use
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

    handler = functools.partial(NoCacheHandler, directory=ROOT_DIR)
    server = None
    active_port = requested_port

    try:
        server = bind_server(requested_port, handler)
    except OSError:
        if is_qttcdn_running(requested_port):
            url = f"http://localhost:{requested_port}"
            print(f"QTTCDN dang chay san tai {url}", flush=True)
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
    print(f"QTTCDN dang chay tai: {url}", flush=True)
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

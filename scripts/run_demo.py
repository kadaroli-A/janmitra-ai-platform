"""Launch the static JanMitra demo on loopback. No AWS or Python packages required."""
import argparse
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import sys
import os
import socket
import webbrowser

FRONTEND = Path(__file__).resolve().parents[1] / 'frontend'


class DemoHandler(SimpleHTTPRequestHandler):
    # Keep connections alive while Chrome requests several large local assets.
    protocol_version = "HTTP/1.1"


class DemoServer(ThreadingHTTPServer):
    daemon_threads = True
    request_queue_size = 128
    allow_reuse_address = os.name != "nt"

    def server_bind(self):
        # Windows SO_REUSEADDR permits competing listeners on the same port.
        if os.name == "nt":
            self.socket.setsockopt(socket.SOL_SOCKET, socket.SO_EXCLUSIVEADDRUSE, 1)
        super().server_bind()

    def handle_error(self, request, client_address):
        # A tab closing/cancelling a fetch is not a server failure.
        if isinstance(sys.exc_info()[1], (ConnectionAbortedError, ConnectionResetError, BrokenPipeError)):
            return
        super().handle_error(request, client_address)


def create_demo_server(port=5500):
    if not (FRONTEND / 'index.html').is_file():
        raise FileNotFoundError('The frontend folder or index.html is missing. Extract the entire demo package.')
    # Never bind to all interfaces or serve the repository root.
    handler = partial(DemoHandler, directory=str(FRONTEND))
    return DemoServer(('127.0.0.1', port), handler)


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--port', type=int, default=5500, help='Local port (default 5500; 0 chooses a free port).')
    parser.add_argument('--no-browser', action='store_true', help='Print the local link without opening a browser.')
    args = parser.parse_args(argv)
    if not 0 <= args.port <= 65535:
        parser.error('--port must be from 0 through 65535')
    try:
        server = create_demo_server(args.port)
    except (OSError, ValueError) as exc:
        print(f'Could not start JanMitra on port {args.port}: {exc}', file=sys.stderr)
        print('If the port is occupied, run: python scripts/run_demo.py --port 5501', file=sys.stderr)
        return 1
    with server:
        address = f'http://127.0.0.1:{server.server_port}/'
        print(f'JanMitra demo is ready: {address}', flush=True)
        print('Keep this window open. Press Ctrl+C to stop. Use a synthetic profile.')
        if not args.no_browser:
            try:
                if not webbrowser.open(address):
                    print('Open the local link in your browser manually.')
            except Exception:
                # Launch is an optional convenience, not a server failure.
                print('Open the local link in your browser manually.')
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            print('\nJanMitra demo stopped.')
    return 0


if __name__ == '__main__':
    sys.exit(main())

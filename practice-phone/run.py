"""Open the static Practice Phone demo on this computer only."""

import argparse
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import webbrowser


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--port", type=int, default=8000, help="local port (default: 8000)")
    parser.add_argument("--no-browser", action="store_true", help="print the link instead of opening it")
    options = parser.parse_args()
    if not 1 <= options.port <= 65535:
        parser.error("--port must be between 1 and 65535")

    app = Path(__file__).resolve().parent
    if not all((app / name).is_file() for name in ("index.html", "lessons.html")):
        parser.error("Extract the full repository ZIP before running this file.")

    handler = partial(SimpleHTTPRequestHandler, directory=str(app))
    host = "127.0.0.1"
    try:
        server = ThreadingHTTPServer((host, options.port), handler)
    except OSError as error:
        parser.exit(1, f"Could not start the demo: {error}. Try --port 8001.\n")

    with server:
        url = f"http://{host}:{server.server_port}/"
        print(f"Practice Phone: {url}\nPress Ctrl+C to stop.", flush=True)
        if not options.no_browser:
            try:
                webbrowser.open(url)
            except (OSError, webbrowser.Error):
                pass  # The printed URL still works.
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            print("\nPractice Phone stopped.")


if __name__ == "__main__":
    main()

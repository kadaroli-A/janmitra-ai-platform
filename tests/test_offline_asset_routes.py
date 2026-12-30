"""Verify every registered local photo, voice clip, script and font over HTTP.
No government website is fetched, and decoding/playback still needs a browser.
"""
from functools import partial
from html.parser import HTMLParser
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
from urllib.parse import urlsplit, unquote
from urllib.request import build_opener, ProxyHandler
import re
import unittest

FRONTEND = Path(__file__).resolve().parents[1] / 'frontend'


class AssetParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.refs = set()
    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        key = 'src' if tag in ('script', 'img', 'audio', 'source') else 'href' if tag == 'link' else None
        if key and attrs.get(key):
            self.refs.add(attrs[key])


def references():
    parser = AssetParser()
    parser.feed((FRONTEND/'index.html').read_text(encoding="utf-8"))
    refs = parser.refs
    for name in ('fonts.css', 'civic.css', 'styles.css'):
        refs.update(re.findall(r"""url\(\s*['"]?([^'")]+)""", (FRONTEND/name).read_text(encoding="utf-8")))
    for name in ('tamil-prompts.js', 'scheme-images.js', 'app.js'):
        refs.update(re.findall(r'"(assets/(?:audio|scheme-images|video)/[^"]+)"', (FRONTEND/name).read_text(encoding="utf-8")))
    # Both optional Tamil variants must cover every existing bundled clip,
    # and must be served by the same local origin.
    for ref in list(refs):
        if ref.startswith('assets/audio/ta/') and urlsplit(ref).path.endswith('.mp3'):
            for variant in ('a','b'):
                refs.add(urlsplit(ref).path.replace('assets/audio/ta/',f'assets/audio/ta-{variant}/') + '?v=20261229ta-voices')
    # No external resource should be required to load the initial UI and these
    # registered media. Explicit outbound official anchor links are separate.
    return sorted(ref for ref in refs if not ref.startswith('data:'))


class QuietHandler(SimpleHTTPRequestHandler):
    def log_message(self, *_):
        pass


class OfflineAssetTests(unittest.TestCase):
    def test_every_declared_resource_is_local_and_exists(self):
        refs = references()
        self.assertGreater(len(refs), 70)
        for url in refs:
            with self.subTest(url=url):
                parsed = urlsplit(url)
                self.assertFalse(parsed.scheme or parsed.netloc, 'unexpected external resource')
                path = (FRONTEND / unquote(parsed.path.lstrip('/'))).resolve()
                self.assertTrue(path.is_relative_to(FRONTEND))
                self.assertTrue(path.is_file(), url)
                self.assertGreater(path.stat().st_size, 0, url)

    def test_every_declared_resource_served_byte_for_byte(self):
        server = ThreadingHTTPServer(('127.0.0.1', 0), partial(QuietHandler, directory=str(FRONTEND)))
        worker = Thread(target=server.serve_forever, daemon=True)
        worker.start()
        # Explicitly local HTTP only; avoid environment proxy settings.
        opener = build_opener(ProxyHandler({}))
        try:
            root = f'http://127.0.0.1:{server.server_port}/'
            with opener.open(root, timeout=5) as response:
                self.assertEqual(response.read(), (FRONTEND/'index.html').read_bytes())
            for url in references():
                with self.subTest(url=url):
                    parsed = urlsplit(url)
                    self.assertFalse(parsed.scheme or parsed.netloc)
                    path = FRONTEND / unquote(parsed.path.lstrip('/'))
                    with opener.open(root + url.lstrip('/'), timeout=5) as response:
                        self.assertEqual(response.status, 200)
                        self.assertEqual(response.read(), path.read_bytes(), url)
        finally:
            server.shutdown()
            server.server_close()
            worker.join(timeout=5)

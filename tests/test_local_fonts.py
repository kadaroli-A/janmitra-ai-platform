"""Static offline font and print dependency checks, independent of browser."""
from pathlib import Path
import re
import unittest

ROOT = Path(__file__).resolve().parents[1] / "frontend"

class LocalFontTests(unittest.TestCase):
    def test_frontend_does_not_request_google_fonts(self):
        html = (ROOT / "index.html").read_text(encoding="utf-8")
        self.assertNotIn("fonts.googleapis.com", html)
        self.assertNotIn("fonts.gstatic.com", html)
        self.assertIn('href="fonts.css?', html)

    def test_all_local_faces_and_license_files_present(self):
        css = (ROOT / "fonts.css").read_text(encoding="utf-8")
        urls = re.findall(r"url\('([^']+)'\)", css)
        self.assertEqual(len(urls), 6)
        for url in urls:
            path = ROOT / url
            self.assertTrue(path.is_file(), url)
            self.assertGreater(path.stat().st_size, 10000, url)
            self.assertEqual(path.read_bytes()[:4], b"\x00\x01\x00\x00", url)
        for license_file in ["Inter-OFL.txt", "Noto-LICENSE.txt"]:
            self.assertIn("SIL OPEN FONT LICENSE", (ROOT / "assets/fonts" / license_file).read_text(encoding="utf-8").upper())

    def test_print_uses_local_families_and_waits_for_fonts(self):
        css = (ROOT / "civic.css").read_text(encoding="utf-8")
        script = (ROOT / "citizen-tools.js").read_text(encoding="utf-8")
        self.assertIn("'Noto Sans Tamil', 'Noto Sans Devanagari'", css)
        self.assertIn("document.fonts.load", script)
        self.assertIn("await Promise.race", script)
        self.assertIn("if(!sheet.isConnected)return", script)

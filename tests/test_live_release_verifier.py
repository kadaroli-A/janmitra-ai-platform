import unittest
from scripts.verify_live_release import load_rows, expected_status, safe_base, verify_sources

class LiveReleaseVerifierTests(unittest.TestCase):
    def test_expected_status_dynamically_matches_index(self):
        rows=load_rows()
        status=expected_status(rows)
        self.assertEqual(status["schemes"],173)
        self.assertEqual(status["passages"],len(rows))
        self.assertGreaterEqual(status["passages"],749)
        self.assertEqual(status["latest_review"],"2026-12-30")

    def test_public_url_and_source_validation(self):
        for url in ("http://example.org","https://user:pass@example.org","https://example.org?a=1"):
            with self.assertRaises(ValueError):safe_base(url)
        self.assertEqual(safe_base("https://example.org"),"https://example.org/")
        row=load_rows()[0]
        source={"id":row["id"],"text":row["summary"]["ta"],"source_url":row["url"],"source_section":row["section"],"checked":row["checked"]}
        verify_sources([source],{row["id"]:row},"ta",row["scheme"])
        with self.assertRaises(ValueError):verify_sources([{**source,"text":"invented"}],{row["id"]:row},"ta",row["scheme"])
        with self.assertRaises(ValueError):verify_sources([source],{row["id"]:row},"en",row["scheme"])

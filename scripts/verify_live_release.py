"""Verify the public deployment against this checkout, without paid model calls."""
import argparse
import json
from pathlib import Path
import sys
from urllib.request import Request, urlopen
from urllib.parse import urlparse

ROOT = Path(__file__).resolve().parents[1]
FRONTEND = ROOT / "frontend"
DEFAULT_FRONT = "https://janmitra-ai-platform.vercel.app/"
DEFAULT_BACK = "https://janmitra-backend.onrender.com/"
LANGS = ("en", "ta", "hi")
ASSETS = ("index.html", "app.js", "scheme-expansion.js", "schemes.js",
          "eligibility.js", "scheme-guides.js", "evidence-index.js",
          "citizen-tools.js", "recommendation-retrieval.js", "tamil-prompts.js", "civic.css", "citizen-ui.js", "citizen-ui.css")


def read_bytes(url, payload=None):
    headers = {"Accept-Encoding": "identity"}
    body = None
    if payload is not None:
        body = json.dumps(payload).encode()
        headers["Content-Type"] = "application/json"
    with urlopen(Request(url, data=body, headers=headers), timeout=60) as response:
        return response.read()


def safe_base(url):
    p = urlparse(url)
    if p.scheme != "https" or not p.hostname or p.username or p.password or p.query or p.fragment:
        raise ValueError("Use a public HTTPS base URL without credentials or query.")
    return url.rstrip("/") + "/"


def load_rows():
    marker = "const JANMITRA_OFFICIAL_EVIDENCE = "
    _, found, value = (FRONTEND / "evidence-index.js").read_text(encoding="utf-8").partition(marker)
    if not found or not value.strip().endswith(";"):
        raise ValueError("Invalid local knowledge-base file")
    return json.loads(value.strip()[:-1])


def expected_status(rows):
    return {"passages": len(rows), "schemes": len({r["scheme"] for r in rows}),
            "latest_review": max(r["checked"] for r in rows)}


def verify_sources(sources, rows_by_id, lang, scheme):
    if not sources:
        raise ValueError(f"No evidence for {scheme}/{lang}")
    for source in sources:
        row = rows_by_id.get(source["id"])
        if (not row or row["scheme"] != scheme or source["text"] != row["summary"][lang]
                or source["source_url"] != row["url"] or source["source_section"] != row["section"]
                or source["checked"] != row["checked"]):
            raise ValueError(f"Unreviewed live source {source.get('id')} ({scheme}/{lang})")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--frontend", default=DEFAULT_FRONT)
    parser.add_argument("--backend", default=DEFAULT_BACK)
    args = parser.parse_args()
    front, back = safe_base(args.frontend), safe_base(args.backend)
    rows = load_rows()
    rows_by_id = {r["id"]: r for r in rows}
    if len(rows_by_id) != len(rows):
        raise ValueError("Duplicate local evidence IDs")
    for file in ASSETS:
        if read_bytes(front + file) != (FRONTEND / file).read_bytes():
            raise ValueError(f"Live asset differs from checkout: {file}")
    print(f"PASS {len(ASSETS)} live frontend assets match this checkout.")
    status = json.loads(read_bytes(back + "knowledge-base-status"))
    if status != expected_status(rows):
        raise ValueError(f"Live corpus differs: {status}")
    print("PASS live knowledge-base status", status)
    # Review-priority metadata, not mutable/source dates, establishes which
    # passages are expected first for the explicit topic.
    first = {}
    for row in rows:
        for topic in row.get("preferredTopics", []):
            first.setdefault((row["scheme"], topic), row["id"])
    for lang in LANGS:
        for (scheme, topic), expected in first.items():
            result = json.loads(read_bytes(back + "evidence-answer",
                {"scheme_id": scheme, "topic": topic, "language": lang}))
            if result["mode"] != "retrieval" or result["sources"][0]["id"] != expected:
                raise ValueError(f"Wrong live evidence ranking {scheme}/{topic}/{lang}")
            verify_sources(result["sources"], rows_by_id, lang, scheme)
        # Explicit public request; never send profile data or an authorization key.
        ids = ["tn-uyegp", "tn-aabcs", "pm-vishwakarma"]
        result = json.loads(read_bytes(back + "main-recommendations", {"scheme_ids": ids, "language": lang}))
        if result["mode"] != "retrieval" or result["unindexed"] or [x["scheme_id"] for x in result["items"]] != ids:
            raise ValueError("Main overview did not return all requested schemes in retrieval mode")
        for item in result["items"]:
            verify_sources(item["sources"], rows_by_id, lang, item["scheme_id"])
            by_id = {row["id"]: row["text"] for row in item["sources"]}
            if ({c["citations"][0]: c["text"] for c in item["claims"]} != by_id
                or any(len(c["citations"]) != 1 for c in item["claims"])):
                raise ValueError("Public retrieval claims differ from reviewed source texts")
        print(f"PASS {lang}: {len(first)} preferred source queries + main overview (public metadata only).")
    print("PASS public deployment; no paid model authentication or calls requested.")
    return 0


if __name__ == "__main__":
    try:
        sys.exit(main())
    except Exception as exc:
        print(f"FAIL: {exc}", file=sys.stderr)
        sys.exit(1)

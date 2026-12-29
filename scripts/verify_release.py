"""Run local candidate verification; no deployment or metered API calls.

Exit 0 only for a complete automated pass, 1 for failure, and 2 for
partial verification. This is not a physical-device or zero-defect guarantee.
"""
import argparse
from concurrent.futures import ThreadPoolExecutor
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
import os
import subprocess
import sys

ROOT = Path(__file__).resolve().parents[1]
BROWSER_TESTS = [
    "browser_smoke.py", "voice_smoke.py", "thank_you_smoke.py", "citizen_tools_smoke.py",
    "official_directory_smoke.py", "scheme_images_smoke.py",
    "scheme_illustrations_smoke.py", "tn_official_photos_smoke.py",
    "tamil_audio_smoke.py", "application_video_smoke.py", "expanded_official_photos_smoke.py",
    "dashboard_smoke.py", "occupation_smoke.py", "main_rag_smoke.py", "tamil_voice_tones_smoke.py",
    "followup_context_smoke.py", "scheme_specific_smoke.py", "screening_expansion_smoke.py",
]


class QuietHandler(SimpleHTTPRequestHandler):
    def log_message(self, *_):
        pass


def command(name, argv, env, timeout=180):
    print(f"\n=== {name} ===", flush=True)
    try:
        return subprocess.run(argv, cwd=ROOT, env=env, timeout=timeout).returncode == 0
    except (OSError, subprocess.TimeoutExpired) as exc:
        print(f"FAILED: {exc}", flush=True)
        return False


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--logic-only", action="store_true",
                        help="Run non-browser tests; returns 2 even if they pass.")
    parser.add_argument("--chromium", help="Optional path to an installed Chromium binary.")
    parser.add_argument("--browser-workers", type=int, choices=range(1, 5), default=1,
                        help="Run independent browser suites in parallel; default 1.")
    parser.add_argument("--browser-timeout", type=int, choices=range(240, 601, 60), default=240,
                        help="Outer per-suite deadline in seconds; for slower CI machines, per-step assertions stay unchanged.")
    args = parser.parse_args()
    env = dict(os.environ)
    # Never opt into the optional metered providers during release verification.
    env.update(JANMITRA_BEDROCK_ENABLED="0", JANMITRA_POLLY_ENABLED="0",
               JANMITRA_EVIDENCE_GENERATION_ENABLED="0", JANMITRA_MAIN_RAG_ENABLED="0",
               AWS_EC2_METADATA_DISABLED="true", PYTHONUNBUFFERED="1")
    if args.chromium:
        env["JANMITRA_TEST_CHROMIUM"] = args.chromium
    results = {
        "JavaScript": command("JavaScript tests",
                              ["node", "--test", *[str(x.relative_to(ROOT)) for x in sorted((ROOT/"tests").glob("*.test.cjs"))]], env),
        "Python": command("Python tests",
                          [sys.executable, "-m", "unittest", "discover", "-s", "tests", "-v"], env),
    }
    if not args.logic_only and all(results.values()):
        # Serve the exact checkout from a temporary loopback port.
        server = ThreadingHTTPServer(("127.0.0.1", 0),
                                     partial(QuietHandler, directory=str(ROOT/"frontend")))
        thread = Thread(target=server.serve_forever, daemon=True)
        thread.start()
        env["JANMITRA_TEST_URL"] = f"http://127.0.0.1:{server.server_port}/"
        try:
            preflight = [
                sys.executable, "-c",
                "from playwright.sync_api import sync_playwright\n"
                "import os\n"
                "with sync_playwright() as p:\n"
                "    b=p.chromium.launch(executable_path=os.getenv('JANMITRA_TEST_CHROMIUM'),args=['--no-sandbox','--disable-gpu'])\n"
                "    b.close()\n",
            ]
            results["Browser preflight"] = command("Browser preflight", preflight, env, 45)
            if results["Browser preflight"]:
                def run_browser_suite(filename):
                    return command(filename, [sys.executable, "tests/"+filename], env, args.browser_timeout)

                with ThreadPoolExecutor(max_workers=args.browser_workers) as pool:
                    for filename, passed in zip(BROWSER_TESTS, pool.map(run_browser_suite, BROWSER_TESTS)):
                        results[filename] = passed
        finally:
            server.shutdown()
            server.server_close()
    print("\n=== Verification summary ===")
    for name, passed in results.items():
        print(f"{'PASS' if passed else 'FAIL'}  {name}")
    pending = [name for name in BROWSER_TESTS if name not in results]
    for name in pending:
        print(f"NOT RUN  {name}")
    if not all(results.values()):
        print("RELEASE BLOCKED: at least one automated check failed.")
        return 1
    if pending:
        print("PARTIAL ONLY: browser checks did not run; do not release on this result.")
        return 2
    print("ALL AUTOMATED CHECKS PASSED. Use DEMO_REHEARSAL.md for physical phone/laptop microphone, PDF appearance and live-site checks.")
    return 0


if __name__ == "__main__":
    sys.exit(main())

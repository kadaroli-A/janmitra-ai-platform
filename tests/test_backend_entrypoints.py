"""Exercise both supported deployment import styles with real API requests."""
import os
from pathlib import Path
import subprocess
import sys
import unittest

ROOT = Path(__file__).resolve().parents[1]

class BackendEntrypointTests(unittest.TestCase):
    def test_both_import_modes(self):
        for cwd, module in [(ROOT, "backend.app"), (ROOT / "backend", "app")]:
            with self.subTest(module=module):
                script = f"""
import importlib
from fastapi.testclient import TestClient
api = importlib.import_module({module!r})
client = TestClient(api.app)
assert client.get('/health').json() == {{'status': 'ok'}}
response = client.post('/evidence-answer', json={{'scheme_id':'e-shram-registration','topic':'fee','language':'en'}})
assert response.status_code == 200, response.text
assert response.json()['mode'] == 'retrieval', response.text
assert 'Registration is free' in response.json()['answer']
"""
                env = dict(os.environ, JANMITRA_EVIDENCE_GENERATION_ENABLED="0", JANMITRA_BEDROCK_ENABLED="0")
                # Resolve inherited relative dependency paths before switching cwd.
                env["PYTHONPATH"] = os.pathsep.join(str((ROOT / p).resolve()) for p in env.get("PYTHONPATH", "").split(os.pathsep) if p)
                result = subprocess.run([sys.executable, "-c", script], cwd=cwd, env=env, capture_output=True, text=True, timeout=30)
                self.assertEqual(result.returncode, 0, result.stdout + result.stderr)

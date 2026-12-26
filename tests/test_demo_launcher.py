"""Verify launcher serves only the offline frontend loopback directory."""
from pathlib import Path
from threading import Thread
from urllib.error import HTTPError
from urllib.request import build_opener, ProxyHandler
from unittest.mock import patch
import importlib.util
import unittest

SCRIPT = Path(__file__).resolve().parents[1] / 'scripts' / 'run_demo.py'
spec=importlib.util.spec_from_file_location('janmitra_demo_launcher', SCRIPT)
launcher=importlib.util.module_from_spec(spec)
spec.loader.exec_module(launcher)


class DemoLauncherTests(unittest.TestCase):
    def test_loopback_only_and_frontend_root(self):
        with launcher.create_demo_server(0) as server:
            self.assertEqual(server.server_address[0],'127.0.0.1')
            worker=Thread(target=server.serve_forever,daemon=True)
            worker.start()
            opener=build_opener(ProxyHandler({}))
            root=f'http://127.0.0.1:{server.server_port}/'
            try:
                with opener.open(root,timeout=5) as response:
                    self.assertEqual(response.read(),(launcher.FRONTEND/'index.html').read_bytes())
                with self.assertRaises(HTTPError) as err:
                    opener.open(root+'backend/app.py', timeout=5)
                self.assertEqual(err.exception.code,404)
                with self.assertRaises(OSError):
                    launcher.create_demo_server(server.server_port)
            finally:
                server.shutdown()
                worker.join(timeout=5)
    def test_bind_failure_never_opens_some_other_site(self):
        with patch.object(launcher,'create_demo_server',side_effect=OSError('Port busy')), patch.object(launcher.webbrowser,'open') as open_browser:
            self.assertEqual(launcher.main([]),1)
            open_browser.assert_not_called()

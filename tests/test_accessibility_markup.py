"""Structural accessibility checks. Actual layout/device checks remain separate."""
from collections import Counter
from html.parser import HTMLParser
from pathlib import Path
import unittest

ROOT = Path(__file__).resolve().parents[1] / 'frontend'


class Markup(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids = []
        self.tags = {}
        self.labels = []
    def handle_starttag(self, tag, attrs):
        data = dict(attrs)
        if data.get('id'):
            self.ids.append(data['id'])
            self.tags[data['id']] = (tag, data)
        if tag == 'label':
            self.labels.append(data)


class AccessibilityMarkupTests(unittest.TestCase):
    def setUp(self):
        self.html = Markup()
        self.html.feed((ROOT/'index.html').read_text(encoding="utf-8"))
    def test_identifiers_and_label_relationships(self):
        self.assertFalse([key for key,n in Counter(self.html.ids).items() if n>1])
        for label in self.html.labels:
            self.assertIn(label.get('for'), self.html.tags, label)
        for _, attrs in self.html.tags.values():
            for attr in ('aria-controls','aria-labelledby'):
                for value in attrs.get(attr,'').split():
                    self.assertIn(value,self.html.tags)
    def test_name_icon_and_chat_controls_have_native_keyboard_access(self):
        for id_ in ('chatbot-fab','chatbot-close','chatbot-send','chatbot-mic','voice-mic-big'):
            tag,attrs=self.html.tags[id_]
            self.assertEqual(tag,'button',id_)
            self.assertEqual(attrs.get('type'),'button',id_)
            self.assertTrue(attrs.get('aria-label'),id_)
        self.assertEqual(self.html.tags['chatbot-fab'][1]['aria-expanded'],'false')
        self.assertEqual(self.html.tags['chatbot-messages'][1]['role'],'log')
        self.assertIn('aria-live',self.html.tags['scam-result'][1])
        self.assertTrue(self.html.tags['chatbot-input'][1]['aria-label'])
        self.assertNotIn('required',self.html.tags['input-name'][1])

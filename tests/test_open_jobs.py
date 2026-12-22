"""open-jobs 域的契约测试。"""

from __future__ import annotations

import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


class TestOpenJobs(unittest.TestCase):
    def test_registered_as_tenth_domain(self):
        from workbench.domains import DOMAINS, get

        domain = get("open-jobs")
        self.assertEqual(domain.zh, "携程在招岗位底稿")
        self.assertEqual(domain.period_kind, "data_date")
        self.assertTrue(domain.validate_period("2026-12-21"))
        self.assertEqual(len(DOMAINS), 10)

    def test_baseline_report(self):
        from modules.open_jobs.report import build_markdown

        text = build_markdown(ROOT, "2026-12-21")
        self.assertIn("合计：648", text)
        self.assertIn("国内，中国内地：443", text)
        self.assertIn("海外，含港澳台：205", text)
        self.assertIn("商务拓展", text)
        self.assertIn("第一期", text)

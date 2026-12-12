import json
import unittest
from pathlib import Path
import sys
ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))
from src.analysis import load_tables, audit_tables, build_analysis

class RepeatRevenuePipelineTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.tables = load_tables(ROOT / "data" / "raw")
        cls.audit = audit_tables(cls.tables)
        cls.results = build_analysis(cls.tables, ROOT / "outputs_test")
        cls.summary = cls.results["summary"]

    @classmethod
    def tearDownClass(cls):
        import shutil
        shutil.rmtree(ROOT / "outputs_test", ignore_errors=True)

    def test_expected_source_scale(self):
        self.assertEqual(self.summary["customers_in_source"], 20000)
        self.assertEqual(self.summary["successful_paid_orders"], 97024)
        self.assertEqual(self.summary["order_items"], 237537)

    def test_payment_refund_reconciliation(self):
        self.assertAlmostEqual(self.summary["gross_successful_payments_usd"] - self.summary["refunds_usd"],
                               self.summary["net_collected_after_refunds_usd"], places=2)
        self.assertAlmostEqual(self.summary["refund_amount_rate"], 0.053388, places=5)

    def test_repeat_rates_are_monotonic(self):
        rates = [x["repeat_rate"] for x in self.summary["repeat_rate_by_observation_window"]]
        self.assertEqual(rates, sorted(rates))
        self.assertAlmostEqual(self.summary["repeat_buyer_lifetime_rate"], 0.958035, places=5)

    def test_audit_integrity(self):
        self.assertTrue(all(v == 0 for v in self.audit["duplicate_rows"].values()))
        self.assertTrue(all(v == 0 for table in self.audit["null_counts"].values() for v in table.values()))
        self.assertTrue(all(v == 0 for v in self.audit["foreign_key_violations"].values()))
        self.assertEqual(self.audit["financial_reconciliation"]["order_subtotal_line_item_mismatches_over_0_01"], 0)
        self.assertEqual(self.audit["financial_reconciliation"]["order_total_formula_mismatches_over_0_01"], 0)
        self.assertEqual(self.audit["financial_reconciliation"]["refunds_timestamped_before_payment"], 173)
        self.assertEqual(self.audit["financial_reconciliation"]["refunds_linked_to_failed_payment"], 0)
        self.assertIn("orders_without_order_items", self.audit["financial_reconciliation"])
        self.assertIn("refund_order_payment_id_mismatches", self.audit["financial_reconciliation"])
        self.assertIn("payments_where_aggregate_refunds_exceed_payment", self.audit["financial_reconciliation"])

    def test_cohort_future_periods_are_unobserved(self):
        cohort = self.results["cohort"]
        self.assertTrue(cohort.loc["2025-12", 1:].isna().all())
        self.assertEqual(cohort.loc["2025-12", 0], 1.0)

if __name__ == "__main__":
    unittest.main()

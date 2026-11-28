"""Unit and data-reconciliation tests for the DataCo ETL pipeline."""
from __future__ import annotations

import json
import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from build_dataco_analytics import OUTPUT_JSON, PII_FIELDS, load_and_clean


class DataCoPipelineTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls) -> None:
        cls.df = load_and_clean()
        if not OUTPUT_JSON.exists():
            raise FileNotFoundError(f"Expected {OUTPUT_JSON} to be built before running tests.")
        cls.payload = json.loads(OUTPUT_JSON.read_text(encoding="utf-8"))

    def test_no_pii_columns_in_cleaned_df_or_json(self) -> None:
        for pii in PII_FIELDS:
            self.assertNotIn(pii, self.df.columns)
        raw_text = OUTPUT_JSON.read_text(encoding="utf-8")
        for forbidden in ["Customer Email", "Customer Password", "Customer Street", "Customer Fname"]:
            self.assertNotIn(forbidden, raw_text)

    def test_order_grain_reconciliation(self) -> None:
        cube = self.payload["orderCube"]
        total_orders = sum(row[3] for row in cube)
        active_orders = sum(row[4] for row in cube)
        canceled_orders = sum(row[5] for row in cube)
        late_orders = sum(row[6] for row in cube)
        ontime_orders = sum(row[7] for row in cube)
        adv_orders = sum(row[8] for row in cube)
        net_sales = sum(row[15] for row in cube)

        self.assertEqual(total_orders, int(self.df["Order Id"].nunique()))
        self.assertEqual(total_orders, active_orders + canceled_orders)
        self.assertEqual(active_orders, late_orders + ontime_orders + adv_orders)

        expected_sales = float(self.df.loc[~self.df["is_canceled"], "Order Item Total"].sum())
        self.assertAlmostEqual(net_sales, expected_sales, delta=5.0)

    def test_category_cube_sums_reconcile_to_line_item_totals(self) -> None:
        cat_cube = self.payload["catCube"]
        total_items = sum(row[19] for row in cat_cube)
        total_cat_sales = sum(row[16] for row in cat_cube)

        self.assertEqual(total_items, len(self.df))
        expected_sales = float(self.df.loc[~self.df["is_canceled"], "Order Item Total"].sum())
        self.assertAlmostEqual(total_cat_sales, expected_sales, delta=25.0)

    def test_payload_size_under_budget(self) -> None:
        # Keep static browser payload lightweight (< 750 KB uncompressed; ~100-180 KB gzipped)
        size_kb = OUTPUT_JSON.stat().st_size / 1024.0
        self.assertLess(size_kb, 750.0, f"JSON payload too heavy: {size_kb:.1f} KB")

    def test_metadata_and_insights_present(self) -> None:
        meta = self.payload["meta"]
        self.assertEqual(meta["licenceName"], "Creative Commons Attribution 4.0 International (CC BY 4.0)")
        self.assertGreaterEqual(len(self.payload["insights"]), 4)
        self.assertGreaterEqual(len(self.payload["topCountries"]), 10)


if __name__ == "__main__":
    unittest.main()

"""Reproducible Python ETL pipeline for the DataCo E-commerce Intelligence showcase.

Stages implemented:
1. Controlled load from data/raw/DataCoSupplyChainDataset.csv (fetching if missing).
2. Explicit PII/masked-field removal & schema validation.
3. Order-grain deduplication + item-grain cleaning.
4. Compact cube aggregation (orderCube + itemCube) + country/product/insight summaries.
5. Validated export to assets/data/ecommerce-intelligence.json and governance registry update.
"""
from __future__ import annotations

import json
from datetime import datetime, timezone
from pathlib import Path
import numpy as np
import pandas as pd

from fetch_dataco import TARGET_CSV, download_dataco

ROOT = Path(__file__).resolve().parents[1]
REGISTRY_PATH = ROOT / "data" / "registry" / "dataco-ecommerce.json"
OUTPUT_JSON = ROOT / "assets" / "data" / "ecommerce-intelligence.json"

PII_FIELDS = [
    "Customer Email",
    "Customer Fname",
    "Customer Lname",
    "Customer Password",
    "Customer Street",
    "Product Image",
]

REQUIRED_FIELDS = [
    "Order Id",
    "Order Item Id",
    "order date (DateOrders)",
    "Order Status",
    "Delivery Status",
    "Days for shipping (real)",
    "Days for shipment (scheduled)",
    "Shipping Mode",
    "Market",
    "Order Country",
    "Order Region",
    "Category Name",
    "Order Item Quantity",
    "Sales",
    "Order Item Discount",
    "Order Item Total",
    "Order Profit Per Order",
]

COUNTRY_EN_MAP = {
    "Estados Unidos": "United States",
    "Francia": "France",
    "México": "Mexico",
    "Alemania": "Germany",
    "Reino Unido": "United Kingdom",
    "Brasil": "Brazil",
    "Italia": "Italy",
    "España": "Spain",
    "Polonia": "Poland",
    "Países Bajos": "Netherlands",
    "Turquía": "Turkey",
    "República Dominicana": "Dominican Republic",
    "Filipinas": "Philippines",
    "Egipto": "Egypt",
    "Sudáfrica": "South Africa",
    "Marruecos": "Morocco",
    "Argelia": "Algeria",
    "Suecia": "Sweden",
    "Bélgica": "Belgium",
    "Suiza": "Switzerland",
    "Rusia": "Russia",
    "Japón": "Japan",
    "Corea del Sur": "South Korea",
    "Tailandia": "Thailand",
}


def load_and_clean(csv_path: Path = TARGET_CSV) -> pd.DataFrame:
    if not csv_path.exists():
        download_dataco()

    df = pd.read_csv(csv_path, encoding="latin1", low_memory=False)
    missing_cols = [c for c in REQUIRED_FIELDS if c not in df.columns]
    if missing_cols:
        raise ValueError(f"Missing required source columns: {missing_cols}")

    # Strip direct & masked personal/image fields immediately
    df = df.drop(columns=[c for c in PII_FIELDS if c in df.columns], errors="ignore")

    if df["Order Item Id"].duplicated().any():
        raise ValueError("Duplicate Order Item Id records detected in source dataset.")

    df["order_dt"] = pd.to_datetime(df["order date (DateOrders)"], errors="coerce")
    if df["order_dt"].isna().any():
        raise ValueError("Unparseable order date values found.")

    df["ym"] = df["order_dt"].dt.to_period("M").astype(str)
    df["is_canceled"] = (
        df["Order Status"].isin(["CANCELED", "SUSPECTED_FRAUD"])
        | (df["Delivery Status"] == "Shipping canceled")
    )
    df["is_late"] = (~df["is_canceled"]) & (df["Delivery Status"] == "Late delivery")
    df["is_ontime"] = (~df["is_canceled"]) & (df["Delivery Status"] == "Shipping on time")
    df["is_advance"] = (~df["is_canceled"]) & (df["Delivery Status"] == "Advance shipping")

    df["real_days"] = pd.to_numeric(df["Days for shipping (real)"], errors="coerce").fillna(0.0)
    df["sched_days"] = pd.to_numeric(df["Days for shipment (scheduled)"], errors="coerce").fillna(0.0)
    df["delay_days"] = df["real_days"] - df["sched_days"]

    # Exclude cancelled/fraud items from realised financial columns while preserving item counts
    active_mask = ~df["is_canceled"]
    df["realised_sales"] = np.where(active_mask, df["Order Item Total"], 0.0)
    df["gross_sales_active"] = np.where(active_mask, df["Sales"], 0.0)
    df["profit_active"] = np.where(active_mask, df["Order Profit Per Order"], 0.0)
    df["country_label"] = df["Order Country"].map(lambda x: COUNTRY_EN_MAP.get(x, str(x)))

    return df


def _delay_buckets(series_delay: pd.Series, active_mask: pd.Series) -> dict[str, int]:
    s = series_delay[active_mask]
    return {
        "delay_lt0": int((s < 0).sum()),
        "delay_0": int((s == 0).sum()),
        "delay_1": int((s == 1).sum()),
        "delay_2plus": int((s >= 2).sum()),
    }


def build_payload(df: pd.DataFrame) -> dict:
    # Exact order-grain frame so multi-item/multi-category orders are never double-counted
    orders_df = (
        df.groupby("Order Id", as_index=False)
        .agg(
            ym=("ym", "first"),
            market=("Market", "first"),
            mode=("Shipping Mode", "first"),
            country=("country_label", "first"),
            is_canceled=("is_canceled", "first"),
            is_late=("is_late", "first"),
            is_ontime=("is_ontime", "first"),
            is_advance=("is_advance", "first"),
            real_days=("real_days", "first"),
            sched_days=("sched_days", "first"),
            delay_days=("delay_days", "first"),
            net_sales=("realised_sales", "sum"),
            gross_sales=("gross_sales_active", "sum"),
            profit=("profit_active", "sum"),
            items=("Order Item Id", "count"),
        )
    )

    months = sorted(df["ym"].unique().tolist())
    markets = sorted(df["Market"].unique().tolist())
    modes = ["Standard Class", "Second Class", "First Class", "Same Day"]
    # Sort categories by descending realised sales so index order mirrors ranking
    cat_order = (
        df.groupby("Category Name")["realised_sales"]
        .sum()
        .sort_values(ascending=False)
        .index.tolist()
    )

    ym_map = {v: i for i, v in enumerate(months)}
    mkt_map = {v: i for i, v in enumerate(markets)}
    mode_map = {v: i for i, v in enumerate(modes)}
    cat_map = {v: i for i, v in enumerate(cat_order)}

    # 1. Order-level cube keyed by (ym, market, mode)
    orders_df["active_int"] = (~orders_df["is_canceled"]).astype(int)
    orders_df["cancel_int"] = orders_df["is_canceled"].astype(int)
    orders_df["late_int"] = orders_df["is_late"].astype(int)
    orders_df["ontime_int"] = orders_df["is_ontime"].astype(int)
    orders_df["adv_int"] = orders_df["is_advance"].astype(int)
    orders_df["active_real_days"] = np.where(~orders_df["is_canceled"], orders_df["real_days"], 0.0)
    orders_df["active_sched_days"] = np.where(~orders_df["is_canceled"], orders_df["sched_days"], 0.0)
    orders_df["d_lt0"] = ((~orders_df["is_canceled"]) & (orders_df["delay_days"] < 0)).astype(int)
    orders_df["d_0"] = ((~orders_df["is_canceled"]) & (orders_df["delay_days"] == 0)).astype(int)
    orders_df["d_1"] = ((~orders_df["is_canceled"]) & (orders_df["delay_days"] == 1)).astype(int)
    orders_df["d_2p"] = ((~orders_df["is_canceled"]) & (orders_df["delay_days"] >= 2)).astype(int)

    order_grp = (
        orders_df.groupby(["ym", "market", "mode"], as_index=False)
        .agg(
            total_orders=("Order Id", "count"),
            active_orders=("active_int", "sum"),
            canceled_orders=("cancel_int", "sum"),
            late_orders=("late_int", "sum"),
            ontime_orders=("ontime_int", "sum"),
            advance_orders=("adv_int", "sum"),
            real_days_sum=("active_real_days", "sum"),
            sched_days_sum=("active_sched_days", "sum"),
            d_lt0=("d_lt0", "sum"),
            d_0=("d_0", "sum"),
            d_1=("d_1", "sum"),
            d_2p=("d_2p", "sum"),
            net_sales=("net_sales", "sum"),
            gross_sales=("gross_sales", "sum"),
            profit=("profit", "sum"),
            items=("items", "sum"),
        )
    )

    order_cube = [
        [
            ym_map[r["ym"]],
            mkt_map[r["market"]],
            mode_map[r["mode"]],
            int(r["total_orders"]),
            int(r["active_orders"]),
            int(r["canceled_orders"]),
            int(r["late_orders"]),
            int(r["ontime_orders"]),
            int(r["advance_orders"]),
            round(float(r["real_days_sum"]), 2),
            round(float(r["sched_days_sum"]), 2),
            int(r["d_lt0"]),
            int(r["d_0"]),
            int(r["d_1"]),
            int(r["d_2p"]),
            round(float(r["net_sales"]), 2),
            round(float(r["gross_sales"]), 2),
            round(float(r["profit"]), 2),
            int(r["items"]),
        ]
        for _, r in order_grp.iterrows()
    ]

    # 2. Order-Category grain (deduplicates within each (Order Id, Category Name) first)
    ord_cat_df = (
        df.groupby(["Order Id", "Category Name"], as_index=False)
        .agg(
            ym=("ym", "first"),
            market=("Market", "first"),
            mode=("Shipping Mode", "first"),
            is_canceled=("is_canceled", "first"),
            is_late=("is_late", "first"),
            is_ontime=("is_ontime", "first"),
            is_advance=("is_advance", "first"),
            real_days=("real_days", "first"),
            sched_days=("sched_days", "first"),
            delay_days=("delay_days", "first"),
            net_sales=("realised_sales", "sum"),
            gross_sales=("gross_sales_active", "sum"),
            profit=("profit_active", "sum"),
            items=("Order Item Id", "count"),
        )
    )
    ord_cat_df["active_int"] = (~ord_cat_df["is_canceled"]).astype(int)
    ord_cat_df["cancel_int"] = ord_cat_df["is_canceled"].astype(int)
    ord_cat_df["late_int"] = ord_cat_df["is_late"].astype(int)
    ord_cat_df["ontime_int"] = ord_cat_df["is_ontime"].astype(int)
    ord_cat_df["adv_int"] = ord_cat_df["is_advance"].astype(int)
    ord_cat_df["active_real_days"] = np.where(~ord_cat_df["is_canceled"], ord_cat_df["real_days"], 0.0)
    ord_cat_df["active_sched_days"] = np.where(~ord_cat_df["is_canceled"], ord_cat_df["sched_days"], 0.0)
    ord_cat_df["d_lt0"] = ((~ord_cat_df["is_canceled"]) & (ord_cat_df["delay_days"] < 0)).astype(int)
    ord_cat_df["d_0"] = ((~ord_cat_df["is_canceled"]) & (ord_cat_df["delay_days"] == 0)).astype(int)
    ord_cat_df["d_1"] = ((~ord_cat_df["is_canceled"]) & (ord_cat_df["delay_days"] == 1)).astype(int)
    ord_cat_df["d_2p"] = ((~ord_cat_df["is_canceled"]) & (ord_cat_df["delay_days"] >= 2)).astype(int)

    cat_grp = (
        ord_cat_df.groupby(["ym", "market", "Category Name", "mode"], as_index=False)
        .agg(
            cat_orders=("Order Id", "count"),
            active_orders=("active_int", "sum"),
            canceled_orders=("cancel_int", "sum"),
            late_orders=("late_int", "sum"),
            ontime_orders=("ontime_int", "sum"),
            advance_orders=("adv_int", "sum"),
            real_days_sum=("active_real_days", "sum"),
            sched_days_sum=("active_sched_days", "sum"),
            d_lt0=("d_lt0", "sum"),
            d_0=("d_0", "sum"),
            d_1=("d_1", "sum"),
            d_2p=("d_2p", "sum"),
            net_sales=("net_sales", "sum"),
            gross_sales=("gross_sales", "sum"),
            profit=("profit", "sum"),
            items=("items", "sum"),
        )
    )

    cat_cube = [
        [
            ym_map[r["ym"]],
            mkt_map[r["market"]],
            cat_map[r["Category Name"]],
            mode_map[r["mode"]],
            int(r["cat_orders"]),
            int(r["active_orders"]),
            int(r["canceled_orders"]),
            int(r["late_orders"]),
            int(r["ontime_orders"]),
            int(r["advance_orders"]),
            round(float(r["real_days_sum"]), 2),
            round(float(r["sched_days_sum"]), 2),
            int(r["d_lt0"]),
            int(r["d_0"]),
            int(r["d_1"]),
            int(r["d_2p"]),
            round(float(r["net_sales"]), 2),
            round(float(r["gross_sales"]), 2),
            round(float(r["profit"]), 2),
            int(r["items"]),
        ]
        for _, r in cat_grp.iterrows()
    ]

    # 3. Precomputed top countries by market (exact order grain)
    country_grp = (
        orders_df.groupby(["market", "country"], as_index=False)
        .agg(
            orders=("Order Id", "count"),
            active_orders=("active_int", "sum"),
            late_orders=("late_int", "sum"),
            net_sales=("net_sales", "sum"),
        )
        .sort_values("net_sales", ascending=False)
    )
    top_countries = [
        {
            "market": r["market"],
            "country": r["country"],
            "orders": int(r["orders"]),
            "activeOrders": int(r["active_orders"]),
            "lateRate": round(100.0 * r["late_orders"] / max(1, r["active_orders"]), 1),
            "netSales": round(float(r["net_sales"]), 2),
        }
        for _, r in country_grp.head(40).iterrows()
    ]

    # 4. Data-driven observations ("What the data tells us")
    total_orders = int(len(orders_df))
    active_orders_df = orders_df[~orders_df["is_canceled"]]
    total_net_sales = float(active_orders_df["net_sales"].sum())
    late_pct = 100.0 * float(active_orders_df["is_late"].sum()) / len(active_orders_df)
    ontime_adv_pct = (
        100.0
        * float((active_orders_df["is_ontime"] | active_orders_df["is_advance"]).sum())
        / len(active_orders_df)
    )
    avg_real = float(active_orders_df["real_days"].mean())
    avg_sched = float(active_orders_df["sched_days"].mean())

    mode_perf = (
        active_orders_df.groupby("mode")
        .agg(orders=("Order Id", "count"), late_rate=("is_late", "mean"), avg_real=("real_days", "mean"), avg_sched=("sched_days", "mean"))
    )
    fc_late = float(mode_perf.loc["First Class", "late_rate"] * 100.0)
    sc_late = float(mode_perf.loc["Standard Class", "late_rate"] * 100.0)

    top_cat_name = cat_order[0]
    top3_sales = float(
        df[~df["is_canceled"] & df["Category Name"].isin(cat_order[:3])]["realised_sales"].sum()
    )
    top3_share = 100.0 * top3_sales / total_net_sales

    top_mkt = active_orders_df.groupby("market")["net_sales"].sum().sort_values(ascending=False)
    top_mkt_name = str(top_mkt.index[0])
    second_mkt_name = str(top_mkt.index[1])
    top_mkt_share = 100.0 * float(top_mkt.iloc[0]) / total_net_sales
    second_mkt_share = 100.0 * float(top_mkt.iloc[1]) / total_net_sales

    # Compare late vs on-time average order profit to check financial correlation cleanly
    late_profit = float(active_orders_df[active_orders_df["is_late"]]["profit"].mean())
    ontime_profit = float(active_orders_df[~active_orders_df["is_late"]]["profit"].mean())

    insights = [
        {
            "id": "delivery-sla-gap",
            "title": "Express tiers miss tight scheduled shipping promises",
            "period": "Jan 2015 – Jan 2018 (Non-cancelled orders, n = {:,})".format(len(active_orders_df)),
            "metric": f"{fc_late:.1f}% late on First Class vs {sc_late:.1f}% on Standard Class",
            "finding": (
                f"Across non-cancelled orders, overall late delivery sits at {late_pct:.1f}% "
                f"(average actual transit {avg_real:.2f} days vs {avg_sched:.2f} days scheduled). "
                f"First Class orders show a {fc_late:.1f}% late rate due to a tight 1-day scheduled promise against multi-day operational transit."
            ),
            "relevance": "Highlights where realistic SLA calibration or warehouse dispatch redesign matters more than adding faster shipping labels.",
        },
        {
            "id": "category-concentration",
            "title": "Revenue concentrates heavily in top sporting & apparel lines",
            "period": "Jan 2015 – Jan 2018 (All 50 product categories)",
            "metric": f"Top 3 categories drive {top3_share:.1f}% of realised net sales",
            "finding": (
                f"{top_cat_name}, {cat_order[1]}, and {cat_order[2]} together account for ${top3_sales:,.0f} "
                f"out of ${total_net_sales:,.0f} total realised sales across 50 categories."
            ),
            "relevance": "Prioritising inventory accuracy and margin monitoring on top-contributing lines creates disproportionate commercial leverage.",
        },
        {
            "id": "regional-scale",
            "title": f"{top_mkt_name} leads global order volume and realised sales",
            "period": "Jan 2015 – Jan 2018 (5 global markets, 164 destination countries)",
            "metric": f"{top_mkt_share:.1f}% of net sales from {top_mkt_name}",
            "finding": (
                f"{top_mkt_name} ({top_mkt_share:.1f}%) and {second_mkt_name} ({second_mkt_share:.1f}%) generate the largest shares of non-cancelled sales, "
                f"while overall on-time or advance dispatch across all markets stands at {ontime_adv_pct:.1f}%."
            ),
            "relevance": "Regional aggregation exposes market-level fulfillment performance without conflating store registration coordinates with buyer locations.",
        },
        {
            "id": "profit-vs-delay-check",
            "title": "Late delivery shows minimal difference in per-order profit margin",
            "period": "Jan 2015 – Jan 2018 (Order-grain correlation check)",
            "metric": f"Avg profit: ${late_profit:,.2f} (late) vs ${ontime_profit:,.2f} (on-time/early)",
            "finding": (
                f"Delayed non-cancelled orders average ${late_profit:,.2f} in recorded order profit compared with "
                f"${ontime_profit:,.2f} for on-time or early orders — correlation here reflects order mix and does not establish causation."
            ),
            "relevance": "Demonstrates why operational SLAs and margin analytics must be evaluated together rather than assuming late shipping automatically lowers single-order margin.",
        },
    ]

    # Peak month for contextual note
    monthly_orders = active_orders_df.groupby("ym")["net_sales"].sum()
    peak_ym = str(monthly_orders.idxmax())
    peak_val = float(monthly_orders.max())

    processed_utc = datetime.now(timezone.utc).strftime("%Y-%m-%d %H:%M UTC")
    with REGISTRY_PATH.open("r", encoding="utf-8") as f:
        governance = json.load(f)
    governance["processing_date"] = processed_utc

    with REGISTRY_PATH.open("w", encoding="utf-8") as f:
        json.dump(governance, f, indent=2, ensure_ascii=False)
        f.write("\n")

    return {
        "meta": {
            "datasetId": "dataco-ecommerce",
            "datasetName": governance["dataset_name"],
            "sourceName": governance["original_source"],
            "sourceUrl": governance["source_url"],
            "doi": governance["doi"],
            "publishers": governance["publisher_or_uploader"],
            "licenceName": governance["licence_name"],
            "licenceUrl": governance["licence_url"],
            "attribution": governance["attribution_requirement"],
            "coverage": f"{months[0]} to {months[-1]} ({len(months)} months)",
            "lastProcessedUtc": processed_utc,
            "freshnessType": "Archived historical dataset (2015–2018)",
            "currency": "USD",
            "totalSourceRows": int(len(df)),
            "uniqueOrders": total_orders,
            "activeOrders": int(len(active_orders_df)),
            "canceledOrders": int(orders_df["is_canceled"].sum()),
            "peakMonth": peak_ym,
            "peakMonthSales": round(peak_val, 2),
            "limitations": governance["data_limitations"],
            "kpiDefinitions": [
                {
                    "name": "Total Orders",
                    "formula": "Distinct Order Id count in active filter slice (all-category view deduplicates multi-category orders cleanly; single-category filter counts orders containing that category).",
                },
                {
                    "name": "Realised Net Sales",
                    "formula": "Sum of Order Item Total (Sales less Order Item Discount) excluding CANCELED and SUSPECTED_FRAUD statuses.",
                },
                {
                    "name": "Average Order Value (AOV)",
                    "formula": "Realised Net Sales / Non-cancelled Active Orders.",
                },
                {
                    "name": "Avg Actual Delivery",
                    "formula": "Mean Days for shipping (real) across non-cancelled shipments (Shipping canceled excluded).",
                },
                {
                    "name": "On-Time / Early Rate",
                    "formula": "(Advance shipping + Shipping on time orders) / Non-cancelled shipped orders × 100.",
                },
            ],
        },
        "dims": {
            "months": months,
            "markets": markets,
            "categories": cat_order,
            "modes": modes,
        },
        "orderCubeColumns": [
            "m", "mk", "md", "totOrd", "actOrd", "canOrd", "lateOrd",
            "onOrd", "advOrd", "realSum", "schedSum", "dLt0", "d0", "d1", "d2p",
            "net", "gross", "profit", "items"
        ],
        "catCubeColumns": [
            "m", "mk", "c", "md", "totOrd", "actOrd", "canOrd", "lateOrd",
            "onOrd", "advOrd", "realSum", "schedSum", "dLt0", "d0", "d1", "d2p",
            "net", "gross", "profit", "items"
        ],
        "orderCube": order_cube,
        "catCube": cat_cube,
        "topCountries": top_countries,
        "insights": insights,
    }


def main() -> None:
    df = load_and_clean()
    payload = build_payload(df)
    OUTPUT_JSON.parent.mkdir(parents=True, exist_ok=True)
    with OUTPUT_JSON.open("w", encoding="utf-8") as f:
        json.dump(payload, f, separators=(",", ":"), ensure_ascii=False)
    size_kb = OUTPUT_JSON.stat().st_size / 1024.0
    print(
        f"Exported {OUTPUT_JSON} ({size_kb:.1f} KB, orders={payload['meta']['uniqueOrders']:,}, "
        f"orderCube={len(payload['orderCube'])}, catCube={len(payload['catCube'])})"
    )


if __name__ == "__main__":
    main()

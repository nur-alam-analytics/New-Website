"""Reproducible e-commerce repeat-revenue diagnostic for the synthetic 2023-2025 dataset."""
from __future__ import annotations
import argparse, json
from pathlib import Path
import numpy as np
import pandas as pd
import matplotlib.pyplot as plt

TABLES = ["customers", "products", "orders", "order_items", "payments", "refunds"]
DATE_COLS = {"customers": ["created_at"], "orders": ["ordered_at"], "payments": ["paid_at"], "refunds": ["refunded_at"]}


def load_tables(data_dir: Path) -> dict[str, pd.DataFrame]:
    tables = {}
    for name in TABLES:
        path = data_dir / f"{name}.csv"
        if not path.exists():
            raise FileNotFoundError(f"Missing {path}. Download and extract the source CSV pack; see data/README.md")
        df = pd.read_csv(path)
        for col in DATE_COLS.get(name, []):
            df[col] = pd.to_datetime(df[col], utc=True, errors="coerce")
        tables[name] = df
    return tables


def audit_tables(t: dict[str, pd.DataFrame]) -> dict:
    c, p, o, i, pay, r = [t[x] for x in TABLES]
    row_counts = {k: int(len(v)) for k, v in t.items()}
    duplicate_rows = {k: int(v.duplicated().sum()) for k, v in t.items()}
    primary_key_duplicates = {
        "customers.customer_id": int(c.customer_id.duplicated().sum()),
        "products.product_id": int(p.product_id.duplicated().sum()),
        "products.sku": int(p.sku.duplicated().sum()),
        "orders.order_id": int(o.order_id.duplicated().sum()),
        "order_items.order_item_id": int(i.order_item_id.duplicated().sum()),
        "payments.payment_id": int(pay.payment_id.duplicated().sum()),
        "refunds.refund_id": int(r.refund_id.duplicated().sum()),
    }
    null_counts = {k: {col: int(n) for col, n in v.isna().sum().items()} for k, v in t.items()}
    fk = {
        "orders_customer_missing": int((~o.customer_id.isin(c.customer_id)).sum()),
        "items_order_missing": int((~i.order_id.isin(o.order_id)).sum()),
        "items_product_missing": int((~i.product_id.isin(p.product_id)).sum()),
        "payments_order_missing": int((~pay.order_id.isin(o.order_id)).sum()),
        "refunds_payment_missing": int((~r.payment_id.isin(pay.payment_id)).sum()),
        "refunds_order_missing": int((~r.order_id.isin(o.order_id)).sum()),
    }
    successful = pay[pay.payment_status.eq("succeeded")]
    paid_order_ids = set(successful.order_id)
    paid_orders = o[o.order_id.isin(paid_order_ids)]
    registration_min = c.created_at.min()
    registration_max = c.created_at.max()
    first_purchase = paid_orders.groupby("customer_id").ordered_at.min()
    registration_gap = paid_orders[["customer_id"]].drop_duplicates().merge(
        c[["customer_id", "created_at"]], on="customer_id", how="left"
    ).merge(first_purchase.rename("first_purchase"), on="customer_id", how="left")
    registration_gap_days = (registration_gap.first_purchase - registration_gap.created_at).dt.total_seconds() / 86400
    refund_payment = r.merge(
        pay[["payment_id", "order_id", "payment_status", "paid_at", "amount"]].rename(
            columns={"order_id": "payment_order_id", "amount": "payment_amount"}
        ), on="payment_id", how="left"
    )
    refunds_before_payment = int((refund_payment.refunded_at < refund_payment.paid_at).sum())
    refunds_on_failed_payment = int((refund_payment.payment_status != "succeeded").sum())
    refund_larger_than_payment = int((refund_payment.amount > refund_payment.payment_amount + 0.01).sum())
    refund_order_payment_mismatches = int((refund_payment.order_id != refund_payment.payment_order_id).sum())
    refunds_by_payment = r.groupby("payment_id").amount.sum()
    successful_payment_amounts = successful.groupby("payment_id").amount.sum()
    refunds_over_payment_total = int(
        (refunds_by_payment.sub(successful_payment_amounts, fill_value=0) > 0.01).sum()
    )
    line_totals = i.groupby("order_id").line_total.sum()
    orders_without_line_items = int((~o.order_id.isin(line_totals.index)).sum())
    subtotal_check = o.set_index("order_id").subtotal.sub(line_totals, fill_value=np.nan)
    total_check = o.order_total - (o.subtotal + o.tax_amount + o.shipping_amount)
    return {
        "row_counts": row_counts,
        "duplicate_rows": duplicate_rows,
        "primary_key_duplicates": primary_key_duplicates,
        "null_counts": null_counts,
        "foreign_key_violations": fk,
        "date_coverage": {
            "orders_start": o.ordered_at.min().isoformat(), "orders_end": o.ordered_at.max().isoformat(),
            "customer_created_start": registration_min.isoformat(), "customer_created_end": registration_max.isoformat(),
        },
        "registration_timing": {
            "customers_with_paid_orders": int(registration_gap.shape[0]),
            "paid_first_purchase_after_registration_over_30_days": int((registration_gap_days > 30).sum()),
            "median_days_registration_to_first_paid_order": round(float(registration_gap_days.median()), 2),
        },
        "financial_reconciliation": {
            "orders_without_order_items": orders_without_line_items,
            "order_subtotal_line_item_mismatches_over_0_01": int((subtotal_check.abs() > 0.01).sum()),
            "order_total_formula_mismatches_over_0_01": int((total_check.abs() > 0.01).sum()),
            "negative_order_item_quantities": int((i.quantity < 0).sum()),
            "negative_payment_amounts": int((pay.amount < 0).sum()),
            "negative_refund_amounts": int((r.amount < 0).sum()),
            "refunds_timestamped_before_payment": refunds_before_payment,
            "refunds_linked_to_failed_payment": refunds_on_failed_payment,
            "refund_events_larger_than_payment_amount": refund_larger_than_payment,
            "refund_order_payment_id_mismatches": refund_order_payment_mismatches,
            "payments_where_aggregate_refunds_exceed_payment": refunds_over_payment_total,
        },
    }


def build_analysis(t: dict[str, pd.DataFrame], out: Path) -> dict:
    out.mkdir(parents=True, exist_ok=True)
    figdir = out / "figures"; figdir.mkdir(exist_ok=True)
    customers, products, orders, items, payments, refunds = [t[x].copy() for x in TABLES]
    successful = payments[payments.payment_status.eq("succeeded")].copy()
    successful_by_order = successful.groupby("order_id").amount.sum().rename("gross_collected")
    refunds_by_order = refunds.groupby("order_id").amount.sum().rename("refund_amount")
    paid_ids = set(successful.order_id)
    paid_orders = orders[orders.order_id.isin(paid_ids)].copy()
    paid_orders = paid_orders.merge(successful_by_order, on="order_id", how="left")
    paid_orders = paid_orders.merge(refunds_by_order, on="order_id", how="left")
    paid_orders.refund_amount = paid_orders.refund_amount.fillna(0)
    paid_orders["net_collected"] = paid_orders.gross_collected - paid_orders.refund_amount
    paid_orders["order_month"] = paid_orders.ordered_at.dt.tz_localize(None).dt.to_period("M").astype(str)

    # Customer-level baseline. Cancelled orders are excluded because they have no successful payment.
    customer_orders = paid_orders.sort_values("ordered_at").copy()
    first = customer_orders.groupby("customer_id").ordered_at.min().rename("first_paid_order")
    customer_orders = customer_orders.join(first, on="customer_id")
    customer_orders["days_from_first"] = (customer_orders.ordered_at - customer_orders.first_paid_order).dt.total_seconds() / 86400
    cust_net = paid_orders.groupby("customer_id").net_collected.sum().rename("net_revenue")
    cust_gross = paid_orders.groupby("customer_id").gross_collected.sum().rename("gross_collected")
    cust = customer_orders.groupby("customer_id").agg(
        order_count=("order_id", "nunique"), first_order=("ordered_at", "min"), last_order=("ordered_at", "max")
    ).join(cust_net).join(cust_gross).join(customers.set_index("customer_id")[["acquisition_channel", "customer_segment", "country_code", "created_at"]])
    cust["repeat_buyer"] = cust.order_count.ge(2)
    as_of = paid_orders.ordered_at.max().normalize() + pd.Timedelta(days=1)
    cust["recency_days"] = (as_of - cust.last_order).dt.days
    cust["average_order_value"] = cust.gross_collected / cust.order_count
    cust["net_revenue_per_order"] = cust.net_revenue / cust.order_count

    # Observation-window repeat rates only include customers with a complete window before data end.
    max_date = paid_orders.ordered_at.max()
    window_rows = []
    for days in [30, 60, 90, 180, 365]:
        mature_ids = first[first <= max_date - pd.Timedelta(days=days)].index
        repeated_ids = customer_orders[
            customer_orders.customer_id.isin(mature_ids)
            & customer_orders.days_from_first.gt(0)
            & customer_orders.days_from_first.le(days)
        ].groupby("customer_id").order_id.nunique()
        repeat_n = int(repeated_ids.gt(0).sum())
        window_rows.append({"window_days": days, "mature_customers": int(len(mature_ids)), "repeat_customers": repeat_n,
                            "repeat_rate": repeat_n / len(mature_ids) if len(mature_ids) else np.nan})
    windows = pd.DataFrame(window_rows)

    # Monthly acquisition cohorts, based on first successfully paid order.
    customer_orders["cohort_month"] = customer_orders.first_paid_order.dt.tz_localize(None).dt.to_period("M").astype(str)
    customer_orders["cohort_age_month"] = (
        (customer_orders.ordered_at.dt.year - customer_orders.first_paid_order.dt.year) * 12
        + customer_orders.ordered_at.dt.month - customer_orders.first_paid_order.dt.month
    ).astype(int)
    cohort_active = customer_orders.groupby(["cohort_month", "cohort_age_month"]).customer_id.nunique().unstack(fill_value=0)
    cohort_size = first.dt.tz_localize(None).dt.to_period("M").astype(str).value_counts().sort_index()
    cohort_retention = cohort_active.div(cohort_size, axis=0).reindex(columns=range(36))
    # Missing months after the final observation are not zero retention; mark them as not yet observable.
    for cohort_label in cohort_retention.index:
        cohort_period = pd.Period(cohort_label, freq="M")
        max_observed_age = (max_date.year - cohort_period.year) * 12 + max_date.month - cohort_period.month
        cohort_retention.loc[cohort_label, cohort_retention.columns > max_observed_age] = np.nan
        cohort_retention.loc[cohort_label, cohort_retention.columns <= max_observed_age] = cohort_retention.loc[cohort_label, cohort_retention.columns <= max_observed_age].fillna(0)
    cohort_retention.to_csv(out / "cohort_retention_monthly.csv", float_format="%.6f")

    # RFM scores are descriptive quintiles at the final observation date, not predicted CLV.
    rfm = cust[["recency_days", "order_count", "net_revenue"]].rename(columns={"order_count": "frequency", "net_revenue": "monetary_net"}).copy()
    rfm["R"] = pd.qcut(rfm.recency_days.rank(method="first"), 5, labels=[5, 4, 3, 2, 1]).astype(int)
    rfm["F"] = pd.qcut(rfm.frequency.rank(method="first"), 5, labels=[1, 2, 3, 4, 5]).astype(int)
    rfm["M"] = pd.qcut(rfm.monetary_net.rank(method="first"), 5, labels=[1, 2, 3, 4, 5]).astype(int)
    rfm["rfm_score"] = rfm[["R", "F", "M"]].sum(axis=1)
    rfm["rfm_tier"] = pd.cut(rfm.rfm_score, bins=[2, 5, 8, 11, 13, 15], labels=["At risk / low", "Developing", "Established", "High value", "Top tier"])
    rfm.to_csv(out / "customer_rfm.csv", index_label="customer_id", float_format="%.2f")
    rfm_summary = rfm.groupby("rfm_tier", observed=False).agg(customers=("rfm_score", "size"), net_revenue=("monetary_net", "sum"), avg_recency_days=("recency_days", "mean"), avg_frequency=("frequency", "mean")).reset_index()
    rfm_summary.to_csv(out / "rfm_segment_summary.csv", index=False, float_format="%.2f")

    # Channel and segment comparisons; these are descriptive, not causal or ROI metrics.
    channel = cust.groupby("acquisition_channel").agg(
        customers=("order_count", "size"), repeat_rate=("repeat_buyer", "mean"), avg_orders=("order_count", "mean"),
        net_revenue=("net_revenue", "sum"), net_revenue_per_customer=("net_revenue", "mean")
    ).reset_index().sort_values("net_revenue", ascending=False)
    segment = cust.groupby("customer_segment").agg(
        customers=("order_count", "size"), repeat_rate=("repeat_buyer", "mean"), avg_orders=("order_count", "mean"),
        net_revenue=("net_revenue", "sum"), net_revenue_per_customer=("net_revenue", "mean")
    ).reset_index().sort_values("net_revenue", ascending=False)
    channel.to_csv(out / "channel_performance.csv", index=False, float_format="%.4f")
    segment.to_csv(out / "customer_segment_performance.csv", index=False, float_format="%.4f")

    monthly = paid_orders.groupby("order_month").agg(orders=("order_id", "nunique"), gross_collected=("gross_collected", "sum"), refunds=("refund_amount", "sum"), net_collected=("net_collected", "sum")).reset_index()
    monthly.to_csv(out / "monthly_revenue.csv", index=False, float_format="%.2f")
    refund_reason = refunds.groupby("refund_reason").agg(refund_events=("refund_id", "nunique"), refunded_amount=("amount", "sum")).reset_index().sort_values("refunded_amount", ascending=False)
    refund_reason.to_csv(out / "refund_reason_analysis.csv", index=False, float_format="%.2f")

    # First/second order interval distribution.
    order_dates = customer_orders.sort_values("ordered_at").groupby("customer_id").ordered_at.apply(list)
    second_gap = pd.Series([(x[1]-x[0]).total_seconds()/86400 for x in order_dates if len(x) > 1], name="days_to_second_order")
    second_gap.to_frame().to_csv(out / "time_to_second_order.csv", index=False, float_format="%.2f")

    total_gross = float(successful.amount.sum()); total_refunds = float(refunds.amount.sum()); total_net = total_gross-total_refunds
    summary = {
        "dataset": "Ecommerce Sales & Returns Dataset v1.0.1 (synthetic educational data)",
        "period_start": paid_orders.ordered_at.min().date().isoformat(), "period_end": paid_orders.ordered_at.max().date().isoformat(),
        "customers_in_source": int(customers.customer_id.nunique()), "customers_with_successful_orders": int(cust.shape[0]),
        "customers_without_successful_orders": int(customers.customer_id.nunique()-cust.shape[0]),
        "orders_in_source": int(len(orders)), "successful_paid_orders": int(paid_orders.order_id.nunique()),
        "cancelled_orders_without_successful_payment": int(len(orders)-len(paid_orders)),
        "order_items": int(len(items)), "products": int(products.product_id.nunique()),
        "gross_successful_payments_usd": round(total_gross,2), "refunds_usd": round(total_refunds,2), "net_collected_after_refunds_usd": round(total_net,2),
        "refund_amount_rate": round(total_refunds/total_gross,6), "orders_with_refunds": int(refunds.order_id.nunique()),
        "orders_with_refunds_rate": round(refunds.order_id.nunique()/len(paid_orders),6),
        "repeat_buyers_lifetime": int(cust.repeat_buyer.sum()), "repeat_buyer_lifetime_rate": round(float(cust.repeat_buyer.mean()),6),
        "one_time_buyers": int((~cust.repeat_buyer).sum()), "median_orders_per_customer": float(cust.order_count.median()),
        "mean_days_to_second_order": round(float(second_gap.mean()),2), "median_days_to_second_order": round(float(second_gap.median()),2),
        "repeat_rate_by_observation_window": windows.to_dict(orient="records"),
        "as_of_date_for_rfm": as_of.date().isoformat(),
        "interpretation_note": "Synthetic portfolio exercise; descriptive associations only. No causal lift, CAC, ROAS, profit or predicted CLV is estimated."
    }
    (out / "summary.json").write_text(json.dumps(summary, indent=2), encoding="utf-8")
    cust.reset_index().to_csv(out / "customer_metrics.csv", index=False, float_format="%.2f")
    windows.to_csv(out / "repeat_rate_windows.csv", index=False, float_format="%.6f")

    # Visuals, use plain matplotlib defaults and save high-resolution assets.
    plt.figure(figsize=(11,5)); plt.plot(monthly.order_month, monthly.net_collected/1e6, linewidth=2)
    plt.xticks(range(0,len(monthly),3), monthly.order_month.iloc[::3], rotation=45, ha="right")
    plt.ylabel("Net collected (USD millions)"); plt.title("Monthly net collected after refunds")
    plt.tight_layout(); plt.savefig(figdir/"monthly_net_collected.png", dpi=180); plt.savefig(figdir/"monthly_net_collected.svg"); plt.close()

    plt.figure(figsize=(8,4.5)); plt.bar(windows.window_days.astype(str), windows.repeat_rate*100)
    plt.ylabel("Customers placing a second order (%)"); plt.xlabel("Days after first paid order")
    plt.title("Repeat purchase within fully observed windows")
    for x,y in enumerate(windows.repeat_rate*100): plt.text(x,y+1,f"{y:.1f}%",ha="center")
    plt.ylim(0, max(windows.repeat_rate*100)*1.18); plt.tight_layout(); plt.savefig(figdir/"repeat_rate_windows.png",dpi=180); plt.savefig(figdir/"repeat_rate_windows.svg"); plt.close()

    plt.figure(figsize=(12,7)); data=cohort_retention.iloc[:,:13].copy()*100
    plt.imshow(data.fillna(np.nan), aspect="auto", interpolation="nearest", vmin=0, vmax=100)
    plt.colorbar(label="Customers active in month (%)"); plt.title("Monthly cohort repeat activity")
    plt.xlabel("Months since first paid order"); plt.ylabel("First-order cohort")
    plt.xticks(range(data.shape[1]), data.columns); plt.yticks(range(data.shape[0]), data.index, fontsize=7)
    plt.tight_layout(); plt.savefig(figdir/"cohort_retention_heatmap.png",dpi=180); plt.savefig(figdir/"cohort_retention_heatmap.svg"); plt.close()

    plt.figure(figsize=(8,4.5)); tmp=channel.sort_values("net_revenue")
    plt.barh(tmp.acquisition_channel,tmp.net_revenue/1e6); plt.xlabel("Net collected (USD millions)")
    plt.title("Net collected by first-touch acquisition channel")
    plt.tight_layout(); plt.savefig(figdir/"channel_net_revenue.png",dpi=180); plt.savefig(figdir/"channel_net_revenue.svg"); plt.close()

    plt.figure(figsize=(8,4.5)); rr=refund_reason.sort_values("refunded_amount")
    plt.barh(rr.refund_reason,rr.refunded_amount/1000); plt.xlabel("Refunded amount (USD thousands)")
    plt.title("Refund amount by recorded reason")
    plt.tight_layout(); plt.savefig(figdir/"refund_reasons.png",dpi=180); plt.savefig(figdir/"refund_reasons.svg"); plt.close()

    return {"summary": summary, "audit": audit_tables(t), "channel": channel, "segment": segment, "rfm": rfm_summary, "refund_reason": refund_reason, "cohort": cohort_retention, "monthly": monthly}


def main():
    parser=argparse.ArgumentParser(); parser.add_argument("--data-dir",type=Path,default=Path("data/raw")); parser.add_argument("--output-dir",type=Path,default=Path("outputs")); args=parser.parse_args()
    tables=load_tables(args.data_dir); audit=audit_tables(tables); results=build_analysis(tables,args.output_dir)
    (args.output_dir/"data_audit.json").write_text(json.dumps(audit,indent=2),encoding="utf-8")
    print(json.dumps(results["summary"],indent=2)); print("\nAudit:",json.dumps(audit,indent=2))

if __name__=="__main__": main()

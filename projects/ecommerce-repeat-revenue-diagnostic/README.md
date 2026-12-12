# E-commerce Repeat Revenue & Retention Diagnostic (2023–2025)

**A reproducible Python + SQL portfolio project by Nur A Alam**

This project demonstrates an end-to-end repeat-revenue diagnostic using the *Ecommerce Sales & Returns Dataset v1.0.1* from Analytics Engineering. It covers 100,000 orders and six linked source tables over 1 January 2023–31 December 2025.

> **Data disclosure:** The source is explicitly synthetic educational data. It represents a fictional business, not a Shopify merchant, a real client, or industry benchmarks. The results below are analytical outputs from that synthetic dataset. They must not be presented as client outcomes.

## Executive snapshot

| Measure | Result |
|---|---:|
| Customers in source | 20,000 |
| Customers with a successful paid order | 19,850 |
| Successful paid orders | 97,024 |
| Order-line records | 237,537 |
| Gross successful payments | $63,458,562.67 |
| Refunds | $3,387,902.65 |
| Net collected after recorded refunds | **$60,070,660.02** |
| Refund amount / successful payments | 5.34% |
| Customers with 2+ paid orders over full observation | 95.80% |
| 90-day repeat purchase rate, fully matured customers | **35.90%** |
| Median time to second paid order | 137.64 days |

The lifetime repeat rate is not a standalone performance benchmark: customers have different observation lengths, and this synthetic dataset has unusual customer-registration timing. The fully observed 30/60/90/180/365-day repeat rates are therefore reported alongside it.

## What is included

- **Data audit:** row counts, nulls, duplicates, key integrity, date coverage and financial reconciliations.
- **Revenue baseline:** successful payments, refunds and net collected amounts at order and customer level.
- **Repeat purchase:** one-time vs repeat customers, time to second purchase and fully matured repeat windows.
- **Cohort analysis:** first-paid-order monthly cohorts with month-age retention matrix and heatmap.
- **Customer value:** descriptive RFM scoring using recency, frequency and net collected revenue.
- **Commercial cuts:** acquisition-channel and customer-segment summaries, plus refund-reason analysis.
- **Reproducibility:** Python analysis pipeline, SQLite-compatible SQL, tests, documented definitions and derived outputs.

## Quick start

1. Download the **source CSV tables** from [Analytics Engineering](https://www.analyticsengineering.com/datasets/ecommerce-sales/download/source-csv).
2. Extract the six files into `data/raw/` so the folder contains `customers.csv`, `products.csv`, `orders.csv`, `order_items.csv`, `payments.csv`, and `refunds.csv`.
3. Install dependencies and run the analysis:

```bash
python -m venv .venv
# Windows: .venv\\Scripts\\activate
# macOS/Linux: source .venv/bin/activate
pip install -r requirements.txt
python src/analysis.py --data-dir data/raw --output-dir outputs
```

4. Run tests:

```bash
python -m unittest discover -s tests -v
```

The SQL scripts are designed for SQLite. Import the six CSV files as tables with the same names, or use the source SQLite download from the dataset provider.

## Key interpretation

- **95.80% lifetime repeat buyers** means 19,017 of 19,850 paying customers placed at least two paid orders during the full three-year observation period. It does not mean 95.8% repurchased within 30, 60 or 90 days.
- Among customers whose full follow-up window is observable, repeat purchase was 15.74% within 30 days, 26.65% within 60 days and 35.90% within 90 days.
- Median time between first and second paid orders was 137.64 days. The mean was 195.58 days, indicating a long right tail.
- $60.07m is **successful payments less recorded refunds**. It is not profit, contribution margin or revenue net of every possible adjustment.
- The first-touch channel field has no media spend or cost data. Channel comparisons are descriptive only; CAC, ROAS and incremental lift cannot be calculated.
- The RFM output is a historical segmentation snapshot as of 1 January 2026. It is not a predictive CLV model or churn probability.

## Dataset provenance and licence

Analytics Engineering, *Ecommerce Sales & Returns Dataset v1.0.1*, coverage 2023-01-01 to 2025-12-31, synthetic educational data. The source states version 1.0.1 was updated 22 November 2026 and is licensed under **CC BY 4.0**. Attribution: Analytics Engineering, [Ecommerce Sales & Returns Dataset](https://www.analyticsengineering.com/datasets/ecommerce-sales). See `data/README.md` and `data/LICENSE.txt` for attribution and licence details.

## Project structure

```text
├── data/                 # download instructions; raw source files are not committed
├── docs/                 # executive report, methodology and data audit
├── outputs/              # derived CSV/JSON results and figures
├── sql/                  # auditable SQLite queries
├── src/analysis.py       # reproducible analysis pipeline
├── tests/                # metric and logic checks
├── requirements.txt
└── README.md
```

## Scope boundaries

This is a portfolio demonstration of a Shopify-style repeat-revenue diagnostic workflow. The source dataset is not Shopify data and contains no marketing spend, campaign attribution, customer-level gross margin history, or experimental treatment assignment. Accordingly, this project does **not** claim Shopify integration, causal campaign impact, CAC, ROAS, profit, predicted lifetime value, or client results.

**Author:** Nur A Alam · [Website](https://nuralamanalytics.com/) · [GitHub](https://github.com/nur-alam-analytics)

# Data audit record

**Source:** Analytics Engineering, Ecommerce Sales & Returns Dataset v1.0.1  
**Coverage:** 2023-01-01 to 2025-12-31  
**Source type:** Synthetic educational data  
**Audit script:** `src/analysis.py` (`audit_tables`)

**Audit scope note:** The initial published audit did not separately test whether each refund's `order_id` matches the order attached to its `payment_id`, whether multiple refund events cumulatively exceed a payment, or whether any order has no order-line rows. These checks have now been added to the Python and SQL audit scripts. Their results are intentionally not stated until the source data is rerun.

## Table profile

| Table | Rows | Null cells | Duplicate full rows |
|---|---:|---:|---:|
| customers | 20,000 | 0 | 0 |
| products | 1,200 | 0 | 0 |
| orders | 100,000 | 0 | 0 |
| order_items | 237,537 | 0 | 0 |
| payments | 105,388 | 0 | 0 |
| refunds | 7,910 | 0 | 0 |

## Relationship checks

| Relationship | Missing references |
|---|---:|
| orders → customers | 0 |
| order_items → orders | 0 |
| order_items → products | 0 |
| payments → orders | 0 |
| refunds → payments | 0 |
| refunds → orders | 0 |

## Financial reconciliation

- Order subtotal vs. sum of order-line totals: **0** orders differ by more than $0.01.
- Order total vs. subtotal + tax + shipping: **0** orders differ by more than $0.01.
- The audit now separately checks orders without line items, refund-to-payment/order ID consistency, and aggregate refunds per payment. These new checks must be rerun against the source CSVs before their results can be reported.

## Date and semantic observations

- Order activity: 2023-01-01 through 2025-12-31.
- Customer registration dates: 2023-01-01 through 2023-04-01 only.
- 15,037 of 19,850 paying customers first purchase more than 30 days after recorded registration; median gap is 117.03 days.
- This does not prove the data are wrong, but it is a material semantic pattern to confirm with the dataset publisher before treating `created_at` as a true signup timestamp in a live business analysis.
- The cohort anchor is therefore first successful paid order, not registration date.

## Audit conclusion

The six tables pass the tested completeness, uniqueness, key-integrity and arithmetic checks. Passing structural checks does not establish that the synthetic data reflect real merchant behavior. The narrow registration-date window, high cumulative repeat rate and synthetic source designation remain important limitations.

## Analysis boundary

The available fields support order, customer, payment and refund analysis, together with descriptive summaries of the supplied first-touch channel and customer-segment fields. The source does not include advertising spend, campaign-level attribution, experiment assignment or verified Shopify platform fields. CAC, ROAS, incremental lift, profit and predictive CLV cannot be established from these data and are not claimed. Net collected after refunds is not profit.

This audit uses synthetic educational data, not client data. Client information is not displayed in portfolio materials and is handled confidentially under applicable NDA and agreed confidentiality terms.

## Refund timestamp exception

A join from refund events to their payment attempts found **173 refund records timestamped before the associated payment timestamp**. All 7,910 refunds link to successful payments, and no refund event exceeds its associated payment amount. The 173 timestamp exceptions should be investigated with the source owner before using refund timing for operational SLA analysis. Refund amount totals remain included in the financial summary because the monetary records reconcile, but refund-date sequence is not treated as reliable for time-to-refund analysis.

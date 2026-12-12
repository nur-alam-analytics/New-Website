# Methodology and metric definitions

## Analysis grain and joins

- `customers`: one row per customer.
- `orders`: one row per order.
- `order_items`: one row per order line.
- `payments`: one row per payment attempt.
- `refunds`: one row per refund event.
- `products`: one row per product.

The main purchase table is created by selecting orders with at least one successful payment. Successful payment attempts are summed to the order. Refund events are summed to the order and subtracted from successful payments. The audit also verifies that each refund's order identifier agrees with the order linked to its payment, and checks cumulative refunds against each payment amount. Customer metrics are aggregated only after reaching order grain, preventing a one-to-many join from multiplying order value by line items, payment attempts or refund events.

## Purchase eligibility

An order counts as a paid purchase if it has at least one `payments.payment_status = 'succeeded'` record. Orders with no successful payment (2,976 in this dataset) are excluded from purchase, frequency and repeat metrics. Multiple successful payment attempts for one order are summed. This is consistent with the payment ledger structure supplied by the dataset.

## Revenue definitions

- `gross_collected`: sum of successful payment amounts.
- `refund_amount`: sum of refund events linked to the order.
- `net_collected`: gross_collected minus refund_amount.

This is a cash-collection proxy based on the supplied payment and refund records. It is not accounting revenue or profit. Tax, shipping, COGS, payment fees, fulfilment, marketing costs and operating costs are not deducted.

## Repeat purchase

- Lifetime repeat buyer: paying customer with at least two distinct successful paid orders during the full observed period.
- Fixed-window repeat: paying customer with a second distinct successful paid order strictly after the first paid-order timestamp and no more than N × 24 hours later.
- Mature customer for N days: first paid-order timestamp is at least N × 24 hours before the final successful paid-order timestamp. The SQL implementation preserves timestamp precision to match Python.

The mature-customer denominator ensures each included customer has a complete opportunity to repurchase within the specified window. Repeat rates are not calculated from registration dates.

## Cohort retention

Cohort month is the calendar month of first successful paid order. Cohort age is the calendar-month difference between each paid order month and the customer's first paid order month. Monthly activity means at least one successful paid order in the cohort-age month. Months after the dataset end are null/unobserved, not zero. This is purchase activity retention, not revenue retention.

## RFM

RFM snapshot date is 2026-01-01, the day after the final date of source order activity. Recency is whole days since last paid order. Frequency is count of distinct successful paid orders. Monetary is net collected after refunds. Each metric is ranked into five approximately equal-sized groups. Recency scoring is reversed so more recent customers receive a higher score. Frequency and monetary scores increase with the value. The sum is used as a descriptive ranking only.

## Channel and segment analysis

Acquisition channel is the customer table's first-touch channel. Results are customer-level net collected totals and averages. No cost or campaign data are provided, so the analysis does not estimate CAC, ROAS, channel contribution margin or incremental effect. Customer segments are provided categorical attributes, not model-generated labels.

## Analysis boundary and confidentiality

The available source fields support order, customer, payment and refund analysis, plus descriptive summaries of supplied first-touch channel and customer-segment attributes. There is no advertising spend, campaign-level attribution, experiment assignment or verified Shopify platform data. CAC, ROAS, incremental lift, profit and predictive CLV are outside the evidence boundary and are not claimed. Net collected after refunds must not be interpreted as profit.

Dataset provenance and classification are documented in the project README. Client data is never displayed in portfolio materials. Client information is treated as confidential under the applicable NDA and agreed terms; public sharing of client work requires explicit written permission.

## Reproducibility

The pipeline is `src/analysis.py`. It writes CSV and JSON outputs plus PNG figures to `outputs/`. SQL equivalents are in `sql/`. Run from the project root after placing the six source CSVs in `data/raw/`.

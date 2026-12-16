# Methodology & Metric Definitions

## Question
How do channel funnel metrics, acquisition costs and attributed revenue compare, and what should be validated before a retailer changes its marketing budget?

## Dataset
288 synthetic campaign-month records for fictional Cedar & Coast, January–December 2025. Six channels and four campaign types. No client or platform data is used.

## Quality controls
The analysis validates required columns, nulls, non-negative values, clicks ≤ impressions, conversions ≤ clicks and uniqueness of date/campaign/channel records.

## Metrics
- CTR = total clicks / total impressions.
- Conversion rate = total conversions / total clicks.
- CPC = total spend / total clicks.
- CPA = total spend / total conversions.
- Attributed ROAS = attributed revenue / total spend.
- Spend share and revenue share use channel totals divided by overall totals.

## Decision controls
A high attributed ROAS is not proof of incremental return. Validate attribution windows, overlapping credit, refunds, discounts, product margins, fulfilment, agency/creative costs, new-customer mix, and marginal returns. Use holdouts, geo tests or another suitable experiment before material budget reallocations.

## Limitations
All records and channel response patterns are synthetic. No customer-level journeys, counterfactual, real platform exports, refund data or product-level margins exist. Results are illustrative only and must not be presented as client outcomes or expected market performance.

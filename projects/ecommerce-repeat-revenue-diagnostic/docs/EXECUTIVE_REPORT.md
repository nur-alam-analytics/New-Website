# Executive report: Repeat revenue, customer retention and refunds

**Analysis period:** 1 January 2023–31 December 2025  
**Prepared by:** Nur A Alam  
**Dataset:** Analytics Engineering, Ecommerce Sales & Returns Dataset v1.0.1  
**Evidence status:** Synthetic educational dataset; portfolio demonstration only

## Executive summary

The dataset contains 100,000 orders, 237,537 order lines and 20,000 customer records. A total of 97,024 orders have a successful payment, representing 19,850 customers. Successful payment records total **$63.46m**. Recorded refunds total **$3.39m**, leaving **$60.07m net collected after refunds**.

The full-period repeat-buyer rate is **95.80%**: 19,017 of 19,850 customers with a successful paid order made at least one additional paid order during the three-year observation. This is a cumulative measure, not a 30- or 90-day retention measure. For a more decision-useful view, repeat purchase was **15.74% within 30 days**, **26.65% within 60 days**, and **35.90% within 90 days** among customers with a complete observation window. The median time to a second paid order was **137.64 days**.

The main commercial message is not that the business has exceptional retention. The dataset is synthetic, and its customer and order patterns should not be treated as market benchmarks. The useful analytical demonstration is the discipline of separating cumulative repeat purchasing from fixed-window retention, reconciling successful payments and refunds, and surfacing data limitations before making recommendations.

## 1. Commercial baseline

| Measure | Result | Definition |
|---|---:|---|
| Customer records | 20,000 | Distinct source customer IDs |
| Paying customers | 19,850 | Customers with at least one order having a successful payment |
| Orders | 100,000 | All source orders |
| Successful paid orders | 97,024 | Distinct orders with a successful payment |
| Orders without successful payment | 2,976 | Cancelled orders excluded from purchase metrics |
| Order lines | 237,537 | Source order-item records |
| Gross successful payments | $63,458,562.67 | Sum of successful payment attempts |
| Recorded refunds | $3,387,902.65 | Sum of refund events |
| Net collected after refunds | **$60,070,660.02** | Successful payments less recorded refunds |
| Refund amount rate | 5.34% | Refund amount divided by successful payment amount |
| Orders with at least one refund | 8.15% | Distinct refunded orders divided by successful paid orders |

The project uses successful payment records as the purchase basis. Cancelled orders with no successful payment are excluded. Multiple payment attempts are aggregated to the order before calculating customer value. Refunds are subtracted from the related successful payment amount.

## 2. Repeat purchase and time to second order

| Observation window | Mature customers | Customers with another paid order | Repeat rate |
|---|---:|---:|---:|
| 30 days | 19,819 | 3,120 | 15.74% |
| 60 days | 19,797 | 5,276 | 26.65% |
| 90 days | 19,770 | 7,098 | 35.90% |
| 180 days | 19,636 | 11,121 | 56.64% |
| 365 days | 19,164 | 15,448 | 80.61% |

A customer is mature for a window only when the dataset contains the full number of days after their first successful paid order. A repeat is a second distinct paid order strictly after the first order and within the selected window. This avoids treating customers acquired near the end of the dataset as non-repeaters simply because they have not had enough time.

Across all customers who made at least two paid orders, the median time from first to second order was **137.64 days** and the mean was **195.58 days**. The mean being materially higher than the median indicates a long right tail. A real merchant should use its own product replenishment and buying cycle to decide which intervention windows are commercially sensible.

![Repeat purchase by fully observed window](../outputs/figures/repeat_rate_windows.svg)

## 3. Cohort retention

Cohorts are assigned by the month of each customer's first successful paid order, not the account-registration date. Month 0 is the first-order month; month 1 is the next calendar month. A customer is counted as active in a cohort age month if they place at least one successful paid order in that month. Cohort cells beyond the dataset's final observed month are left blank, not set to zero.

The cohort matrix is in `outputs/cohort_retention_monthly.csv`, and the visual is in `outputs/figures/cohort_retention_heatmap.svg`.

The cohort view should be read as repeat purchasing activity by month since first paid order. It is not a subscription-style contractual retention curve, and a customer who skips one month can return later. It is also not revenue retention or net revenue retention.

## 4. Customer value and RFM

RFM is calculated as a descriptive snapshot as of **1 January 2026**:

- **Recency:** days since the customer's most recent successful paid order.
- **Frequency:** number of distinct successful paid orders during the observation period.
- **Monetary:** successful payments less recorded refunds, aggregated to customer.

Each component is assigned a relative quintile score. The combined score is the sum of R, F and M. This is a relative ranking within this dataset, not a universal customer classification. It is not predicted customer lifetime value, margin or churn probability.

| RFM tier | Customers | Net collected | Average recency | Average paid orders |
|---|---:|---:|---:|---:|
| At risk / low | 3,682 | $4.35m | 475.6 days | 2.32 |
| Developing | 5,085 | $10.74m | 234.7 days | 3.71 |
| Established | 5,715 | $18.44m | 157.1 days | 5.25 |
| High value | 3,359 | $15.10m | 103.7 days | 6.85 |
| Top tier | 2,009 | $11.45m | 41.8 days | 8.24 |

The top-tier group represents approximately 10.1% of paying customers and 19.1% of net collected value in this dataset. That is a historical concentration result, not proof that a campaign targeting these customers would generate incremental revenue.

## 5. Acquisition channel and customer segment

First-touch acquisition channel is joined to customer-level paid-order activity. Net revenue per customer varies only modestly across the five synthetic channels, from approximately $2,995 to $3,065. The repeat-buyer rate is also tightly grouped around 95.6%–96.2%.

This similarity is a reason for restraint, not a reason to declare one channel superior. The dataset contains no channel spend, campaign cost, impression, click or attribution-window data. CAC, ROAS, payback, incremental lift and channel profitability cannot be calculated.

Customer segment comparisons are also descriptive. Segment membership is supplied in the synthetic customer table and is not inferred from observed behavior.

## 6. Refund analysis

The recorded refund events total $3.39m across 7,910 refunded orders. The amount by recorded reason is:

| Refund reason | Events | Refunded amount |
|---|---:|---:|
| Customer return | 1,993 | $884,581.64 |
| Duplicate | 1,995 | $846,798.68 |
| Damaged | 2,039 | $845,807.01 |
| Late delivery | 1,883 | $810,715.32 |

The distribution is relatively even. A real business should validate the reason taxonomy, distinguish avoidable operational issues from preference returns, and connect refund reasons to product, fulfilment and customer cohorts before prioritising interventions.

![Refund amount by reason](../outputs/figures/refund_reasons.svg)

## 7. Data quality and limitations

### Checks that passed

- No duplicate full rows in the six source tables.
- No missing values in the six source tables.
- No broken customer, product, order or payment foreign-key references across the tested relationships.
- Every order subtotal reconciles to the sum of its order-line totals within $0.01.
- Every order total reconciles to subtotal plus tax and shipping within $0.01.
- Refund totals do not exceed the related successful payment amounts in the tested order-level reconciliation. All refund records link to successful payments and none exceeds its associated payment amount.
- **173 refund events are timestamped before their associated payment timestamps** in the initial audit. This is a temporal data-quality exception; refund timing should not be used for operational SLA analysis until investigated.
- The audit code has since been extended to check refund-to-payment order-ID consistency, cumulative refunds per payment, and orders without line items. Those additional checks have not yet been rerun on the source CSVs, so no results are asserted here.

### Issues that require explicit disclosure

1. **Synthetic data:** The publisher states that the data models a fictional business. It cannot substantiate real-world Shopify performance or market benchmarks.
2. **Customer registration coverage:** The 20,000 customer `created_at` dates run only from 1 January to 1 April 2023, while orders continue to 31 December 2025. Among 19,850 paying customers, 15,037 first paid more than 30 days after their recorded registration; the median registration-to-first-paid-order gap is 117.03 days. This may reflect a long registration-to-purchase lag or synthetic generator design. Cohorts therefore use first paid order, not registration date.
3. **Very high lifetime repeat rate:** 95.80% of paying customers have at least two paid orders over the full period. This is not a 90-day metric and should not be compared with a merchant benchmark.
4. **No advertising cost:** First-touch channels exist, but spend and campaign data do not. CAC and ROAS are out of scope.
5. **No causal design:** There is no treatment/control assignment or experiment. Recommendations are hypotheses to test, not measured uplift.
6. **No predictive CLV:** RFM is descriptive. No future revenue or margin forecast is claimed.
7. **Net collected is not profit:** The measure subtracts recorded refunds from successful payments but does not deduct product cost, fulfilment, payment fees, marketing spend, operating expense or tax obligations.
8. **Refund timestamp ordering:** 173 of 7,910 refund events have a timestamp earlier than the linked successful payment. Refund amounts can be included in the net-collected reconciliation, but time-to-refund analysis is not reliable until this is resolved.
9. **No Shopify-specific schema:** The dataset is generic e-commerce source data, not a Shopify export. Field mapping and platform-specific validation would be needed for a live engagement.
10. **Analysis boundary:** The source supports order, customer, payment and refund analysis, plus descriptive summaries of supplied first-touch channel and segment fields. It does not contain advertising spend, campaign-level attribution, experiment assignment or verified Shopify platform fields. CAC, ROAS, incremental lift, profit and predictive CLV are not calculated or claimed.

## Client confidentiality

This report uses synthetic educational data and contains no client records. I do not publish or display client data in my portfolio. Client information is treated as confidential and handled in accordance with the applicable NDA and agreed confidentiality terms. Any client work shared publicly requires the client's explicit written permission.

## 8. Practical next steps for a real merchant

1. Rebuild the baseline from Shopify order, customer, refund and discount exports, agreeing the treatment of cancellations, partial refunds, taxes, shipping and test orders before calculating metrics.
2. Set 30/60/90-day repeat windows around the merchant's actual replenishment and purchase cycle, and compare only fully matured cohorts.
3. Identify cohorts and customer groups with weaker repeat activity, then inspect product mix, discount depth, refund reasons and fulfilment experience.
4. Use RFM to prioritise investigation and message testing, not to assume customer intent. Protect holdout groups when measuring campaign impact.
5. Add channel spend and campaign cost only when the client can provide reliable source data. Calculate CAC and contribution after variable costs only when those inputs are available.

## Conclusion

The strongest part of this project is the decision discipline: reconcile the data, define a paid-order basis, account for refunds, control for observation time, separate historical value from predicted CLV, and state where the data cannot support a claim. Those practices map directly to the structure of a professional repeat-revenue diagnostic while keeping the synthetic dataset's limitations visible.

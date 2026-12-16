# Marketing Channel Efficiency — Portfolio Analysis

## Evidence status
Cedar & Coast is fictional. All 288 campaign-month records in this project are synthetic, generated for this portfolio demonstration. They are not client data, real advertising-platform results or a benchmark for actual channel performance.

## Scope
Six channels, four campaign types per channel per month, January–December 2025. Fields include impressions, clicks, spend, conversions and attributed revenue.

## Reproduce
Install Python 3.10+, pandas and matplotlib, then run:

```bash
pip install -r requirements.txt
python src/analyze_marketing.py
```

## Metrics
CTR = clicks / impressions; conversion rate = conversions / clicks; CPC = spend / clicks; CPA = spend / conversions; attributed ROAS = attributed revenue / spend. Channel rates are calculated from aggregated numerators and denominators, not averages of row-level rates.

## Interpretation
Attribution is not incrementality. Before budget changes, reconcile platform spend with finance, define attribution windows, deduplicate orders, account for refunds and full campaign costs, separate new and returning customers, and test incremental lift. Do not treat synthetic rankings as real channel advice.

## Files
- data/campaign_performance.csv — source dataset
- src/analyze_marketing.py — reproducible analysis
- sql/channel_performance.sql — SQL examples
- docs/EXECUTIVE_REPORT.md — findings and decision implications
- docs/METHODOLOGY.md — metric definitions and limitations
- outputs/channel_summary.csv and outputs/monthly_summary.csv — generated summaries
- outputs/channel_roas.png/.svg and outputs/monthly_roas.png/.svg — generated visual checks

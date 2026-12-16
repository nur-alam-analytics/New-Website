-- Channel-level efficiency metrics; source table: campaign_performance
WITH totals AS (
 SELECT channel, COUNT(*) campaign_month_records, SUM(impressions) impressions,
 SUM(clicks) clicks, SUM(spend) spend, SUM(conversions) conversions,
 SUM(revenue) attributed_revenue
 FROM campaign_performance GROUP BY channel
)
SELECT channel,campaign_month_records,impressions,clicks,conversions,spend,attributed_revenue,
 1.0*clicks/NULLIF(impressions,0) ctr,
 1.0*conversions/NULLIF(clicks,0) conversion_rate,
 1.0*spend/NULLIF(clicks,0) cpc,
 1.0*spend/NULLIF(conversions,0) cpa,
 1.0*attributed_revenue/NULLIF(spend,0) attributed_roas,
 1.0*spend/SUM(spend) OVER() spend_share,
 1.0*attributed_revenue/SUM(attributed_revenue) OVER() revenue_share
FROM totals ORDER BY attributed_roas DESC;

-- Monthly trend
SELECT SUBSTR(date,1,7) month,SUM(spend) spend,SUM(revenue) attributed_revenue,
 SUM(conversions) conversions,1.0*SUM(revenue)/NULLIF(SUM(spend),0) attributed_roas
FROM campaign_performance GROUP BY SUBSTR(date,1,7) ORDER BY month;

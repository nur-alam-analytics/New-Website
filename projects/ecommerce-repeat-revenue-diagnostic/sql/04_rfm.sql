-- RFM inputs at 2026-01-01. This query supplies raw RFM metrics; quintile scoring
-- is implemented in Python to handle ties and rank direction consistently.
WITH successful_payment AS (
  SELECT order_id,SUM(amount) AS gross_collected FROM payments
  WHERE payment_status='succeeded' GROUP BY order_id
), refund_by_order AS (
  SELECT order_id,SUM(amount) AS refunds FROM refunds GROUP BY order_id
), paid_order AS (
  SELECT o.order_id,o.customer_id,DATE(o.ordered_at) AS ordered_date,
         p.gross_collected-COALESCE(r.refunds,0) AS net_collected
  FROM orders o JOIN successful_payment p USING(order_id)
  LEFT JOIN refund_by_order r USING(order_id)
)
SELECT customer_id,
       CAST(julianday('2026-01-01')-julianday(MAX(ordered_date)) AS INTEGER) AS recency_days,
       COUNT(DISTINCT order_id) AS frequency,
       ROUND(SUM(net_collected),2) AS monetary_net
FROM paid_order GROUP BY customer_id;

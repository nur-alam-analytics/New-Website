-- Paid-order basis: an order is eligible when it has at least one successful payment.
-- Aggregate payments and refunds separately to order grain before joining.
WITH successful_payment AS (
  SELECT order_id, SUM(amount) AS gross_collected
  FROM payments WHERE payment_status='succeeded' GROUP BY order_id
), refund_by_order AS (
  SELECT order_id, SUM(amount) AS refunds FROM refunds GROUP BY order_id
), paid_order AS (
  SELECT o.order_id, o.customer_id, o.ordered_at,
         p.gross_collected, COALESCE(r.refunds,0) AS refunds,
         p.gross_collected-COALESCE(r.refunds,0) AS net_collected
  FROM orders o JOIN successful_payment p USING(order_id)
  LEFT JOIN refund_by_order r USING(order_id)
), customer_value AS (
  SELECT customer_id, COUNT(DISTINCT order_id) AS paid_orders,
         SUM(gross_collected) AS gross_collected,
         SUM(refunds) AS refunds,
         SUM(net_collected) AS net_collected,
         MIN(ordered_at) AS first_paid_order,
         MAX(ordered_at) AS last_paid_order
  FROM paid_order GROUP BY customer_id
)
SELECT COUNT(*) AS paying_customers,
       SUM(CASE WHEN paid_orders>=2 THEN 1 ELSE 0 END) AS repeat_customers,
       ROUND(100.0*SUM(CASE WHEN paid_orders>=2 THEN 1 ELSE 0 END)/COUNT(*),2) AS lifetime_repeat_rate_pct,
       ROUND(SUM(gross_collected),2) AS gross_successful_payments,
       ROUND(SUM(refunds),2) AS refunds,
       ROUND(SUM(net_collected),2) AS net_collected_after_refunds
FROM customer_value;

-- Customer-level export for an RFM or CRM handover (no customer PII is present in this dataset).
WITH successful_payment AS (
  SELECT order_id, SUM(amount) AS gross_collected FROM payments
  WHERE payment_status='succeeded' GROUP BY order_id
), refund_by_order AS (
  SELECT order_id, SUM(amount) AS refunds FROM refunds GROUP BY order_id
), paid_order AS (
  SELECT o.order_id,o.customer_id,o.ordered_at,p.gross_collected,
         COALESCE(r.refunds,0) AS refunds,
         p.gross_collected-COALESCE(r.refunds,0) AS net_collected
  FROM orders o JOIN successful_payment p USING(order_id)
  LEFT JOIN refund_by_order r USING(order_id)
)
SELECT customer_id, COUNT(DISTINCT order_id) AS frequency,
       ROUND(SUM(net_collected),2) AS monetary_net,
       MIN(ordered_at) AS first_paid_order, MAX(ordered_at) AS last_paid_order
FROM paid_order GROUP BY customer_id;

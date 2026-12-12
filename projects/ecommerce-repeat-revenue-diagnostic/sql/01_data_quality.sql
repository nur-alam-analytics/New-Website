-- Run in SQLite after importing the six source CSVs as tables.
-- 1) Row counts and null checks
SELECT 'customers' AS table_name, COUNT(*) AS rows FROM customers UNION ALL
SELECT 'products', COUNT(*) FROM products UNION ALL
SELECT 'orders', COUNT(*) FROM orders UNION ALL
SELECT 'order_items', COUNT(*) FROM order_items UNION ALL
SELECT 'payments', COUNT(*) FROM payments UNION ALL
SELECT 'refunds', COUNT(*) FROM refunds;

SELECT
  (SELECT COUNT(*) FROM orders o LEFT JOIN customers c ON o.customer_id=c.customer_id WHERE c.customer_id IS NULL) AS orders_without_customer,
  (SELECT COUNT(*) FROM order_items i LEFT JOIN orders o ON i.order_id=o.order_id WHERE o.order_id IS NULL) AS items_without_order,
  (SELECT COUNT(*) FROM order_items i LEFT JOIN products p ON i.product_id=p.product_id WHERE p.product_id IS NULL) AS items_without_product,
  (SELECT COUNT(*) FROM payments p LEFT JOIN orders o ON p.order_id=o.order_id WHERE o.order_id IS NULL) AS payments_without_order,
  (SELECT COUNT(*) FROM refunds r LEFT JOIN payments p ON r.payment_id=p.payment_id WHERE p.payment_id IS NULL) AS refunds_without_payment;

-- 2) Financial arithmetic checks
WITH line_totals AS (
  SELECT order_id, SUM(line_total) AS line_subtotal FROM order_items GROUP BY order_id
)
SELECT
  SUM(CASE WHEN ABS(o.subtotal-l.line_subtotal)>0.01 THEN 1 ELSE 0 END) AS subtotal_mismatches,
  SUM(CASE WHEN ABS(o.order_total-(o.subtotal+o.tax_amount+o.shipping_amount))>0.01 THEN 1 ELSE 0 END) AS total_mismatches
FROM orders o LEFT JOIN line_totals l USING(order_id);

-- Orders without line items must be surfaced separately; an inner join hides them.
SELECT COUNT(*) AS orders_without_order_items
FROM orders o LEFT JOIN order_items i USING(order_id)
WHERE i.order_id IS NULL;

-- 3) Check source dates before using account-created dates as cohort anchors.
SELECT MIN(created_at) AS first_customer_created_at,
       MAX(created_at) AS last_customer_created_at
FROM customers;
SELECT MIN(ordered_at) AS first_ordered_at, MAX(ordered_at) AS last_ordered_at FROM orders;

-- Refund events should not precede their associated successful payment timestamps.
SELECT COUNT(*) AS refunds_before_payment
FROM refunds r JOIN payments p USING(payment_id)
WHERE r.refunded_at < p.paid_at;

SELECT COUNT(*) AS refunds_linked_to_failed_payment
FROM refunds r JOIN payments p USING(payment_id)
WHERE p.payment_status <> 'succeeded';


-- Validate refund linkage to the exact payment and aggregate refund amount per payment.
SELECT
  SUM(CASE WHEN r.order_id <> p.order_id THEN 1 ELSE 0 END) AS refund_order_payment_mismatches,
  SUM(CASE WHEN p.payment_status <> 'succeeded' THEN 1 ELSE 0 END) AS refunds_linked_to_failed_payment
FROM refunds r JOIN payments p USING(payment_id);

WITH refund_by_payment AS (
  SELECT payment_id, SUM(amount) AS refunded_amount
  FROM refunds GROUP BY payment_id
)
SELECT COUNT(*) AS payments_where_aggregate_refunds_exceed_payment
FROM refund_by_payment r
JOIN payments p USING(payment_id)
WHERE r.refunded_amount > p.amount + 0.01;

-- Monthly paid-order cohorts. Cohort is the first successful paid-order month.
-- Month 0 is the first order month; activity is at least one paid order in that month.
WITH successful_order AS (
  SELECT DISTINCT o.order_id,o.customer_id,DATE(o.ordered_at) AS ordered_date
  FROM orders o JOIN payments p ON o.order_id=p.order_id
  WHERE p.payment_status='succeeded'
), first_order AS (
  SELECT customer_id, MIN(ordered_date) AS first_paid_date FROM successful_order GROUP BY customer_id
), cohort_order AS (
  SELECT s.customer_id,s.order_id,s.ordered_date,
         STRFTIME('%Y-%m',f.first_paid_date) AS cohort_month,
         (CAST(STRFTIME('%Y',s.ordered_date) AS INTEGER)-CAST(STRFTIME('%Y',f.first_paid_date) AS INTEGER))*12
         + CAST(STRFTIME('%m',s.ordered_date) AS INTEGER)-CAST(STRFTIME('%m',f.first_paid_date) AS INTEGER) AS cohort_age_month
  FROM successful_order s JOIN first_order f USING(customer_id)
), cohort_size AS (
  SELECT cohort_month,COUNT(DISTINCT customer_id) AS cohort_customers
  FROM cohort_order WHERE cohort_age_month=0 GROUP BY cohort_month
), cohort_activity AS (
  SELECT cohort_month,cohort_age_month,COUNT(DISTINCT customer_id) AS active_customers
  FROM cohort_order GROUP BY cohort_month,cohort_age_month
)
SELECT a.cohort_month,a.cohort_age_month,s.cohort_customers,a.active_customers,
       ROUND(100.0*a.active_customers/s.cohort_customers,2) AS active_rate_pct
FROM cohort_activity a JOIN cohort_size s USING(cohort_month)
ORDER BY a.cohort_month,a.cohort_age_month;

-- Fixed-window repeat rate: only customers with a fully observed window are included.
WITH paid_order AS (
  -- Keep timestamp precision so this matches Python's elapsed-day definition.
  SELECT DISTINCT o.customer_id,o.order_id,o.ordered_at
  FROM orders o JOIN payments p ON o.order_id=p.order_id WHERE p.payment_status='succeeded'
), first_order AS (
  SELECT customer_id,MIN(ordered_at) AS first_ordered_at FROM paid_order GROUP BY customer_id
), bounds AS (SELECT MAX(ordered_at) AS final_ordered_at FROM paid_order), windows(days) AS (VALUES(30),(60),(90),(180),(365))
SELECT w.days,
       COUNT(*) AS mature_customers,
       SUM(CASE WHEN EXISTS (
         SELECT 1 FROM paid_order p WHERE p.customer_id=f.customer_id
           AND p.ordered_at>f.first_ordered_at
           AND (julianday(p.ordered_at)-julianday(f.first_ordered_at))*1.0<=w.days
       ) THEN 1 ELSE 0 END) AS repeat_customers,
       ROUND(100.0*SUM(CASE WHEN EXISTS (
         SELECT 1 FROM paid_order p WHERE p.customer_id=f.customer_id
           AND p.ordered_at>f.first_ordered_at
           AND (julianday(p.ordered_at)-julianday(f.first_ordered_at))*1.0<=w.days
       ) THEN 1 ELSE 0 END)/COUNT(*),2) AS repeat_rate_pct
FROM windows w CROSS JOIN first_order f CROSS JOIN bounds b
WHERE (julianday(b.final_ordered_at)-julianday(f.first_ordered_at))>=w.days
GROUP BY w.days ORDER BY w.days;

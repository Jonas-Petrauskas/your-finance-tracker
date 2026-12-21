-- Clamp stored billing days to the last day of each item's month.
UPDATE "RecurringItem" AS item
SET "billingDay" = LEAST(
  item."billingDay",
  EXTRACT(
    DAY FROM (
      DATE_TRUNC('month', MAKE_DATE(month.year, month.month, 1))
      + INTERVAL '1 month - 1 day'
    )
  )::integer
)
FROM "Month" AS month
WHERE item."monthId" = month.id
  AND item."billingDay" IS NOT NULL
  AND item."billingDay" > EXTRACT(
    DAY FROM (
      DATE_TRUNC('month', MAKE_DATE(month.year, month.month, 1))
      + INTERVAL '1 month - 1 day'
    )
  )::integer;

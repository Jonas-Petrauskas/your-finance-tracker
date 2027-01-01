-- Two caps in one month that land on the same category become one, added up.
UPDATE "CategoryBudget" AS kept
SET "amountCents" = kept."amountCents" + merged."amountCents",
    "updatedAt" = CURRENT_TIMESTAMP
FROM "CategoryBudget" AS merged
WHERE merged."monthId" = kept."monthId"
  AND (
    (kept."category" = 'FOOD' AND merged."category" = 'DRINKS')
    OR (kept."category" = 'BILL' AND merged."category" = 'BANK')
  );

DELETE FROM "CategoryBudget" AS merged
USING "CategoryBudget" AS kept
WHERE merged."monthId" = kept."monthId"
  AND (
    (kept."category" = 'FOOD' AND merged."category" = 'DRINKS')
    OR (kept."category" = 'BILL' AND merged."category" = 'BANK')
  );

-- A new type, because Postgres cannot use an added value in the same transaction.
CREATE TYPE "Category_new" AS ENUM (
    'FOOD',
    'SHOPPING',
    'TRANSPORT',
    'HOME',
    'BILL',
    'ENTERTAINMENT',
    'CAR',
    'TRAVEL',
    'FAMILY',
    'HEALTH',
    'EDUCATION',
    'GROCERIES',
    'GIFTS',
    'SPORT',
    'BEAUTY',
    'WORK',
    'SUBSCRIPTION',
    'DONATIONS',
    'SALARY',
    'BUSINESS',
    'EXTRA_INCOME',
    'LOAN',
    'PARENTAL_LEAVE',
    'INSURANCE',
    'RECONCILIATION',
    'OTHER'
);

ALTER TABLE "RecurringItem" ALTER COLUMN "category" TYPE "Category_new" USING (
    CASE "category"::text
        WHEN 'DRINKS' THEN 'FOOD'
        WHEN 'RENT' THEN 'HOME'
        WHEN 'BANK' THEN 'BILL'
        WHEN 'INCOME' THEN 'EXTRA_INCOME'
        WHEN 'GOVERNMENT' THEN 'EXTRA_INCOME'
        ELSE "category"::text
    END
)::"Category_new";

ALTER TABLE "Transaction" ALTER COLUMN "category" TYPE "Category_new" USING (
    CASE "category"::text
        WHEN 'DRINKS' THEN 'FOOD'
        WHEN 'RENT' THEN 'HOME'
        WHEN 'BANK' THEN 'BILL'
        WHEN 'INCOME' THEN 'EXTRA_INCOME'
        WHEN 'GOVERNMENT' THEN 'EXTRA_INCOME'
        ELSE "category"::text
    END
)::"Category_new";

ALTER TABLE "CategoryBudget" ALTER COLUMN "category" TYPE "Category_new" USING (
    CASE "category"::text
        WHEN 'DRINKS' THEN 'FOOD'
        WHEN 'RENT' THEN 'HOME'
        WHEN 'BANK' THEN 'BILL'
        WHEN 'INCOME' THEN 'EXTRA_INCOME'
        WHEN 'GOVERNMENT' THEN 'EXTRA_INCOME'
        ELSE "category"::text
    END
)::"Category_new";

DROP TYPE "Category";
ALTER TYPE "Category_new" RENAME TO "Category";

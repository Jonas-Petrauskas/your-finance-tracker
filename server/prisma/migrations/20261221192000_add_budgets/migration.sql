-- Month cap. Safe when a leftover discarded pass already added related tables.
ALTER TABLE "Month" ADD COLUMN IF NOT EXISTS "monthCapCents" INTEGER;

DO $$
BEGIN
  IF EXISTS (
    SELECT 1
    FROM information_schema.tables
    WHERE table_schema = 'public' AND table_name = 'MonthBudget'
  ) THEN
    UPDATE "Month" AS month
    SET "monthCapCents" = budget."capCents"
    FROM "MonthBudget" AS budget
    WHERE budget."monthId" = month.id
      AND month."monthCapCents" IS NULL;
  END IF;
END $$;

CREATE TABLE IF NOT EXISTS "CategoryBudget" (
    "id" TEXT NOT NULL,
    "monthId" TEXT NOT NULL,
    "category" "Category" NOT NULL,
    "amountCents" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "CategoryBudget_pkey" PRIMARY KEY ("id")
);

DO $$
BEGIN
  IF EXISTS (
    SELECT 1
    FROM information_schema.columns
    WHERE table_schema = 'public'
      AND table_name = 'CategoryBudget'
      AND column_name = 'capCents'
  ) AND NOT EXISTS (
    SELECT 1
    FROM information_schema.columns
    WHERE table_schema = 'public'
      AND table_name = 'CategoryBudget'
      AND column_name = 'amountCents'
  ) THEN
    ALTER TABLE "CategoryBudget" RENAME COLUMN "capCents" TO "amountCents";
  END IF;
END $$;

ALTER TABLE "CategoryBudget" ADD COLUMN IF NOT EXISTS "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP;
ALTER TABLE "CategoryBudget" ADD COLUMN IF NOT EXISTS "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP;

CREATE UNIQUE INDEX IF NOT EXISTS "CategoryBudget_monthId_category_key" ON "CategoryBudget"("monthId", "category");
CREATE INDEX IF NOT EXISTS "CategoryBudget_monthId_idx" ON "CategoryBudget"("monthId");

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1
    FROM pg_constraint
    WHERE conname = 'CategoryBudget_monthId_fkey'
  ) THEN
    ALTER TABLE "CategoryBudget"
      ADD CONSTRAINT "CategoryBudget_monthId_fkey"
      FOREIGN KEY ("monthId") REFERENCES "Month"("id")
      ON DELETE CASCADE ON UPDATE CASCADE;
  END IF;
END $$;

DROP TABLE IF EXISTS "MonthBudget";

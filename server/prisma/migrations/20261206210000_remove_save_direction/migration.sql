-- Convert any SAVE rows back to EXPENSE before dropping the enum value.
UPDATE "RecurringItem" SET "direction" = 'EXPENSE' WHERE "direction" = 'SAVE';

-- Recreate Direction enum without SAVE (Postgres cannot DROP a single enum value).
CREATE TYPE "Direction_new" AS ENUM ('INCOME', 'EXPENSE');

ALTER TABLE "RecurringItem"
  ALTER COLUMN "direction" TYPE "Direction_new"
  USING ("direction"::text::"Direction_new");

DROP TYPE "Direction";
ALTER TYPE "Direction_new" RENAME TO "Direction";

-- AlterEnum
ALTER TYPE "Category" ADD VALUE 'FOOD';
ALTER TYPE "Category" ADD VALUE 'DRINKS';
ALTER TYPE "Category" ADD VALUE 'TRANSPORT';
ALTER TYPE "Category" ADD VALUE 'SHOPPING';
ALTER TYPE "Category" ADD VALUE 'HEALTH';
ALTER TYPE "Category" ADD VALUE 'ENTERTAINMENT';

-- CreateEnum
CREATE TYPE "TransactionKind" AS ENUM ('INCOME', 'EXPENSE', 'TRANSFER');

-- CreateTable
CREATE TABLE "Transaction" (
    "id" TEXT NOT NULL,
    "monthId" TEXT NOT NULL,
    "kind" "TransactionKind" NOT NULL,
    "name" TEXT NOT NULL,
    "amountCents" INTEGER NOT NULL,
    "category" "Category" NOT NULL,
    "occurredOn" INTEGER NOT NULL,
    "notes" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Transaction_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "Transaction_monthId_idx" ON "Transaction"("monthId");

-- AddForeignKey
ALTER TABLE "Transaction" ADD CONSTRAINT "Transaction_monthId_fkey" FOREIGN KEY ("monthId") REFERENCES "Month"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- Copy one-off recurring rows into transactions.
INSERT INTO "Transaction" (
    "id",
    "monthId",
    "kind",
    "name",
    "amountCents",
    "category",
    "occurredOn",
    "notes",
    "createdAt",
    "updatedAt"
)
SELECT
    item."id",
    item."monthId",
    CASE
        WHEN item."direction" = 'INCOME' THEN 'INCOME'::"TransactionKind"
        ELSE 'EXPENSE'::"TransactionKind"
    END,
    item."name",
    item."amountCents",
    CASE
        WHEN item."category" IN ('SUBSCRIPTION', 'RENT', 'BILL', 'BANK') THEN 'OTHER'::"Category"
        ELSE item."category"
    END,
    LEAST(
        GREATEST(COALESCE(item."billingDay", 1), 1),
        EXTRACT(
            DAY FROM (
                DATE_TRUNC('month', MAKE_DATE(month.year, month.month, 1))
                + INTERVAL '1 month - 1 day'
            )
        )::integer
    ),
    item."notes",
    item."createdAt",
    item."updatedAt"
FROM "RecurringItem" AS item
INNER JOIN "Month" AS month ON month."id" = item."monthId"
WHERE item."oneOff" = true;

DELETE FROM "RecurringItem" WHERE "oneOff" = true;

-- Drop one-off from remaining scheduled rows.
ALTER TABLE "RecurringItem" DROP COLUMN "oneOff";

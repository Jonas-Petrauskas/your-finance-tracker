-- Labels. Safe when a leftover discarded pass already added related tables.
CREATE TABLE IF NOT EXISTS "Label" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Label_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX IF NOT EXISTS "Label_userId_name_key" ON "Label"("userId", "name");
CREATE INDEX IF NOT EXISTS "Label_userId_idx" ON "Label"("userId");

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint WHERE conname = 'Label_userId_fkey'
  ) THEN
    ALTER TABLE "Label"
      ADD CONSTRAINT "Label_userId_fkey"
      FOREIGN KEY ("userId") REFERENCES "User"("id")
      ON DELETE CASCADE ON UPDATE CASCADE;
  END IF;
END $$;

ALTER TABLE "Transaction" ADD COLUMN IF NOT EXISTS "labelId" TEXT;

DO $$
BEGIN
  IF EXISTS (
    SELECT 1
    FROM information_schema.tables
    WHERE table_schema = 'public' AND table_name = '_LabelToTransaction'
  ) THEN
    UPDATE "Transaction" AS transaction
    SET "labelId" = link."A"
    FROM "_LabelToTransaction" AS link
    WHERE link."B" = transaction.id
      AND transaction."labelId" IS NULL;
  END IF;
END $$;

CREATE INDEX IF NOT EXISTS "Transaction_labelId_idx" ON "Transaction"("labelId");

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint WHERE conname = 'Transaction_labelId_fkey'
  ) THEN
    ALTER TABLE "Transaction"
      ADD CONSTRAINT "Transaction_labelId_fkey"
      FOREIGN KEY ("labelId") REFERENCES "Label"("id")
      ON DELETE SET NULL ON UPDATE CASCADE;
  END IF;
END $$;

DROP TABLE IF EXISTS "_LabelToTransaction";

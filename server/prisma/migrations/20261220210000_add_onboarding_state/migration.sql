-- CreateEnum
CREATE TYPE "OnboardingStep" AS ENUM ('PAYDAY', 'CASH', 'BILLS', 'DONE');

-- CreateTable
CREATE TABLE "OnboardingState" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "currentStep" "OnboardingStep" NOT NULL DEFAULT 'PAYDAY',
    "paydayDay" INTEGER,
    "paydayAmountCents" INTEGER,
    "cashOnHandCents" INTEGER,
    "completedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "OnboardingState_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "OnboardingState_userId_key" ON "OnboardingState"("userId");

-- AddForeignKey
ALTER TABLE "OnboardingState" ADD CONSTRAINT "OnboardingState_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- Existing accounts with months skip the wizard.
INSERT INTO "OnboardingState" ("id", "userId", "currentStep", "completedAt", "createdAt", "updatedAt")
SELECT
  'onb_' || "User"."id",
  "User"."id",
  'DONE',
  CURRENT_TIMESTAMP,
  CURRENT_TIMESTAMP,
  CURRENT_TIMESTAMP
FROM "User"
WHERE EXISTS (
  SELECT 1 FROM "Month" WHERE "Month"."userId" = "User"."id"
);

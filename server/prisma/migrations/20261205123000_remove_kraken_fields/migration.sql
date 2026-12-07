-- Drop Kraken snapshot columns from Month (feature removed for now).
ALTER TABLE "Month" DROP COLUMN IF EXISTS "krakenBalanceCents";
ALTER TABLE "Month" DROP COLUMN IF EXISTS "krakenEarnCents";
ALTER TABLE "Month" DROP COLUMN IF EXISTS "krakenSpotCents";
ALTER TABLE "Month" DROP COLUMN IF EXISTS "krakenSnapshottedAt";

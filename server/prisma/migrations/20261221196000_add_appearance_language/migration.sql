-- Appearance and language. Safe when a leftover discarded pass already added the columns.
ALTER TABLE "Settings" ADD COLUMN IF NOT EXISTS "appearance" TEXT NOT NULL DEFAULT 'dark';
ALTER TABLE "Settings" ADD COLUMN IF NOT EXISTS "language" TEXT NOT NULL DEFAULT 'en';

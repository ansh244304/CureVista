-- Rename Hospital admin foreign key to adminId (one-to-one)
DO $$
BEGIN
  IF EXISTS (
    SELECT 1
    FROM information_schema.columns
    WHERE table_schema = 'public'
      AND table_name = 'Hospital'
      AND column_name = 'adminUserId'
  ) AND NOT EXISTS (
    SELECT 1
    FROM information_schema.columns
    WHERE table_schema = 'public'
      AND table_name = 'Hospital'
      AND column_name = 'adminId'
  ) THEN
    ALTER TABLE "Hospital" RENAME COLUMN "adminUserId" TO "adminId";
  END IF;
END $$;

-- Ensure nullable one-to-one key exists
ALTER TABLE "Hospital" ADD COLUMN IF NOT EXISTS "adminId" TEXT;

-- Recreate unique index with the required name
DROP INDEX IF EXISTS "Hospital_adminUserId_key";
CREATE UNIQUE INDEX IF NOT EXISTS "Hospital_adminId_key" ON "Hospital"("adminId");

-- Recreate foreign key with the required name
ALTER TABLE "Hospital" DROP CONSTRAINT IF EXISTS "Hospital_adminUserId_fkey";
ALTER TABLE "Hospital" DROP CONSTRAINT IF EXISTS "Hospital_adminId_fkey";
ALTER TABLE "Hospital"
  ADD CONSTRAINT "Hospital_adminId_fkey"
  FOREIGN KEY ("adminId") REFERENCES "user"("id")
  ON DELETE SET NULL ON UPDATE CASCADE;

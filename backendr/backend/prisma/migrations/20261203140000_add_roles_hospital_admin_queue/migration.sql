-- Add new role for hospital administrators
ALTER TYPE "Role" ADD VALUE IF NOT EXISTS 'HOSPITAL_ADMIN';

-- Link a hospital to its administrator account
ALTER TABLE "Hospital" ADD COLUMN IF NOT EXISTS "adminUserId" TEXT;

CREATE UNIQUE INDEX IF NOT EXISTS "Hospital_adminUserId_key"
  ON "Hospital"("adminUserId");

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint WHERE conname = 'Hospital_adminUserId_fkey'
  ) THEN
    ALTER TABLE "Hospital"
      ADD CONSTRAINT "Hospital_adminUserId_fkey"
      FOREIGN KEY ("adminUserId") REFERENCES "user"("id")
      ON DELETE SET NULL ON UPDATE CASCADE;
  END IF;
END $$;

-- Queue tracking for appointments
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'QueueStatus') THEN
    CREATE TYPE "QueueStatus" AS ENUM ('WAITING', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED');
  END IF;
END $$;

ALTER TABLE "Appointment" ADD COLUMN IF NOT EXISTS "queueNumber" INTEGER;
ALTER TABLE "Appointment" ADD COLUMN IF NOT EXISTS "queueStatus" "QueueStatus";

CREATE INDEX IF NOT EXISTS "Appointment_doctorId_date_idx"
  ON "Appointment"("doctorId", "date");

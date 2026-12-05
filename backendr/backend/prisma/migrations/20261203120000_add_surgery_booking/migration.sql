CREATE TYPE "SurgeryBookingStatus" AS ENUM ('PENDING', 'CONFIRMED', 'CANCELLED', 'COMPLETED', 'FAILED');

CREATE TABLE "SurgeryBooking" (
    "id" TEXT NOT NULL,
    "orderId" TEXT NOT NULL,
    "razorpayPaymentId" TEXT,
    "signature" TEXT,
    "amount" DOUBLE PRECISION NOT NULL,
    "status" "SurgeryBookingStatus" NOT NULL DEFAULT 'PENDING',
    "date" TIMESTAMP(3) NOT NULL,
    "notes" TEXT,
    "userId" TEXT NOT NULL,
    "surgeryId" TEXT NOT NULL,
    "hospitalId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    CONSTRAINT "SurgeryBooking_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "SurgeryBooking_orderId_key" ON "SurgeryBooking"("orderId");
CREATE UNIQUE INDEX "SurgeryBooking_razorpayPaymentId_key" ON "SurgeryBooking"("razorpayPaymentId");
CREATE INDEX "SurgeryBooking_userId_idx" ON "SurgeryBooking"("userId");
CREATE INDEX "SurgeryBooking_surgeryId_idx" ON "SurgeryBooking"("surgeryId");
CREATE INDEX "SurgeryBooking_hospitalId_idx" ON "SurgeryBooking"("hospitalId");

ALTER TABLE "SurgeryBooking" ADD CONSTRAINT "SurgeryBooking_userId_fkey" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "SurgeryBooking" ADD CONSTRAINT "SurgeryBooking_surgeryId_fkey" FOREIGN KEY ("surgeryId") REFERENCES "Surgery"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "SurgeryBooking" ADD CONSTRAINT "SurgeryBooking_hospitalId_fkey" FOREIGN KEY ("hospitalId") REFERENCES "Hospital"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

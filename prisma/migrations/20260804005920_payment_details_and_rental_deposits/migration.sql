-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_GearListing" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "lenderId" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "category" TEXT NOT NULL,
    "dailyRateCents" INTEGER NOT NULL,
    "pickupCampsiteId" TEXT,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "GearListing_lenderId_fkey" FOREIGN KEY ("lenderId") REFERENCES "User" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "GearListing_pickupCampsiteId_fkey" FOREIGN KEY ("pickupCampsiteId") REFERENCES "Campsite" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);
INSERT INTO "new_GearListing" ("category", "createdAt", "dailyRateCents", "description", "id", "isActive", "lenderId", "title") SELECT "category", "createdAt", "dailyRateCents", "description", "id", "isActive", "lenderId", "title" FROM "GearListing";
DROP TABLE "GearListing";
ALTER TABLE "new_GearListing" RENAME TO "GearListing";
CREATE TABLE "new_Payment" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "bookingId" TEXT,
    "orderId" TEXT,
    "rentalId" TEXT,
    "amountCents" INTEGER NOT NULL,
    "shippingCents" INTEGER NOT NULL DEFAULT 0,
    "buyerName" TEXT,
    "buyerAddress" TEXT,
    "cardBrand" TEXT,
    "cardLast4" TEXT,
    "status" TEXT NOT NULL DEFAULT 'UNPAID',
    "provider" TEXT NOT NULL,
    "stripeSessionId" TEXT,
    "simulatedNote" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "Payment_bookingId_fkey" FOREIGN KEY ("bookingId") REFERENCES "Booking" ("id") ON DELETE SET NULL ON UPDATE CASCADE,
    CONSTRAINT "Payment_orderId_fkey" FOREIGN KEY ("orderId") REFERENCES "Order" ("id") ON DELETE SET NULL ON UPDATE CASCADE,
    CONSTRAINT "Payment_rentalId_fkey" FOREIGN KEY ("rentalId") REFERENCES "RentalBooking" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);
INSERT INTO "new_Payment" ("amountCents", "bookingId", "createdAt", "id", "orderId", "provider", "simulatedNote", "status", "stripeSessionId", "updatedAt") SELECT "amountCents", "bookingId", "createdAt", "id", "orderId", "provider", "simulatedNote", "status", "stripeSessionId", "updatedAt" FROM "Payment";
DROP TABLE "Payment";
ALTER TABLE "new_Payment" RENAME TO "Payment";
CREATE UNIQUE INDEX "Payment_bookingId_key" ON "Payment"("bookingId");
CREATE UNIQUE INDEX "Payment_orderId_key" ON "Payment"("orderId");
CREATE UNIQUE INDEX "Payment_rentalId_key" ON "Payment"("rentalId");
CREATE TABLE "new_RentalBooking" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "listingId" TEXT NOT NULL,
    "renterId" TEXT NOT NULL,
    "startDate" DATETIME NOT NULL,
    "endDate" DATETIME NOT NULL,
    "totalPriceCents" INTEGER NOT NULL,
    "depositCents" INTEGER NOT NULL DEFAULT 0,
    "status" TEXT NOT NULL DEFAULT 'REQUESTED',
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "RentalBooking_listingId_fkey" FOREIGN KEY ("listingId") REFERENCES "GearListing" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "RentalBooking_renterId_fkey" FOREIGN KEY ("renterId") REFERENCES "User" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);
INSERT INTO "new_RentalBooking" ("createdAt", "endDate", "id", "listingId", "renterId", "startDate", "status", "totalPriceCents") SELECT "createdAt", "endDate", "id", "listingId", "renterId", "startDate", "status", "totalPriceCents" FROM "RentalBooking";
DROP TABLE "RentalBooking";
ALTER TABLE "new_RentalBooking" RENAME TO "RentalBooking";
CREATE INDEX "RentalBooking_listingId_startDate_endDate_idx" ON "RentalBooking"("listingId", "startDate", "endDate");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;

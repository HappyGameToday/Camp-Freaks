-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Campsite" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "hostId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "state" TEXT NOT NULL,
    "town" TEXT NOT NULL,
    "latitude" REAL NOT NULL,
    "longitude" REAL NOT NULL,
    "pricePerNightCents" INTEGER NOT NULL,
    "maxGuests" INTEGER NOT NULL,
    "amenities" TEXT NOT NULL,
    "activities" TEXT NOT NULL DEFAULT '',
    "coverImageUrl" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "Campsite_hostId_fkey" FOREIGN KEY ("hostId") REFERENCES "User" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);
INSERT INTO "new_Campsite" ("amenities", "coverImageUrl", "createdAt", "description", "hostId", "id", "latitude", "longitude", "maxGuests", "name", "pricePerNightCents", "state", "town", "updatedAt") SELECT "amenities", "coverImageUrl", "createdAt", "description", "hostId", "id", "latitude", "longitude", "maxGuests", "name", "pricePerNightCents", "state", "town", "updatedAt" FROM "Campsite";
DROP TABLE "Campsite";
ALTER TABLE "new_Campsite" RENAME TO "Campsite";
CREATE INDEX "Campsite_state_idx" ON "Campsite"("state");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;

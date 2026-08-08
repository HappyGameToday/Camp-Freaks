-- AlterTable
ALTER TABLE "User" ADD COLUMN "skillLevel" TEXT;

-- CreateTable
CREATE TABLE "CampExperience" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "userId" TEXT NOT NULL,
    "campsiteId" TEXT,
    "title" TEXT NOT NULL,
    "story" TEXT NOT NULL,
    "experienceDate" DATETIME NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "CampExperience_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "CampExperience_campsiteId_fkey" FOREIGN KEY ("campsiteId") REFERENCES "Campsite" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "CampExperienceImage" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "experienceId" TEXT NOT NULL,
    "url" TEXT NOT NULL,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    CONSTRAINT "CampExperienceImage_experienceId_fkey" FOREIGN KEY ("experienceId") REFERENCES "CampExperience" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "LevelUpRequest" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "userId" TEXT NOT NULL,
    "proposedLevel" TEXT NOT NULL,
    "quizAttemptId" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'PENDING',
    "adminNote" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "reviewedAt" DATETIME,
    CONSTRAINT "LevelUpRequest_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "LevelUpRequest_quizAttemptId_fkey" FOREIGN KEY ("quizAttemptId") REFERENCES "QuizAttempt" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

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
    "difficulty" TEXT NOT NULL DEFAULT 'LV1',
    "coverImageUrl" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "Campsite_hostId_fkey" FOREIGN KEY ("hostId") REFERENCES "User" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);
INSERT INTO "new_Campsite" ("activities", "amenities", "coverImageUrl", "createdAt", "description", "hostId", "id", "latitude", "longitude", "maxGuests", "name", "pricePerNightCents", "state", "town", "updatedAt") SELECT "activities", "amenities", "coverImageUrl", "createdAt", "description", "hostId", "id", "latitude", "longitude", "maxGuests", "name", "pricePerNightCents", "state", "town", "updatedAt" FROM "Campsite";
DROP TABLE "Campsite";
ALTER TABLE "new_Campsite" RENAME TO "Campsite";
CREATE INDEX "Campsite_state_idx" ON "Campsite"("state");
CREATE TABLE "new_QuizAttempt" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "userId" TEXT NOT NULL,
    "stage" TEXT NOT NULL DEFAULT 'GUIDE',
    "score" INTEGER NOT NULL,
    "totalQuestions" INTEGER NOT NULL,
    "resultLevel" TEXT,
    "answersJson" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "QuizAttempt_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);
INSERT INTO "new_QuizAttempt" ("answersJson", "createdAt", "id", "score", "totalQuestions", "userId") SELECT "answersJson", "createdAt", "id", "score", "totalQuestions", "userId" FROM "QuizAttempt";
DROP TABLE "QuizAttempt";
ALTER TABLE "new_QuizAttempt" RENAME TO "QuizAttempt";
CREATE TABLE "new_QuizQuestion" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "guideEntryId" TEXT,
    "stage" TEXT NOT NULL DEFAULT 'GUIDE',
    "prompt" TEXT NOT NULL,
    "explanation" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "QuizQuestion_guideEntryId_fkey" FOREIGN KEY ("guideEntryId") REFERENCES "SurvivalGuideEntry" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);
INSERT INTO "new_QuizQuestion" ("createdAt", "explanation", "guideEntryId", "id", "prompt") SELECT "createdAt", "explanation", "guideEntryId", "id", "prompt" FROM "QuizQuestion";
DROP TABLE "QuizQuestion";
ALTER TABLE "new_QuizQuestion" RENAME TO "QuizQuestion";
CREATE INDEX "QuizQuestion_stage_idx" ON "QuizQuestion"("stage");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;

-- CreateIndex
CREATE INDEX "CampExperience_userId_idx" ON "CampExperience"("userId");

-- CreateIndex
CREATE INDEX "CampExperience_createdAt_idx" ON "CampExperience"("createdAt");

-- CreateIndex
CREATE UNIQUE INDEX "LevelUpRequest_quizAttemptId_key" ON "LevelUpRequest"("quizAttemptId");

-- CreateIndex
CREATE INDEX "LevelUpRequest_status_idx" ON "LevelUpRequest"("status");

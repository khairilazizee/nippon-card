-- CreateTable
CREATE TABLE "nipponCard" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "jlpt" TEXT NOT NULL,
    "type" TEXT,
    "kana" TEXT NOT NULL,
    "romaji" TEXT NOT NULL,
    "translation" TEXT NOT NULL,
    "picture" TEXT,
    "politeKana" TEXT,
    "politeRomaji" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- CreateIndex
CREATE INDEX "nipponCard_jlpt_idx" ON "nipponCard"("jlpt");

-- CreateIndex
CREATE INDEX "nipponCard_kana_idx" ON "nipponCard"("kana");

-- CreateIndex
CREATE INDEX "nipponCard_romaji_idx" ON "nipponCard"("romaji");

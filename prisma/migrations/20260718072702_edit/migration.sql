/*
  Warnings:

  - You are about to drop the column `amenitites` on the `properties` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "properties" DROP COLUMN "amenitites",
ADD COLUMN     "amenities" TEXT,
ALTER COLUMN "status" SET DEFAULT 'AVAILABLE';

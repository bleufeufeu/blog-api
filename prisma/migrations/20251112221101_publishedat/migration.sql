/*
  Warnings:

  - You are about to drop the column `uploadtime` on the `Article` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Article" DROP COLUMN "uploadtime",
ADD COLUMN     "publishedat" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP;

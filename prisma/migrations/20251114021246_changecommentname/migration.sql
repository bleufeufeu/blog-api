/*
  Warnings:

  - You are about to drop the column `name` on the `Comment` table. All the data in the column will be lost.
  - Added the required column `content` to the `Comment` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Article" ALTER COLUMN "content" DROP NOT NULL;

-- AlterTable
ALTER TABLE "Comment" DROP COLUMN "name",
ADD COLUMN     "content" TEXT NOT NULL;

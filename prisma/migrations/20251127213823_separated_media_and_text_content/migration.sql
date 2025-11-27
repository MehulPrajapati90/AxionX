/*
  Warnings:

  - The values [TEXT] on the enum `ContentType` will be removed. If these variants are still used in the database, this will fail.
  - You are about to drop the column `content` on the `CommunityPost` table. All the data in the column will be lost.

*/
-- AlterEnum
BEGIN;
CREATE TYPE "ContentType_new" AS ENUM ('VIDEO', 'AUDIO', 'DOCUMENT');
ALTER TABLE "public"."CommunityPost" ALTER COLUMN "type" DROP DEFAULT;
ALTER TABLE "CommunityPost" ALTER COLUMN "type" TYPE "ContentType_new" USING ("type"::text::"ContentType_new");
ALTER TYPE "ContentType" RENAME TO "ContentType_old";
ALTER TYPE "ContentType_new" RENAME TO "ContentType";
DROP TYPE "public"."ContentType_old";
COMMIT;

-- AlterTable
ALTER TABLE "CommunityPost" DROP COLUMN "content",
ADD COLUMN     "mediaContent" TEXT,
ADD COLUMN     "textContent" TEXT,
ALTER COLUMN "type" DROP NOT NULL,
ALTER COLUMN "type" DROP DEFAULT;

/*
  Warnings:

  - You are about to drop the column `createdAt` on the `product_images` table. All the data in the column will be lost.
  - You are about to drop the column `imageName` on the `product_images` table. All the data in the column will be lost.
  - Added the required column `image_name` to the `product_images` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `product_images` DROP COLUMN `createdAt`,
    DROP COLUMN `imageName`,
    ADD COLUMN `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    ADD COLUMN `image_name` TEXT NOT NULL;

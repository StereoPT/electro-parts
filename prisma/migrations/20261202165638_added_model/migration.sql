/*
  Warnings:

  - A unique constraint covering the columns `[name,manufacturer,model]` on the table `Component` will be added. If there are existing duplicate values, this will fail.

*/
-- DropIndex
DROP INDEX "Component_name_manufacturer_key";

-- AlterTable
ALTER TABLE "Component" ADD COLUMN     "model" TEXT NOT NULL DEFAULT '';

-- CreateIndex
CREATE UNIQUE INDEX "Component_name_manufacturer_model_key" ON "Component"("name", "manufacturer", "model");

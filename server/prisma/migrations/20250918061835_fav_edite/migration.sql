/*
  Warnings:

  - Made the column `userId` on table `favoritetodo` required. This step will fail if there are existing NULL values in that column.
  - Made the column `todoId` on table `favoritetodo` required. This step will fail if there are existing NULL values in that column.

*/
-- DropForeignKey
ALTER TABLE `favoritetodo` DROP FOREIGN KEY `favoriteTodo_todoId_fkey`;

-- DropForeignKey
ALTER TABLE `favoritetodo` DROP FOREIGN KEY `favoriteTodo_userId_fkey`;

-- DropIndex
DROP INDEX `favoriteTodo_todoId_fkey` ON `favoritetodo`;

-- AlterTable
ALTER TABLE `favoritetodo` MODIFY `userId` INTEGER NOT NULL,
    MODIFY `todoId` INTEGER NOT NULL;

-- AddForeignKey
ALTER TABLE `favoriteTodo` ADD CONSTRAINT `favoriteTodo_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `User`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `favoriteTodo` ADD CONSTRAINT `favoriteTodo_todoId_fkey` FOREIGN KEY (`todoId`) REFERENCES `Todo`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

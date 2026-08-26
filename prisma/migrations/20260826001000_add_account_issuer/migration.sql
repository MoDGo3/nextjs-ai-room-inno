-- Add the issuer field required by the current better-auth account adapter.
ALTER TABLE `account` ADD COLUMN `issuer` TEXT NULL;

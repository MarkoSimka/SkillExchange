<?php

declare(strict_types=1);

namespace DoctrineMigrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

final class Version20260831152242 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'Add profile fields (slug, title, timezone, avatar_url, location, is_verified, created_at, updated_at) to users table';
    }

    public function up(Schema $schema): void
    {
        $this->addSql('ALTER TABLE users ADD slug VARCHAR(255) DEFAULT NULL, ADD title VARCHAR(255) DEFAULT NULL, ADD timezone VARCHAR(255) DEFAULT NULL, ADD avatar_url VARCHAR(255) DEFAULT NULL, ADD location VARCHAR(255) DEFAULT NULL, ADD is_verified TINYINT(1) DEFAULT NULL, ADD created_at DATETIME DEFAULT NULL, ADD updated_at DATETIME DEFAULT NULL');
        $this->addSql('CREATE UNIQUE INDEX UNIQ_1483A5E9989D9B62 ON users (slug)');
    }

    public function down(Schema $schema): void
    {
        $this->addSql('DROP INDEX UNIQ_1483A5E9989D9B62 ON users');
        $this->addSql('ALTER TABLE users DROP slug, DROP title, DROP timezone, DROP avatar_url, DROP location, DROP is_verified, DROP created_at, DROP updated_at');
    }
}

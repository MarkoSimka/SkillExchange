<?php

declare(strict_types=1);

namespace DoctrineMigrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

final class Version20260831153931 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'Create availability_slots table for weekly user availability';
    }

    public function up(Schema $schema): void
    {
        $this->addSql('CREATE TABLE availability_slots (id INT AUTO_INCREMENT NOT NULL, day_of_week SMALLINT NOT NULL, start_time TIME NOT NULL, end_time TIME NOT NULL, timezone VARCHAR(255) NOT NULL, enabled TINYINT NOT NULL, user_id INT NOT NULL, INDEX IDX_CA56094A76ED395 (user_id), PRIMARY KEY (id)) DEFAULT CHARACTER SET utf8mb4');
        $this->addSql('ALTER TABLE availability_slots ADD CONSTRAINT FK_CA56094A76ED395 FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE');
    }

    public function down(Schema $schema): void
    {
        $this->addSql('ALTER TABLE availability_slots DROP FOREIGN KEY FK_CA56094A76ED395');
        $this->addSql('DROP TABLE availability_slots');
    }
}

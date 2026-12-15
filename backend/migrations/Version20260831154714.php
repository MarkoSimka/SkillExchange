<?php

declare(strict_types=1);

namespace DoctrineMigrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

final class Version20260831154714 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'Create sessions table for mentoring session requests between learner and mentor';
    }

    public function up(Schema $schema): void
    {
        $this->addSql('CREATE TABLE sessions (id INT AUTO_INCREMENT NOT NULL, title VARCHAR(255) NOT NULL, notes LONGTEXT DEFAULT NULL, scheduled_at DATETIME NOT NULL, duration INT NOT NULL, meeting_url VARCHAR(255) DEFAULT NULL, status VARCHAR(20) NOT NULL, created_at DATETIME NOT NULL, updated_at DATETIME NOT NULL, learner_id INT NOT NULL, mentor_id INT NOT NULL, skill_id INT NOT NULL, INDEX IDX_9A609D136209CB66 (learner_id), INDEX IDX_9A609D13DB403044 (mentor_id), INDEX IDX_9A609D135585C142 (skill_id), PRIMARY KEY (id)) DEFAULT CHARACTER SET utf8mb4');
        $this->addSql('ALTER TABLE sessions ADD CONSTRAINT FK_9A609D136209CB66 FOREIGN KEY (learner_id) REFERENCES users (id) ON DELETE CASCADE');
        $this->addSql('ALTER TABLE sessions ADD CONSTRAINT FK_9A609D13DB403044 FOREIGN KEY (mentor_id) REFERENCES users (id) ON DELETE CASCADE');
        $this->addSql('ALTER TABLE sessions ADD CONSTRAINT FK_9A609D135585C142 FOREIGN KEY (skill_id) REFERENCES skills (id) ON DELETE CASCADE');
    }

    public function down(Schema $schema): void
    {
        $this->addSql('ALTER TABLE sessions DROP FOREIGN KEY FK_9A609D136209CB66');
        $this->addSql('ALTER TABLE sessions DROP FOREIGN KEY FK_9A609D13DB403044');
        $this->addSql('ALTER TABLE sessions DROP FOREIGN KEY FK_9A609D135585C142');
        $this->addSql('DROP TABLE sessions');
    }
}

<?php

declare(strict_types=1);

namespace DoctrineMigrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

final class Version20260831155528 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'Create reviews table for session reviews between participants';
    }

    public function up(Schema $schema): void
    {
        $this->addSql('CREATE TABLE reviews (id INT AUTO_INCREMENT NOT NULL, rating DOUBLE PRECISION NOT NULL, comment LONGTEXT DEFAULT NULL, created_at DATETIME NOT NULL, updated_at DATETIME NOT NULL, session_id INT NOT NULL, reviewer_id INT NOT NULL, reviewee_id INT NOT NULL, INDEX IDX_6970EB0F613FECDF (session_id), INDEX IDX_6970EB0F70574616 (reviewer_id), INDEX IDX_6970EB0FBD992930 (reviewee_id), UNIQUE INDEX uniq_session_reviewer (session_id, reviewer_id), PRIMARY KEY (id)) DEFAULT CHARACTER SET utf8mb4');
        $this->addSql('ALTER TABLE reviews ADD CONSTRAINT FK_6970EB0F613FECDF FOREIGN KEY (session_id) REFERENCES sessions (id) ON DELETE CASCADE');
        $this->addSql('ALTER TABLE reviews ADD CONSTRAINT FK_6970EB0F70574616 FOREIGN KEY (reviewer_id) REFERENCES users (id) ON DELETE CASCADE');
        $this->addSql('ALTER TABLE reviews ADD CONSTRAINT FK_6970EB0FBD992930 FOREIGN KEY (reviewee_id) REFERENCES users (id) ON DELETE CASCADE');
    }

    public function down(Schema $schema): void
    {
        $this->addSql('ALTER TABLE reviews DROP FOREIGN KEY FK_6970EB0F613FECDF');
        $this->addSql('ALTER TABLE reviews DROP FOREIGN KEY FK_6970EB0F70574616');
        $this->addSql('ALTER TABLE reviews DROP FOREIGN KEY FK_6970EB0FBD992930');
        $this->addSql('DROP TABLE reviews');
    }
}

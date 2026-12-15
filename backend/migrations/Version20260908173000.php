<?php

declare(strict_types=1);

namespace DoctrineMigrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

final class Version20260908173000 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'Create connections and file_metadata tables, and add tags to projects';
    }

    public function up(Schema $schema): void
    {
        $this->addSql('CREATE TABLE connections (id INT AUTO_INCREMENT NOT NULL, created_at DATETIME NOT NULL, follower_id INT NOT NULL, following_id INT NOT NULL, INDEX IDX_connections_follower (follower_id), INDEX IDX_connections_following (following_id), UNIQUE INDEX uniq_follower_following (follower_id, following_id), PRIMARY KEY (id)) DEFAULT CHARACTER SET utf8mb4');
        $this->addSql('CREATE TABLE file_metadata (id INT AUTO_INCREMENT NOT NULL, original_filename VARCHAR(255) NOT NULL, stored_key VARCHAR(255) NOT NULL, mime_type VARCHAR(100) NOT NULL, file_size INT NOT NULL, s3_key VARCHAR(255) DEFAULT NULL, created_at DATETIME NOT NULL, user_id INT NOT NULL, INDEX IDX_file_metadata_user (user_id), PRIMARY KEY (id)) DEFAULT CHARACTER SET utf8mb4');
        $this->addSql('ALTER TABLE connections ADD CONSTRAINT FK_connections_follower FOREIGN KEY (follower_id) REFERENCES users (id) ON DELETE CASCADE');
        $this->addSql('ALTER TABLE connections ADD CONSTRAINT FK_connections_following FOREIGN KEY (following_id) REFERENCES users (id) ON DELETE CASCADE');
        $this->addSql('ALTER TABLE file_metadata ADD CONSTRAINT FK_file_metadata_user FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE');
        $this->addSql('ALTER TABLE projects ADD tags JSON DEFAULT NULL');
    }

    public function down(Schema $schema): void
    {
        $this->addSql('ALTER TABLE connections DROP FOREIGN KEY FK_connections_follower');
        $this->addSql('ALTER TABLE connections DROP FOREIGN KEY FK_connections_following');
        $this->addSql('ALTER TABLE file_metadata DROP FOREIGN KEY FK_file_metadata_user');
        $this->addSql('DROP TABLE connections');
        $this->addSql('DROP TABLE file_metadata');
        $this->addSql('ALTER TABLE projects DROP tags');
    }
}

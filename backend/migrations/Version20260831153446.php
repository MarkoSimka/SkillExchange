<?php

declare(strict_types=1);

namespace DoctrineMigrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

final class Version20260831153446 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'Create user_skills table linking users to skills with an intent (teach/learn) and level';
    }

    public function up(Schema $schema): void
    {
        $this->addSql('CREATE TABLE user_skills (id INT AUTO_INCREMENT NOT NULL, intent VARCHAR(20) NOT NULL, level VARCHAR(20) NOT NULL, user_id INT NOT NULL, skill_id INT NOT NULL, INDEX IDX_B0630D4DA76ED395 (user_id), INDEX IDX_B0630D4D5585C142 (skill_id), UNIQUE INDEX uniq_user_skill_intent (user_id, skill_id, intent), PRIMARY KEY (id)) DEFAULT CHARACTER SET utf8mb4');
        $this->addSql('ALTER TABLE user_skills ADD CONSTRAINT FK_B0630D4DA76ED395 FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE');
        $this->addSql('ALTER TABLE user_skills ADD CONSTRAINT FK_B0630D4D5585C142 FOREIGN KEY (skill_id) REFERENCES skills (id) ON DELETE CASCADE');
    }

    public function down(Schema $schema): void
    {
        $this->addSql('ALTER TABLE user_skills DROP FOREIGN KEY FK_B0630D4DA76ED395');
        $this->addSql('ALTER TABLE user_skills DROP FOREIGN KEY FK_B0630D4D5585C142');
        $this->addSql('DROP TABLE user_skills');
    }
}

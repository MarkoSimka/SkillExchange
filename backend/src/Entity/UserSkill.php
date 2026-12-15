<?php

namespace App\Entity;

use App\Entity\Enum\UserSkillIntent;
use App\Entity\Enum\UserSkillLevel;
use App\Repository\Doctrine\DoctrineUserSkillRepository;
use Doctrine\ORM\Mapping as ORM;

#[ORM\Entity(repositoryClass: DoctrineUserSkillRepository::class)]
#[ORM\Table(name: 'user_skills')]
#[ORM\UniqueConstraint(name: 'uniq_user_skill_intent', columns: ['user_id', 'skill_id', 'intent'])]
class UserSkill
{
    #[ORM\Id]
    #[ORM\GeneratedValue]
    #[ORM\Column]
    private ?int $id = null;

    #[ORM\ManyToOne(targetEntity: User::class, inversedBy: 'userSkills')]
    #[ORM\JoinColumn(name: 'user_id', referencedColumnName: 'id', nullable: false, onDelete: 'CASCADE')]
    private ?User $user = null;

    #[ORM\ManyToOne(targetEntity: Skill::class, inversedBy: 'userSkills')]
    #[ORM\JoinColumn(name: 'skill_id', referencedColumnName: 'id', nullable: false, onDelete: 'CASCADE')]
    private ?Skill $skill = null;

    #[ORM\Column(type: 'string', length: 20, enumType: UserSkillIntent::class)]
    private ?UserSkillIntent $intent = null;

    #[ORM\Column(type: 'string', length: 20, enumType: UserSkillLevel::class)]
    private ?UserSkillLevel $level = null;

    public function getId(): ?int
    {
        return $this->id;
    }

    public function getUser(): ?User
    {
        return $this->user;
    }

    public function setUser(?User $user): static
    {
        $this->user = $user;

        return $this;
    }

    public function getSkill(): ?Skill
    {
        return $this->skill;
    }

    public function setSkill(?Skill $skill): static
    {
        $this->skill = $skill;

        return $this;
    }

    public function getIntent(): ?UserSkillIntent
    {
        return $this->intent;
    }

    public function setIntent(UserSkillIntent $intent): static
    {
        $this->intent = $intent;

        return $this;
    }

    public function getLevel(): ?UserSkillLevel
    {
        return $this->level;
    }

    public function setLevel(UserSkillLevel $level): static
    {
        $this->level = $level;

        return $this;
    }
}

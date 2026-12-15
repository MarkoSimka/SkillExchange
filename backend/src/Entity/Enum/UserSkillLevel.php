<?php

namespace App\Entity\Enum;

enum UserSkillLevel: string
{
    case Beginner = 'beginner';
    case Advanced = 'advanced';
    case Expert = 'expert';
}

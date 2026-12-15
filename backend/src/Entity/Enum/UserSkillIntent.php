<?php

namespace App\Entity\Enum;

enum UserSkillIntent: string
{
    case Teach = 'teach';
    case Learn = 'learn';
}

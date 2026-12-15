export type SkillLevel = 'Beginner' | 'Advanced' | 'Expert';
export type SkillIntent = 'teach' | 'learn';

export interface Skill {
  id: number;
  name: string;
  category?: string;
  description?: string;
}

export interface UserSkill {
  id: number;
  skillId: number;
  name?: string;
  category?: string;
  level: SkillLevel;
  intent: SkillIntent;
}

export interface CreateUserSkillRequest {
  userId: number;
  skillId: number;
  intent: SkillIntent;
  level: SkillLevel;
}

export interface UpdateUserSkillRequest {
  level?: SkillLevel;
  intent?: SkillIntent;
}

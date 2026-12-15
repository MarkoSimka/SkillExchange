import type { UserSkill } from './skill';

export interface UserSummary {
  id: number;
  username: string;
  avatarUrl?: string;
  title?: string;
}

export interface UserProfile {
  id: number;
  username: string;
  email: string;
  slug?: string;
  bio?: string;
  title?: string;
  location?: string;
  timezone?: string;
  avatarUrl?: string;
  isVerified?: boolean;
  teachingSkills?: UserSkill[];
  learningSkills?: UserSkill[];
  createdAt?: string;
  updatedAt?: string;
}

export interface UpdateProfileRequest {
  username?: string;
  bio?: string;
  title?: string;
  location?: string;
  timezone?: string;
  avatarUrl?: string;
}

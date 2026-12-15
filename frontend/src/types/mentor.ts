export interface MentorSkill {
  skillId: number;
  skillName: string;
  level: string;
}

export interface Mentor {
  id: number;
  username: string;
  slug?: string;
  title?: string;
  bio?: string;
  location?: string;
  avatarUrl?: string;
  isVerified?: boolean;
  teachSkills: MentorSkill[];
  rating?: number;
  sessionCount?: number;
  isFollowing?: boolean;
}

export interface MentorFilterParams {
  q?: string;
  skills?: string;
  level?: 'beginner' | 'advanced' | 'expert';
  availability?: boolean;
  sort?: 'rating' | 'sessions' | 'newest';
  page?: number;
  limit?: number;
}

import type { Mentor } from './mentor';
import type { Session } from './session';
import type { UserProfile } from './user';

export interface DashboardStats {
  monthlySessionCount: number;
  totalCompletedSessions: number;
  upcomingCount: number;
  pendingCount: number;
  averageRating: number;
  reviewCount: number;
}

export interface DashboardData {
  user: UserProfile;
  stats: DashboardStats;
  upcomingSessions: Session[];
  pendingSessions: Session[];
  completedSessions: Session[];
  recommendedMentors: Mentor[];
}

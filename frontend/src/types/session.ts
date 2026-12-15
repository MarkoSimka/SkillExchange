import type { UserSummary } from "./user";

export type SessionStatus =
  | "pending"
  | "accepted"
  | "declined"
  | "rescheduled"
  | "cancelled"
  | "completed";

export interface Session {
  id: number;
  title: string;
  notes?: string;
  scheduledAt: string;
  duration: number;
  meetingUrl?: string;
  meetingRoom?: string;
  status: SessionStatus;
  createdAt?: string;
  updatedAt?: string;
  learner?: UserSummary;
  mentor?: UserSummary;
  skill?: {
    id: number;
    name: string;
  };
}

export interface CreateSessionRequest {
  learnerId?: number;
  mentorId: number;
  skillId: number;
  title: string;
  notes?: string;
  scheduledAt: string;
  duration: number;
}

export interface SessionFilterParams {
  learnerId?: number;
  mentorId?: number;
  status?: SessionStatus;
}

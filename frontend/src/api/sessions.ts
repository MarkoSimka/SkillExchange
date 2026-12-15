import { apiClient } from "./client";
import type {
  Session,
  CreateSessionRequest,
  SessionFilterParams,
} from "../types/session";

export interface JoinSessionResult {
  session: Session;
  joinUrl: string;
  meetingRoom?: string;
}

export const sessionsApi = {
  async getSessions(params?: SessionFilterParams): Promise<Session[]> {
    return apiClient.get<Session[]>("/sessions", {
      learnerId: params?.learnerId,
      mentorId: params?.mentorId,
      status: params?.status,
    });
  },

  async getSession(id: number): Promise<Session> {
    return apiClient.get<Session>(`/sessions/${id}`);
  },

  async createSession(data: CreateSessionRequest): Promise<Session> {
    return apiClient.post<Session>("/sessions", data);
  },

  async acceptSession(id: number): Promise<Session> {
    return apiClient.patch<Session>(`/sessions/${id}/accept`, {});
  },

  async declineSession(id: number): Promise<Session> {
    return apiClient.patch<Session>(`/sessions/${id}/decline`, {});
  },

  async rescheduleSession(
    id: number,
    scheduledAt: string,
    duration?: number,
  ): Promise<Session> {
    return apiClient.patch<Session>(`/sessions/${id}/reschedule`, {
      scheduledAt,
      duration,
    });
  },

  async cancelSession(id: number): Promise<Session> {
    return apiClient.patch<Session>(`/sessions/${id}/cancel`, {});
  },

  async completeSession(id: number): Promise<Session> {
    return apiClient.patch<Session>(`/sessions/${id}/complete`, {});
  },

  async joinSession(id: number): Promise<JoinSessionResult> {
    return apiClient.post<JoinSessionResult>(`/sessions/${id}/join`, {});
  },
};

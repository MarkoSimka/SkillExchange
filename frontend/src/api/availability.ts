import { apiClient } from './client';
import type { AvailabilitySlot, CreateAvailabilitySlotRequest } from '../types/availability';

export const availabilityApi = {
  async getUserAvailability(userId: number): Promise<AvailabilitySlot[]> {
    return apiClient.get<AvailabilitySlot[]>(`/users/${userId}/availability`);
  },

  async createSlot(data: CreateAvailabilitySlotRequest): Promise<AvailabilitySlot> {
    return apiClient.post<AvailabilitySlot>('/availability-slots', data);
  },

  async updateSlot(id: number, data: Partial<CreateAvailabilitySlotRequest>): Promise<AvailabilitySlot> {
    return apiClient.patch<AvailabilitySlot>(`/availability-slots/${id}`, data);
  },

  async deleteSlot(id: number): Promise<void> {
    return apiClient.delete(`/availability-slots/${id}`);
  },
};

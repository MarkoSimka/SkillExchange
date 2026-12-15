export interface AvailabilitySlot {
  id: number;
  dayOfWeek: number; // 0-6
  startTime: string; // HH:mm
  endTime: string;   // HH:mm
  timezone: string;
  enabled: boolean;
}

export interface CreateAvailabilitySlotRequest {
  dayOfWeek: number;
  startTime: string;
  endTime: string;
  timezone: string;
  enabled?: boolean;
}

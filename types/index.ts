/**
 * TypeScript types for API and Telegram webhook structures
 */

import type { TelegramUpdate, TelegramMessage } from "../api/_lib/telegram.js";

export { TelegramUpdate, TelegramMessage };

export interface ReservationRequest {
  name: string;
  phone: string;
  date: string;
  time: string;
  guests: string | number;
  comment?: string;
}

export interface ApiResponse {
  success: boolean;
  error?: string;
}

export interface Assignment {
  id: number;
  day: string;
  date: number;
  subject: string;
  topics: string;
  isLive?: boolean;
  isAttempted?: boolean;
  isAdminEnabled?: boolean;
}
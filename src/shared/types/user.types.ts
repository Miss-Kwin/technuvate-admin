import { USER_STATUS } from "../constants/user.enums";

export type UserStatus = (typeof USER_STATUS)[keyof typeof USER_STATUS];

export interface User {
  id: string;
  email: string;
  passwordHash: string;
  passwordChangedAt: Date | null;
  failedAttempts: number;
  lockedUntil: Date | null;
  lastFailedAttempt: Date | null;
  emailVerifiedAt: Date | null;
  displayName: string;
  firstName: string;
  lastName: string;
  avatarUrl: string | null;
  status: UserStatus;
  role: string;
}

export interface AuthUser {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  displayName: string;
  role: string;
}

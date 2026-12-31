export const API_ENDPOINTS = {
  AUTH: {
    register: "/auth/register",
    verifyEmail: (token: string | null) =>
      `/auth/verify-email?token=${token}`,
    login: "/auth/login",
    refresh: "/auth/refresh",
    forgotPassword: "/auth/forgot-password",
    resetPassword: "/auth/reset-password",
  },
} as const;

import { apiClient } from "@/infra/api-client";
import { API_ENDPOINTS } from "@/shared/constants/api-endpoints";
import type { LoginDto, LoginSuccessResponse } from "../types/auth.types";

export const authService = {
  login: async (data: LoginDto) => {
    const res = await apiClient.post<LoginSuccessResponse>(
      API_ENDPOINTS.AUTH.login,
      data,
    );
    return res.data;
  },
};

import z from "zod";
import { loginSchema } from "../schemas/login.schema";

export type LoginDto = z.infer<typeof loginSchema>;

export interface AuthUser {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  displayName: string;
  role: string;
}

export interface LoginSuccessResponse {
  success: true;
  statusCode: number;
  message: string;
  data: {
    user: AuthUser;
    accessToken: string;
  };
}

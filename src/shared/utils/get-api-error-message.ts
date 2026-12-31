import axios from "axios";
import type { ApiErrorResponse } from "@/shared/types/api.types";

export function getApiErrorMessage(
  error: unknown,
  fallback = "Something went wrong. Please try again.",
): string {
  if (axios.isAxiosError<ApiErrorResponse>(error)) {
    const message = error.response?.data?.message;

    if (typeof message === "string" && message.trim()) {
      return message;
    }

    if (Array.isArray(message)) {
      const joinedMessage = message.filter(Boolean).join(" ");
      if (joinedMessage) return joinedMessage;
    }

    return error.message || fallback;
  }

  return error instanceof Error && error.message ? error.message : fallback;
}

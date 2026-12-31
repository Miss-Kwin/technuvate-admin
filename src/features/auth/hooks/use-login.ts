"use client";

import { useMutation } from "@tanstack/react-query";
import { authService } from "../services/auth.service";
import { toast } from "@/shared/components/ui/toast";
import { getApiErrorMessage } from "@/shared/utils/get-api-error-message";

export function useLoginMutation() {
  return useMutation({
    mutationFn: authService.login,
    scope: {
      id: "login",
    },
    onError: (error) => {
      toast.add({
        type: "error",
        title: "Login failed",
        description: getApiErrorMessage(error),
      });
    },
  });
}

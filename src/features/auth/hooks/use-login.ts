"use client";

import { useMutation } from "@tanstack/react-query";
import { authService } from "../services/auth.service";
import { toast } from "@/shared/components/toast";
import { getApiErrorMessage } from "@/shared/utils/get-api-error-message";
import { MultiplicationSignCircleIcon } from "@hugeicons/core-free-icons";

export function useLoginMutation() {
  return useMutation({
    mutationFn: authService.login,
    scope: {
      id: "login",
    },
    onError: (error) => {
      toast.add({
        icon: MultiplicationSignCircleIcon,
        color: "red",
        title: "Login failed",
        description: getApiErrorMessage(error),
      });
    },
  });
}

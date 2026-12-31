"use client";

import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/shared/components/ui/field";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema } from "../schemas/login.schema";
import { toast } from "@/shared/components/toast";
import { useAuthStore } from "@/shared/stores/auth.store";
import { Input } from "@/shared/components/ui/input";
import { CardContent, CardFooter } from "@/shared/components/ui/card";
import { Button, buttonVariants } from "@/shared/components/ui/button";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  CheckmarkCircle02Icon,
  LockPasswordIcon,
  User02Icon,
  ViewIcon,
  ViewOffSlashIcon,
} from "@hugeicons/core-free-icons";
import { useState } from "react";
import { cn } from "cn";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useLoginMutation } from "../hooks/use-login";
import { LoginDto } from "../types/auth.types";

export function LoginForm() {
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const router = useRouter();
  const { mutate: login, isPending } = useLoginMutation();
  const setAuth = useAuthStore((state) => state.setAuth);
  const form = useForm<LoginDto>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
    reValidateMode: "onChange",
  });

  const onSubmit = (data: LoginDto) => {
    login(data, {
      onSuccess: (response) => {
        setAuth(response.data.user, response.data.accessToken);
        form.reset();
        toast.add({
          icon: CheckmarkCircle02Icon,
          color: "green",
          title: "Welcome back",
          description: response.message,
        });
        router.push("/");
      },
    });
  };
  return (
    <>
      <CardContent className="mt-5 md:mt-0">
        <form id="login-form" onSubmit={form.handleSubmit(onSubmit)}>
          <FieldGroup>
            <Controller
              name="email"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="login-email">
                    Email <span className="text-destructive">*</span>
                  </FieldLabel>
                  <div
                    className={`flex h-11 items-center gap-3 rounded-full border bg-input/20 px-4 transition-colors focus-within:border-ring focus-within:ring-2 focus-within:ring-ring/30 ${
                      fieldState.invalid ? "border-destructive" : "border-input"
                    }`}
                  >
                    <HugeiconsIcon
                      icon={User02Icon}
                      className={cn(
                        "size-4 shrink-0 text-muted-foreground",
                        fieldState.invalid && "text-destructive",
                      )}
                    />
                    <Input
                      {...field}
                      id="login-email"
                      placeholder="your-email@example.com"
                      autoComplete="off"
                      className="h-full rounded-none border-none bg-transparent px-0 shadow-none focus-visible:border-none focus-visible:ring-0"
                    />
                  </div>
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
            <Controller
              name="password"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <div className="flex items-center justify-between">
                    <FieldLabel htmlFor="login-password">
                      Password <span className="text-destructive">*</span>
                    </FieldLabel>
                    <Link
                      href={"/auth/forgot-password"}
                      className={cn(
                        buttonVariants({ variant: "link", size: "sm" }),
                      )}
                    >
                      Forgot Password?
                    </Link>
                  </div>
                  <div
                    className={`flex h-11 items-center gap-3 rounded-full border bg-input/20 px-4 transition-colors focus-within:border-ring focus-within:ring-2 focus-within:ring-ring/30 ${
                      fieldState.invalid ? "border-destructive" : "border-input"
                    }`}
                  >
                    <HugeiconsIcon
                      icon={LockPasswordIcon}
                      className={cn(
                        "size-4 shrink-0 text-muted-foreground",
                        fieldState.invalid && "text-destructive",
                      )}
                    />
                    <Input
                      {...field}
                      id="login-password"
                      type={showPassword ? "text" : "password"}
                      placeholder="**** *** ****"
                      autoComplete="current-password"
                      className="h-full rounded-none border-none bg-transparent px-0 shadow-none focus-visible:border-none focus-visible:ring-0"
                    />

                    <Button
                      type="button"
                      size={"icon"}
                      className={
                        "bg-transparent hover:bg-transparent focus:bg-transparent focus:outline-0 focus:border-0"
                      }
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      <HugeiconsIcon
                        icon={showPassword ? ViewIcon : ViewOffSlashIcon}
                        className={cn("size-4 shrink-0 text-muted-foreground")}
                      />
                    </Button>
                  </div>
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
          </FieldGroup>
        </form>
      </CardContent>
      <CardFooter>
        <Field orientation="horizontal">
          <Button
            type="submit"
            form="login-form"
            disabled={isPending}
            className={"w-full rounded-full py-5"}
          >
            {isPending ? "Signing in..." : "Continue"}
          </Button>
        </Field>
      </CardFooter>
    </>
  );
}

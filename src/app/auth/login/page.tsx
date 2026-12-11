"use client";

import { LoginForm } from "@/features/login";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/shared/components/ui/card";

export default function Login() {
  return (
    <div className="h-screen flex items-center justify-center">
      <Card className="w-md rounded-2xl border-0 bg-transparent shadow-none ring-0 md:ring-1">
        <CardHeader>
          <CardTitle className="font-heading text-xl">
            Let’s get you signed in
          </CardTitle>
          <CardDescription>
            Sign in to your TechNuVate admin account to manage your platform,
            applications, and operations.
          </CardDescription>
        </CardHeader>

        <LoginForm />
      </Card>
    </div>
  );
}

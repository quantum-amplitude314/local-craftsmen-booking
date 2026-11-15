"use client";

import { userRoleSchema } from "@local-craftsmen/contracts";
import { useSearchParams } from "next/navigation";
import { AuthForm } from "@/components/auth-form";

export function RegisterForm() {
  const searchParams = useSearchParams();
  const { data: requestedRole = userRoleSchema.enum.customer } = userRoleSchema.safeParse(
    searchParams.get("role"),
  );

  return <AuthForm mode="register" initialRole={requestedRole} />;
}

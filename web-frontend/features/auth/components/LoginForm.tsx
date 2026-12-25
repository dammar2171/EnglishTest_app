"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { getErrorMessage } from "@/services/api";
import { login } from "@/services/auth.service";
import { loginSchema, type LoginValues } from "../auth.schema";
import { FormField } from "./FormField";

export function LoginForm() {
  const router = useRouter();
  const [serverError, setServerError] = useState("");
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginValues>({ resolver: zodResolver(loginSchema) });

  const onSubmit = async (values: LoginValues) => {
    setServerError("");
    try {
      await login(values);
      router.replace("/dashboard");
    } catch (error) {
      setServerError(getErrorMessage(error));
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
      <h1 className="text-headline-md">Log in</h1>

      <FormField label="Email" type="email" autoComplete="email" error={errors.email?.message} {...register("email")} />
      <FormField label="Password" type="password" autoComplete="current-password" error={errors.password?.message} {...register("password")} />

      {serverError && <p role="alert" className="text-body-sm text-destructive">{serverError}</p>}

      <Button type="submit" className="w-full" disabled={isSubmitting}>
        {isSubmitting ? "Logging in..." : "Log in"}
      </Button>

      <p className="text-center text-body-sm text-muted-foreground">
        New here? <Link href="/register" className="text-primary underline">Create an account</Link>
      </p>
    </form>
  );
}
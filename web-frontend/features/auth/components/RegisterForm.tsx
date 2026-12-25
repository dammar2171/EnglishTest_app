"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { getErrorMessage } from "@/services/api";
import { register as createAccount } from "@/services/auth.service";
import { registerSchema, type RegisterValues } from "../auth.schema";
import { FormField } from "./FormField";

export function RegisterForm() {
  const router = useRouter();
  const [serverError, setServerError] = useState("");
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterValues>({ resolver: zodResolver(registerSchema) });

  const onSubmit = async (values: RegisterValues) => {
    setServerError("");
    try {
      await createAccount(values);
      router.replace("/dashboard");
    } catch (error) {
      setServerError(getErrorMessage(error));
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
      <h1 className="text-headline-md">Create your account</h1>

      <FormField label="Name" autoComplete="name" error={errors.name?.message} {...register("name")} />
      <FormField label="Email" type="email" autoComplete="email" error={errors.email?.message} {...register("email")} />
      <FormField label="Password" type="password" autoComplete="new-password" error={errors.password?.message} {...register("password")} />

      {serverError && <p role="alert" className="text-body-sm text-destructive">{serverError}</p>}

      <Button type="submit" className="w-full" disabled={isSubmitting}>
        {isSubmitting ? "Creating..." : "Register"}
      </Button>

      <p className="text-center text-body-sm text-muted-foreground">
        Have an account? <Link href="/login" className="text-primary underline">Log in</Link>
      </p>
    </form>
  );
}
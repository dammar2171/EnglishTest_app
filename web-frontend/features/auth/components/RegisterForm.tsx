"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Eye, EyeOff } from "lucide-react";
import { ROUTES } from "@/constants/route";
import { getErrorMessage } from "@/services/api";
import { register as createAccount } from "@/services/auth.service";
import { registerSchema, type RegisterValues } from "../auth.schema";
import { AuthShell } from "./AuthShell";

export function RegisterForm() {
  const router = useRouter();
  const [serverError, setServerError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterValues>({ resolver: zodResolver(registerSchema) });

  const onSubmit = async (values: RegisterValues) => {
    setServerError("");
    try {
      await createAccount(values);
      router.replace(ROUTES.DASHBOARD);
    } catch (error) {
      setServerError(getErrorMessage(error));
    }
  };

  return (
    <AuthShell>
      <div className="rounded-xl border border-border bg-card p-6 shadow-sm sm:p-7">
        <div className="mb-6">
          <h2 className="text-xl font-semibold tracking-tight text-foreground">
            Create your account
          </h2>
          <p className="mt-1 text-xs text-muted-foreground">
            Start your PTE Academic preparation today.
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
          <div>
            <label htmlFor="name" className="mb-1.5 block text-xs font-medium text-foreground">
              Name
            </label>
            <input
              id="name"
              type="text"
              placeholder="Your full name"
              autoComplete="name"
              {...register("name")}
              className="h-10 w-full rounded-lg border border-border bg-card px-3 text-sm outline-none transition placeholder:text-muted-foreground/60 focus:border-primary focus:ring-2 focus:ring-primary/10"
            />
            {errors.name && <p className="mt-1 text-xs text-destructive">{errors.name.message}</p>}
          </div>

          <div>
            <label htmlFor="email" className="mb-1.5 block text-xs font-medium text-foreground">
              Email
            </label>
            <input
              id="email"
              type="email"
              placeholder="you@example.com"
              autoComplete="email"
              {...register("email")}
              className="h-10 w-full rounded-lg border border-border bg-card px-3 text-sm outline-none transition placeholder:text-muted-foreground/60 focus:border-primary focus:ring-2 focus:ring-primary/10"
            />
            {errors.email && <p className="mt-1 text-xs text-destructive">{errors.email.message}</p>}
          </div>

          <div>
            <label htmlFor="password" className="mb-1.5 block text-xs font-medium text-foreground">
              Password
            </label>
            <div className="relative">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="Create a password"
                autoComplete="new-password"
                {...register("password")}
                className="h-10 w-full rounded-lg border border-border bg-card px-3 pr-10 text-sm outline-none transition placeholder:text-muted-foreground/60 focus:border-primary focus:ring-2 focus:ring-primary/10"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              >
                {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </div>
            <p className="mt-1.5 text-[11px] text-muted-foreground">At least 8 characters</p>
            {errors.password && <p className="mt-1 text-xs text-destructive">{errors.password.message}</p>}
          </div>

          {serverError && <p role="alert" className="text-xs text-destructive">{serverError}</p>}

          <button
            type="submit"
            disabled={isSubmitting}
            className="flex h-10 w-full items-center justify-center rounded-lg bg-primary text-sm font-semibold text-primary-foreground transition hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? "Creating account..." : "Register"}
          </button>
        </form>

        <p className="mt-5 text-center text-xs text-muted-foreground">
          Have an account?{" "}
          <Link href={ROUTES.LOGIN} className="font-semibold text-primary hover:underline">
            Log in
          </Link>
        </p>
      </div>
    </AuthShell>
  );
}

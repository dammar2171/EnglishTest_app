"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Panel } from "@/components/shared/Panel";
import { Button } from "@/components/ui/button";
import { getErrorMessage } from "@/services/api";
import { getProfile, updateProfile } from "@/services/user.service";
import { useAuthStore } from "@/store/auth.store";

const profileSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(60, "Name is too long"),
  email: z.email("Enter a valid email").trim().toLowerCase(),
});

type ProfileValues = z.infer<typeof profileSchema>;

const formatDate = (value?: string) => {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  return date.toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" });
};

const initials = (name: string) =>
  name.split(" ").filter(Boolean).slice(0, 2).map((part) => part[0]?.toUpperCase()).join("") || "U";

export function ProfileForm() {
  const storedUser = useAuthStore((state) => state.user);
  const [serverError, setServerError] = useState("");
  const [success, setSuccess] = useState("");
  const [createdAt, setCreatedAt] = useState<string | undefined>();
  const [loading, setLoading] = useState(true);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting, isDirty },
  } = useForm<ProfileValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: { name: storedUser?.name ?? "", email: storedUser?.email ?? "" },
  });

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const profile = await getProfile();
        if (!active) return;
        reset({ name: profile.name, email: profile.email });
        setCreatedAt(profile.createdAt);
      } catch (error) {
        if (active) setServerError(getErrorMessage(error));
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, [reset]);

  const onSubmit = async (values: ProfileValues) => {
    setServerError("");
    setSuccess("");
    try {
      const updated = await updateProfile(values);
      reset({ name: updated.name, email: updated.email });
      setCreatedAt(updated.createdAt);
      setSuccess("Profile updated.");
    } catch (error) {
      setServerError(getErrorMessage(error));
    }
  };

  if (loading) return <p role="status">Loading profile...</p>;

  const name = storedUser?.name ?? "";
  const email = storedUser?.email ?? "";

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-headline-md">Profile</h2>
        <p className="text-muted-foreground">Manage your account details.</p>
      </div>

      <Panel className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <span className="inline-flex size-14 shrink-0 items-center justify-center rounded-full bg-primary-container text-title-lg text-primary-container-foreground">
            {initials(name)}
          </span>
          <div className="min-w-0">
            <p className="truncate text-title-md text-foreground">{name}</p>
            <p className="truncate text-body-sm text-muted-foreground">{email}</p>
          </div>
        </div>
        <dl className="grid grid-cols-2 gap-x-8 gap-y-1 text-body-sm sm:text-right">
          <dt className="text-muted-foreground">Role</dt>
          <dd className="font-medium text-foreground capitalize">{storedUser?.role ?? "student"}</dd>
          <dt className="text-muted-foreground">Member since</dt>
          <dd className="font-medium text-foreground">{formatDate(createdAt)}</dd>
        </dl>
      </Panel>

      <Panel>
        <div className="mb-6">
          <h3 className="text-title-lg text-foreground">Personal information</h3>
          <p className="mt-1 text-body-sm text-muted-foreground">Update your name and email address.</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="max-w-lg space-y-4" noValidate>
          <div>
            <label htmlFor="name" className="mb-1.5 block text-label-lg font-medium text-foreground">
              Name
            </label>
            <input
              id="name"
              type="text"
              autoComplete="name"
              {...register("name")}
              className="h-10 w-full rounded-lg border border-input bg-card px-3 text-body-sm text-foreground outline-none transition placeholder:text-muted-foreground/60 focus:border-primary focus:ring-2 focus:ring-primary/10"
            />
            {errors.name && <p className="mt-1 text-body-sm text-destructive">{errors.name.message}</p>}
          </div>

          <div>
            <label htmlFor="email" className="mb-1.5 block text-label-lg font-medium text-foreground">
              Email
            </label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              {...register("email")}
              className="h-10 w-full rounded-lg border border-input bg-card px-3 text-body-sm text-foreground outline-none transition placeholder:text-muted-foreground/60 focus:border-primary focus:ring-2 focus:ring-primary/10"
            />
            {errors.email && <p className="mt-1 text-body-sm text-destructive">{errors.email.message}</p>}
          </div>

          {serverError && <p role="alert" className="text-body-sm text-destructive">{serverError}</p>}
          {success && <p role="status" className="text-body-sm text-success">{success}</p>}

          <Button type="submit" disabled={isSubmitting || !isDirty}>
            {isSubmitting ? "Saving..." : "Save changes"}
          </Button>
        </form>
      </Panel>
    </div>
  );
}

"use client";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { signIn } from "next-auth/react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema, type LoginInput } from "@/lib/validation/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const DEMO_ACCOUNTS = [
  { role: "Admin", email: "admin@campfreaks.demo" },
  { role: "Camper", email: "camper@campfreaks.demo" },
  { role: "Host", email: "host@campfreaks.demo" },
  { role: "Lender", email: "lender@campfreaks.demo" },
];

export default function LoginPage() {
  return (
    <Suspense fallback={null}>
      <LoginForm />
    </Suspense>
  );
}

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl") ?? "/account";
  const [serverError, setServerError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  const onSubmit = async (values: LoginInput) => {
    setSubmitting(true);
    setServerError(null);
    const result = await signIn("credentials", {
      ...values,
      redirect: false,
    });
    setSubmitting(false);
    if (result?.error) {
      setServerError("Invalid email or password.");
      return;
    }
    router.push(callbackUrl);
    router.refresh();
  };

  return (
    <div className="mx-auto flex min-h-[calc(100vh-8rem)] max-w-md flex-col justify-center px-4 py-12">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">Welcome back</CardTitle>
          <CardDescription>
            Log in to book campsites, rent gear, and track your trips.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <form
            method="post"
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-4"
          >
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" {...register("email")} />
              {errors.email && (
                <p className="text-sm text-destructive">{errors.email.message}</p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input id="password" type="password" {...register("password")} />
              {errors.password && (
                <p className="text-sm text-destructive">{errors.password.message}</p>
              )}
            </div>
            {serverError && (
              <p className="text-sm text-destructive">{serverError}</p>
            )}
            <Button type="submit" className="w-full" disabled={submitting}>
              {submitting ? "Logging in..." : "Log in"}
            </Button>
          </form>
          <p className="text-center text-sm text-muted-foreground">
            No account?{" "}
            <Link href="/register" className="text-primary underline">
              Register
            </Link>
          </p>
        </CardContent>
      </Card>

      <div className="mt-6 rounded-lg border bg-muted/50 p-4 text-sm">
        <p className="mb-2 font-medium">Demo accounts (grading/testing)</p>
        <p className="mb-2 text-muted-foreground">
          Shared password for all: <code className="rounded bg-muted px-1">password123</code>
        </p>
        <ul className="space-y-1">
          {DEMO_ACCOUNTS.map((acct) => (
            <li key={acct.email}>
              <button
                type="button"
                className="text-left text-primary underline underline-offset-2"
                onClick={() => {
                  setValue("email", acct.email);
                  setValue("password", "password123");
                }}
              >
                {acct.role}: {acct.email}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

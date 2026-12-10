import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FormField } from "@/components/ui/form-field";
import { Card } from "@/components/ui/card";
import { login } from "../actions";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{
    error?: string;
    message?: string;
  }>;
}) {
  const { error, message } = await searchParams;

  return (
    <Card className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold">
          Welcome back
        </h1>

        <p className="mt-2 text-sm text-ink-muted">
          Log in to manage your salary allocations.
        </p>
      </header>

      {message === "check-email" && (
        <p
          role="status"
          className="rounded-control bg-blue-50
            p-3 text-sm text-brand-action"
        >
          Check your email for your account
          confirmation link.
        </p>
      )}

      {error && (
        <p
          role="alert"
          className="rounded-control bg-red-50
            p-3 text-sm text-red-800"
        >
          {error === "confirmation-failed"
            ? "Your confirmation link is invalid or expired."
            : "Unable to log in. Check your details and email confirmation."}
        </p>
      )}

      <form action={login} className="space-y-5">
        <FormField
          id="login-email"
          label="Email address"
          required
        >
          <Input
            id="login-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="name@example.com"
            required
          />
        </FormField>

        <FormField
          id="login-password"
          label="Password"
          required
        >
          <Input
            id="login-password"
            name="password"
            type="password"
            autoComplete="current-password"
            placeholder="Enter your password"
            required
          />
        </FormField>

        <Button type="submit" className="w-full">
          Log in
        </Button>
      </form>

      <p className="text-center text-sm text-ink-muted">
        New to PaySplit?{" "}
        <Link
          href="/register"
          className="font-medium text-brand-action"
        >
          Create an account
        </Link>
      </p>
    </Card>
  );
}
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FormField } from "@/components/ui/form-field";
import { Card } from "@/components/ui/card";
import { register } from "../actions";

export default async function RegisterPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;

  return (
    <Card className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold">
          Create your account
        </h1>

        <p className="mt-2 text-sm text-ink-muted">
          Start taking control of your salary.
        </p>
      </header>

      {error && (
        <p
          role="alert"
          className="rounded-control bg-red-50
            p-3 text-sm text-red-800"
        >
          {error === "invalid-input"
            ? "Please check your information and password."
            : "Registration could not be completed. Please try again."}
        </p>
      )}

      <form action={register} className="space-y-5">
        <FormField
          id="full-name"
          label="Full name"
          required
        >
          <Input
            id="full-name"
            name="fullName"
            autoComplete="name"
            placeholder="Enter your full name"
            minLength={2}
            maxLength={100}
            required
          />
        </FormField>

        <FormField
          id="register-email"
          label="Email address"
          required
        >
          <Input
            id="register-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="name@example.com"
            required
          />
        </FormField>

        <FormField
          id="register-password"
          label="Password"
          description="Use at least eight characters."
          required
        >
          <Input
            id="register-password"
            name="password"
            type="password"
            autoComplete="new-password"
            aria-describedby="register-password-description"
            minLength={8}
            maxLength={72}
            placeholder="Create a password"
            required
          />
        </FormField>

        <Button type="submit" className="w-full">
          Create account
        </Button>
      </form>

      <p className="text-center text-sm text-ink-muted">
        Already have an account?{" "}
        <Link
          href="/login"
          className="font-medium text-brand-action"
        >
          Log in
        </Link>
      </p>
    </Card>
  );
}
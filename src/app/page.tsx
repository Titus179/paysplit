import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FormField } from "@/components/ui/form-field";
import { Card } from "@/components/ui/card";

export default function Home() {
  return (
    <main className="min-h-screen bg-page p-6 text-ink sm:p-10">
      <div className="mx-auto max-w-2xl space-y-6">
        <header>
          <p className="text-sm font-medium text-brand-action">
            PaySplit
          </p>

          <h1 className="mt-2 text-3xl font-bold">
            Design System
          </h1>

          <p className="mt-2 text-ink-muted">
            Reusable components for the PaySplit application.
          </p>
        </header>

        <Card className="space-y-5">
          <h2 className="text-xl font-semibold">
            Buttons
          </h2>

          <div className="flex flex-wrap gap-3">
            <Button>Primary Button</Button>

            <Button variant="secondary">
              Secondary Button
            </Button>

            <Button disabled>Disabled Button</Button>
          </div>
        </Card>

        <Card className="space-y-6">
          <h2 className="text-xl font-semibold">
            Form Components
          </h2>

          <FormField
            id="full-name"
            label="Full name"
            required
          >
            <Input
              id="full-name"
              name="full-name"
              placeholder="Enter your full name"
              required
            />
          </FormField>

          <FormField
            id="email"
            label="Email address"
            description="Use an email address you can access."
            required
          >
            <Input
              id="email"
              name="email"
              type="email"
              placeholder="name@example.com"
              aria-describedby="email-description"
              required
            />
          </FormField>

          <FormField
            id="password"
            label="Password"
            description="Use at least eight characters."
            required
          >
            <Input
              id="password"
              name="password"
              type="password"
              placeholder="Enter your password"
              aria-describedby="password-description"
              minLength={8}
              required
            />
          </FormField>

          <FormField
            id="invalid-email"
            label="Invalid input example"
            error="Please enter a valid email address."
          >
            <Input
              id="invalid-email"
              type="email"
              defaultValue="example@"
              aria-invalid={true}
              aria-describedby="invalid-email-error"
            />
          </FormField>

          <FormField
            id="disabled-input"
            label="Disabled input"
          >
            <Input
              id="disabled-input"
              defaultValue="Unavailable"
              disabled
            />
          </FormField>

          <Button className="w-full">
            Continue
          </Button>
        </Card>
      </div>
    </main>
  );
}
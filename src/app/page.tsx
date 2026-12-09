
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-page p-6 text-ink">
      <section className="w-full max-w-xl rounded-card border border-outline bg-surface p-8">
        <p className="mb-2 text-sm font-medium text-brand-action">
          PaySplit
        </p>

        <h1 className="text-3xl font-bold">
          Design System
        </h1>

        <p className="mt-3 text-ink-muted">
          Reusable components for a consistent financial
          management experience.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <Button>Primary Button</Button>

          <Button variant="secondary">
            Secondary Button
          </Button>

          <Button disabled>
            Disabled Button
          </Button>
        </div>
      </section>
    </main>
  );
}

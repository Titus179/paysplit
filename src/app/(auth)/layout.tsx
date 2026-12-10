import type { ReactNode } from "react";
import Link from "next/link";

export default function AuthLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <main className="flex min-h-screen items-center
      justify-center bg-page p-6 text-ink">
      <div className="w-full max-w-md">
        <Link
          href="/"
          className="mb-8 block text-center
            text-3xl font-bold text-brand-action"
        >
          PaySplit
        </Link>

        {children}

        <p className="mt-6 text-center text-xs text-ink-muted">
          Your salary. Your rules. Your financial future.
        </p>
      </div>
    </main>
  );
}
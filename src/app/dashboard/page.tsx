import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { logout } from "@/app/(auth)/actions";

export default async function DashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const supabase = await createClient();

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    redirect("/login");
  }

  const { data: profile, error: profileError } =
    await supabase
      .from("profiles")
      .select("full_name, created_at")
      .eq("id", user.id)
      .single();

  const { error } = await searchParams;

  return (
    <main className="min-h-screen bg-page
      p-6 text-ink sm:p-10">
      <div className="mx-auto max-w-4xl space-y-6">
        <header className="flex flex-wrap
          items-center justify-between gap-4">
          <h1 className="text-2xl font-bold
            text-brand-action">
            PaySplit
          </h1>

          <form action={logout}>
            <Button
              type="submit"
              variant="secondary"
            >
              Log out
            </Button>
          </form>
        </header>

        {error === "logout-failed" && (
          <p role="alert" className="text-red-800">
            Unable to log out. Please try again.
          </p>
        )}

        <Card className="space-y-4">
          <h2 className="text-2xl font-bold">
            Welcome, {profile?.full_name || "there"}
          </h2>

          <p className="text-ink-muted">
            You are securely signed in to PaySplit.
          </p>

          <div className="border-t border-outline pt-4">
            <p className="text-sm text-ink-muted">
              Account email
            </p>

            <p className="mt-1 font-medium break-all">
              {user.email}
            </p>
          </div>

          {profileError && (
            <p role="alert" className="text-sm text-red-800">
              Unable to retrieve your PaySplit profile.
            </p>
          )}
        </Card>

        <Card>
          <h2 className="text-lg font-semibold">
            Salary management
          </h2>

          <p className="mt-2 text-sm text-ink-muted">
            Salary configurations and allocation rules
            will be available in an upcoming milestone.
          </p>
        </Card>
      </div>
    </main>
  );
}
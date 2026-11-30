import { redirect } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

export const instant = false;

export default async function ProtectedPage() {
  const supabase = await createClient();

  // Check whether the user is logged in
  const { data, error } = await supabase.auth.getClaims();

  if (error || !data?.claims) {
    redirect("/auth/login");
  }

  const userId = data.claims.sub;

  if (typeof userId !== "string") {
    redirect("/auth/login");
  }

  // Get the user's profile
  const { data: profile } = await supabase
    .from("profiles")
    .select(
      "full_name, seller_type, business_name, university, campus, location"
    )
    .eq("id", userId)
    .maybeSingle();

  // Count the user's listed products
  const { count } = await supabase
    .from("products")
    .select("*", { count: "exact", head: true })
    .eq("seller_id", userId);

  const accountType =
    profile?.seller_type === "student"
      ? "Student"
      : profile?.seller_type === "trader"
        ? "Independent Trader"
        : profile?.seller_type === "business"
          ? "Business"
          : "Account";

  return (
    <main className="min-h-screen w-full bg-slate-50 px-5 py-10 md:px-10">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-blue-700">
              CampusTrade Ghana
            </p>

            <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
              Welcome, {profile?.full_name || "CampusTrader"}
            </h1>

            <p className="mt-2 text-slate-600">
              Manage your marketplace activities from one place.
            </p>
          </div>

          <Link
            href="/marketplace"
            className="inline-flex items-center justify-center rounded-lg bg-blue-700 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-800"
          >
            Explore Marketplace
          </Link>
        </div>

        <section className="grid gap-5 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-sm font-medium text-slate-500">
              Your listings
            </p>

            <p className="mt-3 text-4xl font-bold text-slate-900">
              {count ?? 0}
            </p>

            <p className="mt-2 text-sm text-slate-500">
              Products you have added to CampusTrade.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-sm font-medium text-slate-500">
              Account category
            </p>

            <p className="mt-3 text-2xl font-bold text-slate-900">
              {accountType}
            </p>

            <p className="mt-2 text-sm text-slate-500">
              Your CampusTrade account type.
            </p>
          </div>
        </section>

        <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
          <div className="mb-6">
            <h2 className="text-xl font-bold text-slate-900">
              Your profile
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Your account information registered with CampusTrade.
            </p>
          </div>

          {profile ? (
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <p className="text-sm text-slate-500">Full name</p>
                <p className="mt-1 font-semibold text-slate-900">
                  {profile.full_name || "Not provided"}
                </p>
              </div>

              <div>
                <p className="text-sm text-slate-500">Account category</p>
                <p className="mt-1 font-semibold text-slate-900">
                  {accountType}
                </p>
              </div>

              {profile.business_name && (
                <div>
                  <p className="text-sm text-slate-500">Business name</p>
                  <p className="mt-1 font-semibold text-slate-900">
                    {profile.business_name}
                  </p>
                </div>
              )}

              <div>
                <p className="text-sm text-slate-500">University</p>
                <p className="mt-1 font-semibold text-slate-900">
                  {profile.university || "Not provided"}
                </p>
              </div>

              <div>
                <p className="text-sm text-slate-500">Campus</p>
                <p className="mt-1 font-semibold text-slate-900">
                  {profile.campus || "Not provided"}
                </p>
              </div>

              <div>
                <p className="text-sm text-slate-500">Location</p>
                <p className="mt-1 font-semibold text-slate-900">
                  {profile.location || "Not provided"}
                </p>
              </div>
            </div>
          ) : (
            <p className="text-sm text-amber-700">
              Your profile information could not be found. Please contact
              support if this continues.
            </p>
          )}
        </section>

        <section className="mt-8 rounded-2xl bg-blue-900 p-7 text-white md:p-10">
          <p className="text-sm font-semibold uppercase tracking-wider text-blue-200">
            Your marketplace journey
          </p>

          <h2 className="mt-3 text-2xl font-bold">
            Your campus. Your marketplace. Your community.
          </h2>

          <p className="mt-3 max-w-2xl text-sm leading-6 text-blue-100">
            Connect with students, independent traders and businesses
            around universities across Ghana. Discover products and grow
            your business with CampusTrade.
          </p>

          <Link
            href="/marketplace"
            className="mt-6 inline-flex rounded-lg bg-white px-5 py-3 text-sm font-semibold text-blue-900 transition hover:bg-blue-50"
          >
            Visit Marketplace
          </Link>
        </section>
      </div>
    </main>
  );
}
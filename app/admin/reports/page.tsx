
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import ReportStatusControl from "./report-status";
export const instant = false;

export default async function AdminReportsPage() {
  const supabase = await createClient();

  // Verify that the user is logged in
  const { data: { user }, error: authError } =
    await supabase.auth.getUser();

  if (authError || !user) {
    redirect("/auth/login");
  }

  // Verify administrator membership
  const { data: admin, error: adminError } = await supabase
    .from("admin_users")
    .select("user_id")
    .eq("user_id", user.id)
    .maybeSingle();

  if (adminError || !admin) {
    redirect("/protected");
  }

  // Retrieve all submitted reports
  const { data: reports, error: reportsError } = await supabase
    .from("reports")
    .select("id, reporter_id, target_type, target_id, reason, details, status, created_at")
    .order("created_at", { ascending: false });

  const pendingCount =
    reports?.filter((report) => report.status === "pending").length ?? 0;

  const reviewingCount =
    reports?.filter((report) => report.status === "reviewing").length ?? 0;

  const resolvedCount =
    reports?.filter((report) => report.status === "resolved").length ?? 0;

  const dismissedCount =
    reports?.filter((report) => report.status === "dismissed").length ?? 0;

  return (
    <main className="min-h-screen bg-slate-50 px-5 py-10 md:px-10">
      <div className="mx-auto max-w-7xl">

        <header className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-blue-700">
              CampusTrade Ghana
            </p>
            <h1 className="mt-2 text-3xl font-bold text-slate-900">
              Administrator Dashboard
            </h1>
            <p className="mt-2 text-slate-600">
              Review reports and help maintain a safer marketplace.
            </p>
          </div>

          <a
            href="/protected"
            className="rounded-lg border border-slate-300 bg-white px-5 py-3 text-center text-sm font-semibold text-slate-700 hover:bg-slate-100"
          >
            Back to Dashboard
          </a>
        </header>

        <section className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: "Pending", value: pendingCount },
            { label: "Reviewing", value: reviewingCount },
            { label: "Resolved", value: resolvedCount },
            { label: "Dismissed", value: dismissedCount },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <p className="text-sm text-slate-500">{item.label} reports</p>
              <p className="mt-2 text-3xl font-bold text-slate-900">
                {item.value}
              </p>
            </div>
          ))}
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
          <div className="mb-6">
            <h2 className="text-xl font-bold text-slate-900">
              Marketplace reports
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              All reports submitted by CampusTrade users.
            </p>
          </div>

          {reportsError ? (
            <p className="rounded-lg bg-red-50 p-4 text-sm text-red-700">
              Reports could not be loaded. Please check your database permissions.
            </p>
          ) : reports && reports.length > 0 ? (
            <div className="space-y-5">
              {reports.map((report) => (
                <article
                  key={report.id}
                  className="rounded-xl border border-slate-200 p-5"
                >
                  <div className="flex flex-col justify-between gap-3 sm:flex-row">
                    <div>
                      <p className="font-bold text-slate-900">
                        {report.target_type === "product"
                          ? "Product report"
                          : "Seller report"}{" "}
                        #{report.id}
                      </p>
                      <p className="mt-1 text-sm text-slate-500">
                        Target ID: {report.target_id}
                      </p>
                    </div>

                    <ReportStatusControl
  reportId={report.id}
  currentStatus={report.status as "pending" | "reviewing" | "resolved" | "dismissed"}
/>
                  </div>

                  <div className="mt-4 grid gap-4 sm:grid-cols-2">
                    <div>
                      <p className="text-xs font-semibold uppercase text-slate-400">
                        Reason
                      </p>
                      <p className="mt-1 text-sm font-medium text-slate-800">
                        {report.reason}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs font-semibold uppercase text-slate-400">
                        Date submitted
                      </p>
                      <p className="mt-1 text-sm text-slate-800">
                        {new Date(report.created_at).toLocaleString("en-GB")}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4">
                    <p className="text-xs font-semibold uppercase text-slate-400">
                      Additional details
                    </p>
                    <p className="mt-1 text-sm leading-6 text-slate-700">
                      {report.details || "No additional details provided."}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <p className="rounded-lg bg-slate-50 p-6 text-center text-sm text-slate-500">
              No marketplace reports have been submitted yet.
            </p>
          )}
        </section>
      </div>
    </main>
  );
}

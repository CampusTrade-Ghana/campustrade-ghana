
"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

type ReportStatus = "pending" | "reviewing" | "resolved" | "dismissed";

type ReportStatusProps = {
  reportId: number;
  currentStatus: ReportStatus;
};

export default function ReportStatusControl({
  reportId,
  currentStatus,
}: ReportStatusProps) {
  const [status, setStatus] = useState<ReportStatus>(currentStatus);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  async function updateStatus(newStatus: ReportStatus) {
    setLoading(true);
    setMessage("");

    try {
      const supabase = createClient();

      const { data: { user }, error: authError } =
        await supabase.auth.getUser();

      if (authError || !user) {
        throw new Error("Please sign in again.");
      }

      // Confirm that the current user is an administrator
      const { data: admin, error: adminError } = await supabase
        .from("admin_users")
        .select("user_id")
        .eq("user_id", user.id)
        .maybeSingle();

      if (adminError || !admin) {
        throw new Error("You are not authorised to manage reports.");
      }

      const { error } = await supabase
        .from("reports")
        .update({ status: newStatus })
        .eq("id", reportId);

      if (error) throw error;

      setStatus(newStatus);
      setMessage("Status updated successfully.");
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Could not update report status."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mt-5 border-t border-slate-100 pt-4">
      <label
        htmlFor={`report-status-${reportId}`}
        className="mb-2 block text-xs font-semibold uppercase text-slate-400"
      >
        Manage report status
      </label>

      <select
        id={`report-status-${reportId}`}
        value={status}
        disabled={loading}
        onChange={(event) =>
          updateStatus(event.target.value as ReportStatus)
        }
        className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-700 outline-none focus:border-blue-500 sm:w-64 disabled:opacity-50"
      >
        <option value="pending">Pending</option>
        <option value="reviewing">Reviewing</option>
        <option value="resolved">Resolved</option>
        <option value="dismissed">Dismissed</option>
      </select>

      {loading && (
        <p className="mt-2 text-xs text-blue-600">
          Updating report...
        </p>
      )}

      {message && (
        <p className="mt-2 text-xs text-slate-600" role="status">
          {message}
        </p>
      )}
    </div>
  );
}

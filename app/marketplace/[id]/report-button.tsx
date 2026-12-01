
"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";

type ReportButtonProps = {
  productId: string;
  sellerId: string | null;
};

type TargetType = "product" | "seller";

const reasons = [
  "Fake or misleading listing",
  "Suspected scam or fraud",
  "Prohibited or illegal product",
  "False product information",
  "Harassment or inappropriate behaviour",
  "Other",
];

export default function ReportButton({
  productId,
  sellerId,
}: ReportButtonProps) {
  const [targetType, setTargetType] = useState<TargetType>("product");
  const [reason, setReason] = useState(reasons[0]);
  const [details, setDetails] = useState("");
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);
  const [needsLogin, setNeedsLogin] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setMessage("");
    setNeedsLogin(false);
    setSuccess(false);

    if (targetType === "seller" && !sellerId) {
      setMessage("Seller information is unavailable.");
      return;
    }

    setLoading(true);

    try {
      const supabase = createClient();
      const { data: { user }, error: authError } =
        await supabase.auth.getUser();

      if (authError || !user) {
        setNeedsLogin(true);
        setMessage("Please sign in before submitting a report.");
        return;
      }

      if (targetType === "seller" && user.id === sellerId) {
        setMessage("You cannot report your own seller account.");
        return;
      }

      const { error } = await supabase.from("reports").insert({
        reporter_id: user.id,
        target_type: targetType,
        target_id: targetType === "product" ? productId : sellerId,
        reason,
        details: details.trim() || null,
      });

      if (error) {
        throw error;
      }

      setSuccess(true);
      setMessage("Thank you. Your report has been submitted for review.");
      setDetails("");
    } catch (error) {
      console.error("Report submission error:", error);
      setMessage("We couldn't submit your report. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mt-6 border-t border-slate-200 pt-6">
      <button
        type="button"
        onClick={() => {
          setOpen(!open);
          setMessage("");
          setSuccess(false);
        }}
        className="text-sm font-semibold text-red-600 hover:text-red-800"
      >
        {open ? "Close reporting form" : "⚑ Report this product or seller"}
      </button>

      {open && (
        <div className="mt-5 rounded-xl border border-red-100 bg-red-50/50 p-5">
          <h3 className="font-bold text-slate-900">
            Report a problem
          </h3>

          <p className="mt-2 text-sm leading-6 text-slate-600">
            Help keep CampusTrade safe by telling us about suspicious
            products or seller behaviour.
          </p>

          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                What would you like to report?
              </label>

              <select
                value={targetType}
                onChange={(event) =>
                  setTargetType(event.target.value as TargetType)
                }
                className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm"
              >
                <option value="product">This product</option>
                <option value="seller">This seller</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Reason for reporting
              </label>

              <select
                value={reason}
                onChange={(event) => setReason(event.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm"
                required
              >
                {reasons.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Additional details (optional)
              </label>

              <textarea
                value={details}
                onChange={(event) => setDetails(event.target.value)}
                rows={4}
                maxLength={1000}
                placeholder="Explain what happened or why you believe this needs attention..."
                className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500"
              />
              <p className="mt-1 text-right text-xs text-slate-400">
                {details.length}/1000 characters
              </p>
            </div>

            {message && (
              <div
                className={`rounded-lg p-3 text-sm ${
                  success
                    ? "bg-green-50 text-green-800"
                    : "bg-red-50 text-red-700"
                }`}
                role="status"
              >
                {message}

                {needsLogin && (
                  <div className="mt-2">
                    <Link
                      href="/auth/login"
                      className="font-bold underline"
                    >
                      Sign in here
                    </Link>
                  </div>
                )}
              </div>
            )}

            <button
              type="submit"
              disabled={loading || success}
              className="w-full rounded-lg bg-red-600 px-5 py-3 font-bold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading
                ? "Submitting..."
                : success
                  ? "Report submitted"
                  : "Submit report"}
            </button>
          </form>
        </div>
      )}
    </div>
  );
}

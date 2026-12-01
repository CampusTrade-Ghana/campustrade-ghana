
import Link from "next/link";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import ReportButton from "./report-button";
export const instant = false;

type ProductPageProps = {
  params: Promise<{ id: string }>;
};

export default async function ProductDetailsPage({
  params,
}: ProductPageProps) {
  const { id } = await params;
  const supabase = await createClient();

  const { data: product, error } = await supabase
    .from("products")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (error || !product) {
    notFound();
  }

  const phone = (product.seller_phone || "").replace(/[\s()+-]/g, "");
  const whatsappNumber = phone.startsWith("0")
    ? `233${phone.slice(1)}`
    : phone;

  const whatsappMessage = encodeURIComponent(
    `Hello, I'm interested in your product "${product.name}" listed on CampusTrade Ghana. Is it still available?`
  );

  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

  return (
    <main className="min-h-screen bg-slate-50 px-5 py-10 md:px-10">
      <div className="mx-auto max-w-6xl">
        <Link
          href="/marketplace"
          className="mb-8 inline-block font-semibold text-blue-700 hover:underline"
        >
          ← Back to Marketplace
        </Link>

        <div className="grid gap-10 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:grid-cols-2 md:p-8">
          <div>
            <img
              src={product.image_url}
              alt={product.name}
              className="h-80 w-full rounded-xl bg-slate-100 object-contain md:h-[480px]"
            />
          </div>

          <div className="flex flex-col justify-center">
            <p className="text-sm font-semibold uppercase tracking-wider text-blue-700">
              {product.category}
            </p>

            <h1 className="mt-3 text-3xl font-bold text-slate-900 md:text-4xl">
              {product.name}
            </h1>

            <p className="mt-5 text-3xl font-bold text-blue-800">
              GH₵{" "}
              {Number(product.price).toLocaleString("en-GH", {
                minimumFractionDigits: 2,
              })}
            </p>

            <div className="mt-8 border-t border-slate-200 pt-6">
              <h2 className="text-lg font-bold text-slate-900">
                Product description
              </h2>

              <p className="mt-3 whitespace-pre-wrap leading-7 text-slate-600">
                {product.description}
              </p>
            </div>

            <div className="mt-8 rounded-xl bg-slate-50 p-5">
              <h2 className="font-bold text-slate-900">
                Product location
              </h2>

              <p className="mt-2 text-slate-600">
                {product.university || "University not specified"}
              </p>

              <p className="mt-1 text-slate-600">
                {product.campus || "Campus / Area not specified"}
              </p>
            </div>

            <p className="mt-6 text-sm text-slate-500">
              Listed on{" "}
              {new Date(product.created_at).toLocaleDateString("en-GH", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </p>

            {whatsappNumber && (
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center justify-center gap-2 rounded-lg bg-green-600 px-6 py-4 font-bold text-white transition hover:bg-green-700"
              >
                <span>Contact Seller on WhatsApp</span>
                <span aria-hidden="true">↗</span>
              </a>
            )}

            {!whatsappNumber && (
              <p className="mt-8 rounded-lg bg-amber-50 p-4 text-sm text-amber-800">
                This seller has not provided a WhatsApp contact number.
              </p>
            )}

            <Link
              href="/marketplace"
              className="mt-4 inline-flex items-center justify-center rounded-lg border border-slate-300 px-6 py-3 font-semibold text-slate-700 hover:bg-slate-50"
            >
              Continue shopping
            </Link>
            <ReportButton
  productId={String(product.id)}
  sellerId={product.seller_id ?? null}
/>
          </div>
        </div>
      </div>
    </main>
  );
}


"use client";

import { useEffect, useMemo, useState, FormEvent } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";

type Product = {
  id: number;
  seller_id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  university: string;
  campus: string;
  image_url: string;
  created_at: string;
};

export default function MyListingsPage() {
  const supabase = useMemo(() => createClient(), []);

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [sellerId, setSellerId] = useState("");

  const [editingId, setEditingId] = useState<number | null>(null);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");

  async function loadListings() {
    setLoading(true);
    setError("");

    const { data: userData, error: userError } =
      await supabase.auth.getUser();

    if (userError || !userData.user) {
      window.location.href = "/auth/login";
      return;
    }

    setSellerId(userData.user.id);

    const { data, error: productsError } = await supabase
      .from("products")
      .select("*")
      .eq("seller_id", userData.user.id)
      .order("created_at", { ascending: false });

    if (productsError) {
      setError(productsError.message);
    } else {
      setProducts((data || []) as Product[]);
    }

    setLoading(false);
  }

  useEffect(() => {
    loadListings();
  }, []);

  function startEditing(product: Product) {
    setEditingId(product.id);
    setName(product.name);
    setDescription(product.description || "");
    setPrice(String(product.price));
    setCategory(product.category || "");
    setError("");
    setMessage("");
  }

  function cancelEditing() {
    setEditingId(null);
    setName("");
    setDescription("");
    setPrice("");
    setCategory("");
  }

  async function saveChanges(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (editingId === null) return;

    setSaving(true);
    setError("");
    setMessage("");

    const { error: updateError } = await supabase
      .from("products")
      .update({
        name: name.trim(),
        description: description.trim(),
        price: Number(price),
        category,
      })
      .eq("id", editingId)
      .eq("seller_id", sellerId);

    if (updateError) {
      setError(updateError.message);
      setSaving(false);
      return;
    }

    setMessage("Product updated successfully!");
    setEditingId(null);
    setSaving(false);
    await loadListings();
  }

  async function deleteProduct(product: Product) {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${product.name}"?`
    );

    if (!confirmed) return;

    setError("");
    setMessage("");

    const { error: deleteError } = await supabase
      .from("products")
      .delete()
      .eq("id", product.id)
      .eq("seller_id", sellerId);

    if (deleteError) {
      setError(deleteError.message);
      return;
    }

    setMessage("Product deleted successfully.");
    setProducts((current) =>
      current.filter((item) => item.id !== product.id)
    );
  }

  if (loading) {
    return (
      <main className="min-h-screen bg-slate-50 p-10">
        <p className="text-slate-600">Loading your listings...</p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 px-5 py-10 md:px-10">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-blue-700">
              CampusTrade Ghana
            </p>
            <h1 className="mt-2 text-3xl font-bold text-slate-900">
              My Listings
            </h1>
            <p className="mt-2 text-slate-600">
              Manage the products you have published.
            </p>
          </div>

          <Link
            href="/sell"
            className="inline-flex items-center justify-center rounded-lg bg-blue-700 px-5 py-3 font-semibold text-white hover:bg-blue-800"
          >
            + Add a product
          </Link>
        </div>

        <div className="mb-6 rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-sm text-slate-500">Total published products</p>
          <p className="mt-1 text-3xl font-bold text-slate-900">
            {products.length}
          </p>
        </div>

        {error && (
          <p className="mb-5 rounded-lg bg-red-50 p-3 text-sm text-red-700">
            {error}
          </p>
        )}

        {message && (
          <p className="mb-5 rounded-lg bg-green-50 p-3 text-sm text-green-700">
            {message}
          </p>
        )}

        {products.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center">
            <h2 className="text-xl font-bold text-slate-900">
              No products listed yet
            </h2>
            <p className="mt-2 text-slate-600">
              Your published products will appear here.
            </p>
            <Link
              href="/sell"
              className="mt-5 inline-block rounded-lg bg-blue-700 px-5 py-3 font-semibold text-white hover:bg-blue-800"
            >
              List your first product
            </Link>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2">
            {products.map((product) => (
              <article
                key={product.id}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
              >
                <div className="flex flex-col sm:flex-row">
                  <img
                    src={product.image_url}
                    alt={product.name}
                    className="h-52 w-full bg-slate-100 object-cover sm:h-auto sm:w-44"
                  />

                  <div className="flex-1 p-5">
                    {editingId === product.id ? (
                      <form onSubmit={saveChanges} className="space-y-3">
                        <div>
                          <label className="mb-1 block text-sm font-medium">
                            Product name
                          </label>
                          <input
                            required
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full rounded-lg border border-slate-300 px-3 py-2"
                          />
                        </div>

                        <div>
                          <label className="mb-1 block text-sm font-medium">
                            Description
                          </label>
                          <textarea
                            required
                            rows={3}
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            className="w-full rounded-lg border border-slate-300 px-3 py-2"
                          />
                        </div>

                        <div>
                          <label className="mb-1 block text-sm font-medium">
                            Price (GH₵)
                          </label>
                          <input
                            required
                            type="number"
                            min="0.01"
                            step="0.01"
                            value={price}
                            onChange={(e) => setPrice(e.target.value)}
                            className="w-full rounded-lg border border-slate-300 px-3 py-2"
                          />
                        </div>

                        <div>
                          <label className="mb-1 block text-sm font-medium">
                            Category
                          </label>
                          <select
                            required
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2"
                          >
                            <option value="Food & Drinks">Food & Drinks</option>
                            <option value="Groceries">Groceries</option>
                            <option value="Electronics">Electronics</option>
                            <option value="Fashion">Fashion</option>
                            <option value="Books & Learning">Books & Learning</option>
                            <option value="Hostel Essentials">Hostel Essentials</option>
                            <option value="Services">Services</option>
                            <option value="Other">Other</option>
                          </select>
                        </div>

                        <div className="flex flex-wrap gap-2 pt-2">
                          <button
                            type="submit"
                            disabled={saving}
                            className="rounded-lg bg-blue-700 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-800 disabled:opacity-60"
                          >
                            {saving ? "Saving..." : "Save changes"}
                          </button>

                          <button
                            type="button"
                            onClick={cancelEditing}
                            className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700"
                          >
                            Cancel
                          </button>
                        </div>
                      </form>
                    ) : (
                      <>
                        <p className="text-xs font-semibold uppercase tracking-wide text-blue-700">
                          {product.category}
                        </p>

                        <h2 className="mt-2 text-lg font-bold text-slate-900">
                          {product.name}
                        </h2>

                        <p className="mt-2 text-xl font-bold text-blue-800">
                          GH₵ {Number(product.price).toLocaleString("en-GH", {
                            minimumFractionDigits: 2,
                          })}
                        </p>

                        <p className="mt-2 line-clamp-2 text-sm text-slate-600">
                          {product.description}
                        </p>

                        <p className="mt-2 text-xs text-slate-500">
                          {product.university} {product.campus && `• ${product.campus}`}
                        </p>

                        <div className="mt-5 flex flex-wrap gap-2">
                          <button
                            onClick={() => startEditing(product)}
                            className="rounded-lg bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700 hover:bg-blue-100"
                          >
                            Edit product
                          </button>

                          <button
                            onClick={() => deleteProduct(product)}
                            className="rounded-lg bg-red-50 px-4 py-2 text-sm font-semibold text-red-700 hover:bg-red-100"
                          >
                            Delete
                          </button>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        <div className="mt-8">
          <Link
            href="/protected"
            className="font-semibold text-blue-700 hover:underline"
          >
            ← Back to dashboard
          </Link>
        </div>
      </div>
    </main>
  );
}

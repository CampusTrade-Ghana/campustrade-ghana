
"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";

type Product = {
  id: number;
  name: string;
  description: string | null;
  category: string;
  price: number;
  university: string | null;
  campus: string | null;
  image_url: string;
  created_at: string;
};

const categories = [
  "All Products",
  "Food & Drinks",
  "Groceries",
  "Electronics",
  "Fashion",
  "Books & Learning",
  "Hostel Essentials",
  "Services",
  "Other",
];

export default function MarketplacePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All Products");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
const [accountName, setAccountName] = useState<string | null>(null);
const [authChecked, setAuthChecked] = useState(false);
  useEffect(() => {
    async function loadProducts() {
      const supabase = createClient();

      const { data, error } = await supabase
        .from("products")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) {
        setError(error.message);
      } else {
        setProducts((data || []) as Product[]);
      }

      setLoading(false);
    }

    loadProducts();
  }, []);
useEffect(() => {
  async function loadAccount() {
    const supabase = createClient();

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      setAccountName(null);
      setAuthChecked(true);
      return;
    }

    const { data: profile } = await supabase
      .from("profiles")
      .select("full_name")
      .eq("id", user.id)
      .maybeSingle();

    setAccountName(
      profile?.full_name || user.email || "My Account"
    );

    setAuthChecked(true);
  }

  loadAccount();
}, []);
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory =
        activeCategory === "All Products" ||
        product.category === activeCategory;

      const searchText = search.toLowerCase();

      const matchesSearch =
        product.name.toLowerCase().includes(searchText) ||
        (product.category || "").toLowerCase().includes(searchText) ||
        (product.campus || "").toLowerCase().includes(searchText) ||
        (product.university || "").toLowerCase().includes(searchText) ||
        (product.description || "").toLowerCase().includes(searchText);

      return matchesCategory && matchesSearch;
    });
  }, [products, search, activeCategory]);

  return (
    <main className="min-h-screen bg-[#f7f8fa] text-[#101828]">
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
          <Link href="/" className="text-2xl font-black tracking-tight">
            CampusTrade<span className="text-blue-600">.</span>
            <span className="ml-1 text-xs font-semibold text-slate-400">
              GHANA
            </span>
          </Link>

          <nav className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex">
            <Link href="/" className="hover:text-blue-600">Home</Link>
            <Link href="/marketplace" className="text-blue-600">Marketplace</Link>
            <a href="#categories" className="hover:text-blue-600">Categories</a>
          </nav>

          
<div className="flex items-center gap-3">
  {authChecked && (
    accountName ? (
      <>
        <Link
          href="/protected"
          className="text-sm font-semibold text-slate-700 transition hover:text-blue-700"
        >
          {accountName}
        </Link>

        <Link
          href="/protected"
          className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
        >
          Dashboard
        </Link>

        <Link
          href="/sell"
          className="rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
        >
          Sell a product
        </Link>
      </>
    ) : (
      <>
        <Link
          href="/auth/login"
          className="hidden text-sm font-semibold sm:block"
        >
          Sign in
        </Link>

        <Link
          href="/sell"
          className="rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
        >
          Sell a product
        </Link>
      </>
    )
  )}
</div>

        </div>
      </header>

      <section className="bg-[#101b35] px-5 py-16 text-white lg:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-blue-400">
            Ghana's campus marketplace
          </p>

          <h1 className="max-w-3xl text-4xl font-black leading-tight tracking-tight md:text-6xl">
            Everything campus.
            <br />
            All in one <span className="text-blue-400">place.</span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-7 text-slate-300">
            Discover products, everyday essentials and great deals from
            students, independent traders and businesses across Ghana.
          </p>

          <div className="mt-9 flex max-w-2xl items-center rounded-xl bg-white p-2 shadow-2xl">
            <span className="px-3 text-xl text-slate-400">⌕</span>
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search food, groceries, gadgets..."
              className="min-w-0 flex-1 bg-transparent px-2 py-3 text-sm text-slate-900 outline-none placeholder:text-slate-400"
            />
            <button
              onClick={() => setActiveCategory("All Products")}
              className="rounded-lg bg-blue-600 px-5 py-3 text-sm font-bold text-white hover:bg-blue-700"
            >
              Search
            </button>
          </div>

          <div className="mt-6 flex flex-wrap gap-3 text-xs font-medium text-slate-300">
            <span>Nationwide access</span>
            <span>·</span>
            <span>Multiple product categories</span>
            <span>·</span>
            <span>Students and independent sellers</span>
          </div>
        </div>
      </section>

      <section id="categories" className="mx-auto max-w-7xl px-5 py-10 lg:px-8">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-600">
              Explore
            </p>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight">
              Shop by category
            </h2>
          </div>
          <p className="text-sm text-slate-500">
            Find what you need, wherever you are.
          </p>
        </div>

        <div className="flex gap-2 overflow-x-auto pb-3">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`whitespace-nowrap rounded-full border px-5 py-2.5 text-sm font-semibold transition ${
                activeCategory === category
                  ? "border-blue-600 bg-blue-600 text-white"
                  : "border-slate-200 bg-white text-slate-600 hover:border-blue-300 hover:text-blue-600"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-20 lg:px-8">
        <div className="mb-7">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-600">
            Marketplace
          </p>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight">
            Discover products
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            {loading ? "Loading products..." : `${filteredProducts.length} products found`}
          </p>
        </div>

        {loading ? (
          <div className="rounded-2xl bg-white p-12 text-center text-slate-500">
            Loading marketplace products...
          </div>
        ) : error ? (
          <div className="rounded-2xl bg-red-50 p-8 text-center text-red-700">
            Unable to load products: {error}
          </div>
        ) : filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {filteredProducts.map((product) => (
             <Link
  key={product.id}
  href={`/marketplace/${product.id}`}
  className="group block overflow-hidden rounded-2xl border border-slate-200 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl"
>
                <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
                  <img
                    src={product.image_url}
                    alt={product.name}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="p-5">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-blue-600">
                    {product.category}
                  </p>

                  <h3 className="mt-2 min-h-12 text-base font-bold leading-6 text-slate-900">
                    {product.name}
                  </h3>

                  <p className="mt-2 text-xl font-black text-slate-900">
                    GH₵ {Number(product.price).toLocaleString("en-GH")}
                  </p>

                  <p className="mt-3 line-clamp-2 text-sm text-slate-500">
                    {product.description || "Contact the seller for more information."}
                  </p>

                  <div className="mt-4 border-t border-slate-100 pt-4">
                    <p className="text-xs font-semibold text-slate-700">
                      {product.university || "Ghana"}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      {product.campus || "Location not specified"}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
            <h3 className="text-lg font-bold">No products found</h3>
            <p className="mt-2 text-sm text-slate-500">
              Try another search or select a different category.
            </p>
            <button
              onClick={() => {
                setSearch("");
                setActiveCategory("All Products");
              }}
              className="mt-5 rounded-lg bg-blue-600 px-5 py-3 text-sm font-bold text-white"
            >
              Clear filters
            </button>
          </div>
        )}
      </section>

      <section className="bg-[#101b35] px-5 py-14 text-center text-white">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-400">
          Join the community
        </p>
        <h2 className="mt-3 text-3xl font-black">
          Have something to sell?
        </h2>
        <p className="mx-auto mt-3 max-w-lg text-sm leading-6 text-slate-300">
          Connect with students, traders and businesses across Ghana and
          introduce your products to the CampusTrade community.
        </p>
        <Link
          href="/sell"
          className="mt-7 inline-block rounded-lg bg-blue-600 px-7 py-3.5 text-sm font-bold text-white hover:bg-blue-700"
        >
          Start selling
        </Link>
      </section>

      <footer className="bg-white px-5 py-7 text-center text-xs text-slate-400">
        © 2026 CampusTrade Ghana. Your campus. Your marketplace. Your community.
      </footer>
    </main>
  );
}

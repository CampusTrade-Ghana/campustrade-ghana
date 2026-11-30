
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

const categories = [
  "All Products",
  "Food",
  "Groceries",
  "Electronics",
  "Fashion",
  "Books",
  "Accessories",
];

const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    category: "Electronics",
    price: 250,
    seller: "Kwame Mensah",
    campus: "KNUST",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=700",
    tag: "Popular",
  },
  {
    id: 2,
    name: "Fresh Pack of Groceries",
    category: "Groceries",
    price: 85,
    seller: "Ama's Essentials",
    campus: "University of Ghana",
    image:
      "https://images.unsplash.com/photo-1542838132-92c53300491e?w=700",
    tag: "Fresh",
  },
  {
    id: 3,
    name: "Classic Student Backpack",
    category: "Fashion",
    price: 180,
    seller: "Daniel's Store",
    campus: "UCC",
    image:
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=700",
    tag: "New",
  },
  {
    id: 4,
    name: "Academic Study Books",
    category: "Books",
    price: 120,
    seller: "Campus Books",
    campus: "University of Ghana",
    image:
      "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=700",
    tag: "Student choice",
  },
  {
    id: 5,
    name: "Freshly Prepared Jollof",
    category: "Food",
    price: 45,
    seller: "Food Corner",
    campus: "KNUST",
    image:
      "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=700",
    tag: "Popular",
  },
  {
    id: 6,
    name: "Smart Wrist Watch",
    category: "Accessories",
    price: 160,
    seller: "Tech Point",
    campus: "UEW",
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700",
    tag: "New",
  },
  {
    id: 7,
    name: "Laptop for Students",
    category: "Electronics",
    price: 1850,
    seller: "Tech Point",
    campus: "KNUST",
    image:
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=700",
    tag: "Featured",
  },
  {
    id: 8,
    name: "Fresh Fruit Selection",
    category: "Food",
    price: 55,
    seller: "Fresh Basket",
    campus: "UCC",
    image:
      "https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=700",
    tag: "Fresh",
  },
];

export default function MarketplacePage() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All Products");

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory =
        activeCategory === "All Products" ||
        product.category === activeCategory;

      const matchesSearch =
        product.name.toLowerCase().includes(search.toLowerCase()) ||
        product.category.toLowerCase().includes(search.toLowerCase()) ||
        product.campus.toLowerCase().includes(search.toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }, [search, activeCategory]);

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
            <Link
              href="/auth/login"
              className="hidden text-sm font-semibold sm:block"
            >
              Sign in
            </Link>
            <Link
              href="/auth/sign-up"
              className="rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              Join CampusTrade
            </Link>
          </div>
        </div>
      </header>

      <section className="bg-[#101b35] px-5 py-16 text-white lg:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-blue-400">
            Ghana's student marketplace
          </p>

          <h1 className="max-w-3xl text-4xl font-black leading-tight tracking-tight md:text-6xl">
            Everything campus.
            <br />
            All in one <span className="text-blue-400">place.</span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-7 text-slate-300">
            Discover products, everyday essentials and great deals from
            students and sellers across universities in Ghana.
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
            <span>Nationwide student access</span>
            <span>·</span>
            <span>Multiple product categories</span>
            <span>·</span>
            <span>Student-focused marketplace</span>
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
            Find what you need, wherever you study.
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
        <div className="mb-7 flex items-end justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-600">
              Marketplace
            </p>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight">
              Discover products
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              {filteredProducts.length} products found
            </p>
          </div>
        </div>

        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {filteredProducts.map((product) => (
              <article
                key={product.id}
                className="group overflow-hidden rounded-2xl border border-slate-200 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-white px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-blue-700 shadow-sm">
                    {product.tag}
                  </span>
                </div>

                <div className="p-5">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-blue-600">
                    {product.category}
                  </p>

                  <h3 className="mt-2 min-h-12 text-base font-bold leading-6 text-slate-900">
                    {product.name}
                  </h3>

                  <p className="mt-2 text-xl font-black text-slate-900">
                    GH₵ {product.price.toLocaleString("en-GH")}
                  </p>

                  <div className="mt-4 border-t border-slate-100 pt-4">
                    <p className="text-xs font-semibold text-slate-700">
                      {product.seller}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      {product.campus}
                    </p>
                  </div>

                  <button
                    onClick={() =>
                      alert(
                        "Product enquiries will be enabled when we connect the marketplace to Supabase."
                      )
                    }
                    className="mt-4 w-full rounded-lg border border-slate-200 py-3 text-sm font-bold text-slate-700 transition hover:border-blue-600 hover:bg-blue-600 hover:text-white"
                  >
                    View product
                  </button>
                </div>
              </article>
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
          Connect with students across Ghana and introduce your products
          to the CampusTrade community.
        </p>
        <Link
          href="/auth/sign-up"
          className="mt-7 inline-block rounded-lg bg-blue-600 px-7 py-3.5 text-sm font-bold text-white hover:bg-blue-700"
        >
          Become a seller
        </Link>
      </section>

      <footer className="bg-white px-5 py-7 text-center text-xs text-slate-400">
        © 2026 CampusTrade Ghana. Your campus. Your marketplace. Your community.
      </footer>
    </main>
  );
}

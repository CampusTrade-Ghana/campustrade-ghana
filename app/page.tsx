
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
const products = [
  {
    name: "Wireless Studio Headphones",
    category: "Electronics",
    price: "GH₵ 120.00",
    image: "photo-1505740420928-5e560c06d30e",
    number: "01",
  },
  {
    name: "Everyday Essentials",
    category: "Food & Drinks",
    price: "GH₵ 35.00",
    image: "photo-1546069901-ba9599a7e63c",
    number: "02",
  },
  {
    name: "The Student Collection",
    category: "Books & Learning",
    price: "GH₵ 65.00",
    image: "photo-1544947950-fa07a98d237f",
    number: "03",
  },
  {
    name: "Urban Street Sneakers",
    category: "Fashion",
    price: "GH₵ 180.00",
    image: "photo-1542291026-7eec264c27ff",
    number: "04",
  },
];

const categories = [
  ["01", "Food & Drinks", "Meals, snacks and refreshments"],
  ["02", "Electronics", "Gadgets and technology"],
  ["03", "Fashion", "Style and everyday wear"],
  ["04", "Groceries", "Everyday essentials"],
  ["05", "Books & Learning", "Academic resources"],
  ["06", "Hostel Essentials", "Your campus living space"],
];

function Arrow() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

function Brand({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-3">
      <span className="flex h-10 w-10 items-center justify-center bg-blue-600 text-lg font-black text-white">
        C<span className="text-blue-200">.</span>
      </span>
      <span className={`text-lg font-extrabold tracking-tight ${light ? "text-white" : "text-slate-950"}`}>
        CAMPUS<span className="text-blue-500">TRADE</span>
        <span className={`ml-2 text-[9px] font-semibold tracking-[0.25em] ${light ? "text-slate-400" : "text-slate-400"}`}>GH</span>
      </span>
    </Link>
  );
}
export const instant = false;

export default async function Home() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  return (
    <main className="min-h-screen bg-white text-slate-900">

      {/* NAVIGATION */}
      <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur-xl">
        <div className="mx-auto flex h-[78px] max-w-[1440px] items-center justify-between px-5 lg:px-12">
          <Brand />

          <nav className="hidden items-center gap-9 text-[11px] font-bold uppercase tracking-[0.12em] text-slate-500 lg:flex">
            <Link href="/" className="text-blue-700">Home</Link>
            <Link href="/marketplace" className="hover:text-blue-700">Marketplace</Link>
            <a href="#categories" className="hover:text-blue-700">Categories</a>
            <a href="#about" className="hover:text-blue-700">About</a>
          </nav>

          <div className="flex items-center gap-3">
  {user ? (
    <>
      <Link
        href="/protected"
        className="text-xs font-bold text-blue-700 hover:text-blue-900"
      >
        Dashboard
      </Link>

      <Link
        href="/sell"
        className="flex items-center gap-3 bg-blue-600 px-5 py-3.5 text-[11px] font-bold uppercase tracking-wider text-white transition hover:bg-blue-700"
      >
        Sell a product <Arrow />
      </Link>
    </>
  ) : (
    <>
      <Link
        href="/auth/login"
        className="text-xs font-bold text-slate-700 hover:text-blue-700"
      >
        Sign in
      </Link>

      <Link
        href="/auth/sign-up"
        className="flex items-center gap-3 bg-[#101a2e] px-5 py-3.5 text-[11px] font-bold uppercase tracking-wider text-white transition hover:bg-blue-700"
      >
        Get started <Arrow />
      </Link>
    </>
  )}
</div>
        </div>
      </header>

      {/* HERO */}
      <section className="relative overflow-hidden bg-[#0b1427] text-white">
        <div className="pointer-events-none absolute inset-0 opacity-[0.12]"
          style={{ backgroundImage: "linear-gradient(rgba(255,255,255,.16) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.16) 1px, transparent 1px)", backgroundSize: "60px 60px" }}
        />
        <div className="absolute -right-40 top-0 h-[500px] w-[500px] rounded-full bg-blue-600/20 blur-[130px]" />

        <div className="relative mx-auto grid max-w-[1440px] items-center gap-16 px-5 py-20 lg:grid-cols-[1.05fr_.95fr] lg:px-12 lg:py-28">
          <div>
            <div className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.25em] text-blue-300">
              <span className="h-px w-9 bg-blue-500" />
              The student commerce network
            </div>

            <h1 className="mt-9 max-w-3xl text-5xl font-semibold leading-[1.06] tracking-[-0.055em] sm:text-6xl lg:text-[76px]">
              A new way
              <br />
              to <span className="text-blue-400">trade</span> on
              <br />
              campus.
            </h1>

            <p className="mt-8 max-w-lg text-base leading-8 text-slate-400">
              Discover. Connect. Exchange. CampusTrade brings the products, services and student businesses of Ghana together in one digital marketplace.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link href="/marketplace" className="flex items-center gap-5 bg-blue-600 px-7 py-4 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-blue-500">
                Explore marketplace <Arrow />
              </Link>
              <Link href="/auth/sign-up" className="border border-white/20 px-7 py-4 text-xs font-bold uppercase tracking-wider text-white transition hover:border-blue-400 hover:text-blue-300">
                Start selling
              </Link>
            </div>

            <div className="mt-16 grid max-w-lg grid-cols-3 border-t border-white/10 pt-7">
              <div>
                <p className="text-xl font-bold text-white">01</p>
                <p className="mt-2 text-[9px] font-semibold uppercase tracking-[0.16em] text-slate-500">Discover</p>
              </div>
              <div className="border-l border-white/10 pl-5">
                <p className="text-xl font-bold text-white">02</p>
                <p className="mt-2 text-[9px] font-semibold uppercase tracking-[0.16em] text-slate-500">Connect</p>
              </div>
              <div className="border-l border-white/10 pl-5">
                <p className="text-xl font-bold text-white">03</p>
                <p className="mt-2 text-[9px] font-semibold uppercase tracking-[0.16em] text-slate-500">Exchange</p>
              </div>
            </div>
          </div>

          {/* MARKETPLACE INTERFACE PREVIEW */}
          <div className="relative mx-auto w-full max-w-[570px]">
            <div className="border border-white/15 bg-[#111e35] p-4 shadow-2xl sm:p-6">
              <div className="flex items-center justify-between border-b border-white/10 pb-5">
                <div>
                  <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-blue-400">Platform preview</p>
                  <h2 className="mt-2 text-lg font-semibold">Marketplace overview</h2>
                </div>
                <span className="border border-blue-400/30 px-3 py-2 text-[9px] font-bold uppercase tracking-wider text-blue-300">CAMPUS / GH</span>
              </div>

              <div className="mt-5 flex items-center justify-between">
                <p className="text-xs font-semibold text-slate-300">Explore student listings</p>
                <p className="text-[10px] text-slate-500">DESIGNED FOR STUDENTS</p>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3">
                {products.slice(0, 2).map((product) => (
                  <div key={product.number} className="overflow-hidden bg-[#1a2943]">
                    <div className="h-36 overflow-hidden">
                      <img
                        src={`https://images.unsplash.com/${product.image}?auto=format&fit=crop&w=600&q=80`}
                        alt={product.name}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="p-3">
                      <p className="text-[9px] uppercase tracking-wider text-blue-300">{product.category}</p>
                      <p className="mt-2 truncate text-xs font-semibold text-white">{product.name}</p>
                      <p className="mt-2 text-xs font-bold text-white">{product.price}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-4 flex items-center justify-between border border-white/10 bg-[#0c172b] p-4">
                <div>
                  <p className="text-[9px] uppercase tracking-widest text-slate-500">The network</p>
                  <p className="mt-1 text-sm font-semibold text-white">One marketplace. Nationwide.</p>
                </div>
                <span className="text-2xl font-light text-blue-400">↗</span>
              </div>
            </div>

            <div className="absolute -bottom-7 -right-3 hidden border border-white/10 bg-blue-600 px-5 py-4 shadow-xl sm:block">
              <p className="text-[9px] font-bold uppercase tracking-widest text-blue-100">Built around</p>
              <p className="mt-1 text-sm font-bold text-white">Student commerce</p>
            </div>
          </div>
        </div>
      </section>

      {/* BRAND STRIP */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-5 px-5 py-7 lg:px-12">
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">Commerce for the university community</p>
          <div className="flex flex-wrap gap-x-8 gap-y-3 text-[10px] font-bold uppercase tracking-widest text-slate-500">
            <span>Food</span>
            <span>Technology</span>
            <span>Fashion</span>
            <span>Education</span>
            <span>Student living</span>
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section id="categories" className="mx-auto max-w-[1440px] px-5 py-24 lg:px-12">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.23em] text-blue-700">01 / Marketplace sectors</p>
            <h2 className="mt-4 text-4xl font-semibold tracking-[-0.04em] text-[#101a2e]">Explore the ecosystem.</h2>
          </div>
          <p className="max-w-sm text-sm leading-7 text-slate-500">
            From daily essentials to student-owned businesses, find what you need in one place.
          </p>
        </div>

        <div className="mt-12 grid border-l border-t border-slate-200 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map(([number, name, description]) => (
            <Link key={number} href="/marketplace" className="group border-b border-r border-slate-200 p-7 transition hover:bg-[#f6f8fc] sm:p-9">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold tracking-widest text-blue-600">{number} / CATEGORY</span>
                <span className="text-slate-400 transition group-hover:translate-x-1 group-hover:text-blue-700"><Arrow /></span>
              </div>
              <h3 className="mt-10 text-xl font-semibold tracking-tight text-[#101a2e]">{name}</h3>
              <p className="mt-3 text-sm text-slate-500">{description}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* FEATURED LISTINGS */}
      <section id="marketplace" className="bg-[#f4f6fa] py-24">
        <div className="mx-auto max-w-[1440px] px-5 lg:px-12">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.23em] text-blue-700">02 / Selected listings</p>
              <h2 className="mt-4 text-4xl font-semibold tracking-[-0.04em] text-[#101a2e]">Discover what's available.</h2>
              <p className="mt-3 text-sm text-slate-500">A glimpse into the CampusTrade experience.</p>
            </div>
            <Link href="/marketplace" className="flex items-center gap-3 border-b border-blue-700 pb-2 text-xs font-bold uppercase tracking-wider text-blue-700">
              View marketplace <Arrow />
            </Link>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((product) => (
              <article key={product.number} className="group bg-white">
                <div className="relative h-[260px] overflow-hidden bg-slate-200">
                  <img
                    src={`https://images.unsplash.com/${product.image}?auto=format&fit=crop&w=800&q=85`}
                    alt={product.name}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                  <span className="absolute left-4 top-4 bg-white px-3 py-2 text-[9px] font-bold uppercase tracking-widest text-slate-700">
                    {product.category}
                  </span>
                </div>
                <div className="p-5">
                  <p className="text-[9px] font-bold tracking-widest text-slate-400">LISTING / {product.number}</p>
                  <h3 className="mt-3 text-sm font-semibold text-[#101a2e]">{product.name}</h3>
                  <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                    <span className="text-sm font-bold text-[#101a2e]">{product.price}</span>
                    <Link href="/marketplace" className="text-blue-700 transition group-hover:translate-x-1"><Arrow /></Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <p className="mt-7 text-center text-[10px] text-slate-400">Illustrative listings for design purposes. These are not live seller products.</p>
        </div>
      </section>

      {/* ABOUT / VALUE */}
      <section id="about" className="mx-auto grid max-w-[1440px] gap-14 px-5 py-24 lg:grid-cols-2 lg:items-center lg:px-12">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.23em] text-blue-700">03 / The CampusTrade vision</p>
          <h2 className="mt-5 max-w-xl text-4xl font-semibold leading-tight tracking-[-0.045em] text-[#101a2e] sm:text-5xl">
            More than a marketplace. A student commerce network.
          </h2>
        </div>
        <div>
          <p className="text-base leading-8 text-slate-500">
            CampusTrade is designed to make buying and selling more accessible within the university community. It creates a shared digital space for student entrepreneurs, buyers and campus businesses across Ghana.
          </p>
          <div className="mt-9 grid grid-cols-2 gap-7 border-t border-slate-200 pt-7">
            <div>
              <p className="text-sm font-bold text-[#101a2e]">Student-first</p>
              <p className="mt-2 text-xs leading-6 text-slate-500">Created around student needs and campus life.</p>
            </div>
            <div>
              <p className="text-sm font-bold text-[#101a2e]">Nationwide vision</p>
              <p className="mt-2 text-xs leading-6 text-slate-500">Designed to connect universities across Ghana.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-blue-700 px-5 py-20 text-white lg:px-12 lg:py-24">
        <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-10 md:flex-row md:items-center">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.23em] text-blue-200">Join the network</p>
            <h2 className="mt-5 max-w-2xl text-4xl font-semibold leading-tight tracking-[-0.04em] sm:text-5xl">
              Your campus. Your business. Your marketplace.
            </h2>
            <p className="mt-5 max-w-xl text-sm leading-7 text-blue-100">
              Become part of a growing vision for student commerce in Ghana.
            </p>
          </div>
          <Link href="/auth/sign-up" className="flex shrink-0 items-center gap-5 bg-white px-7 py-5 text-xs font-bold uppercase tracking-wider text-blue-800 transition hover:bg-blue-50">
            Join CampusTrade <Arrow />
          </Link>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#091222] text-slate-400">
        <div className="mx-auto grid max-w-[1440px] gap-12 px-5 py-16 md:grid-cols-3 lg:px-12">
          <div>
            <Brand light />
            <p className="mt-6 max-w-sm text-xs leading-7 text-slate-500">
              Building a connected digital marketplace for student communities across Ghana.
            </p>
          </div>
          <div>
            <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-white">Platform</h3>
            <div className="mt-6 flex flex-col gap-4 text-xs">
              <Link href="/marketplace" className="hover:text-white">Marketplace</Link>
<a href="#categories" className="hover:text-white">Categories</a>
<a href="#about" className="hover:text-white">About CampusTrade</a>
<Link href="/guidelines" className="hover:text-white">Marketplace Guidelines</Link>
            </div>
          </div>
          <div>
            <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-white">Account</h3>
            <div className="mt-6 flex flex-col gap-4 text-xs">
              <Link href="/auth/login" className="hover:text-white">Sign in</Link>
              <Link href="/auth/sign-up" className="hover:text-white">Create account</Link>
            </div>
          </div>
        </div>
        <div className="border-t border-white/10 px-5 py-6 text-center text-[10px] text-slate-600">
          © 2026 CampusTrade Ghana. All rights reserved.
        </div>
      </footer>
    </main>
  );
}

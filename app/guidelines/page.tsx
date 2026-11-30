
import Link from "next/link";

const guidelines = [
  {
    number: "01",
    title: "Provide honest product information",
    description:
      "Use accurate product names, descriptions, prices and photographs. Clearly disclose defects, limitations or other important details before completing a sale.",
  },
  {
    number: "02",
    title: "Treat buyers and sellers with respect",
    description:
      "Communicate politely, respond honestly and avoid harassment, threats, discrimination or abusive behaviour.",
  },
  {
    number: "03",
    title: "Protect your personal information",
    description:
      "Only share contact and personal details when necessary. Never share passwords, verification codes or sensitive financial information with strangers.",
  },
  {
    number: "04",
    title: "Make safe buying and selling decisions",
    description:
      "Inspect products before paying where possible. Agree on the price, payment method and delivery or collection arrangements before completing a transaction.",
  },
  {
    number: "05",
    title: "Use genuine photographs and fair prices",
    description:
      "Do not use misleading images, fake discounts or false claims to attract buyers. Make sure your listing represents the actual item or service being offered.",
  },
  {
    number: "06",
    title: "Keep listings lawful and appropriate",
    description:
      "Do not advertise stolen goods, counterfeit products, illegal drugs, prohibited weapons, dangerous substances or other unlawful goods and services.",
  },
  {
    number: "07",
    title: "Avoid scams and suspicious activity",
    description:
      "Do not impersonate other people, request fraudulent payments, publish fake listings, send misleading links or attempt to deceive other users.",
  },
  {
    number: "08",
    title: "Report suspicious listings",
    description:
      "If you encounter a suspicious product, misleading seller or inappropriate behaviour, contact the CampusTrade team with relevant details.",
  },
];

export default function GuidelinesPage() {
  return (
    <main className="min-h-screen bg-[#f5f8fc] text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <Link href="/" className="text-xl font-extrabold tracking-tight text-[#102b55]">
            CampusTrade<span className="text-blue-600">.</span> Ghana
          </Link>

          <Link
            href="/marketplace"
            className="text-sm font-semibold text-slate-700 transition hover:text-blue-700"
          >
            Back to marketplace →
          </Link>
        </div>
      </header>

      <section className="bg-[#102b55] px-6 py-20 text-white">
        <div className="mx-auto max-w-4xl">
          <p className="mb-5 text-xs font-bold uppercase tracking-[0.25em] text-blue-300">
            Trust starts with everyone
          </p>
          <h1 className="max-w-3xl text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
            Marketplace Guidelines
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-blue-100 sm:text-lg">
            A better marketplace begins with honest listings, respectful
            communication and responsible trading. These guidelines help
            create a safer community for everyone on and around campuses
            across Ghana.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="mb-10 max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-700">
            Our community standards
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#102b55]">
            Trade with confidence and responsibility.
          </h2>
          <p className="mt-4 leading-7 text-slate-600">
            CampusTrade connects buyers and sellers. Every user is responsible
            for making careful decisions and following these community
            standards.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {guidelines.map((item) => (
            <article
              key={item.number}
              className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <span className="text-sm font-bold tracking-widest text-blue-600">
                {item.number}
              </span>
              <h3 className="mt-4 text-lg font-bold text-[#102b55]">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                {item.description}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-12 rounded-2xl border border-blue-100 bg-blue-50 p-8">
          <h2 className="text-xl font-bold text-[#102b55]">
            Important safety reminder
          </h2>
          <p className="mt-3 text-sm leading-7 text-slate-700">
            CampusTrade does not guarantee the identity, quality or reliability
            of every seller or product. We do not currently process or protect
            payments between buyers and sellers. Always verify products,
            sellers and payment arrangements independently before completing
            a transaction.
          </p>
        </div>

        <div className="mt-12 rounded-2xl bg-[#102b55] p-8 text-white sm:p-10">
          <h2 className="text-2xl font-bold">
            Help us build a better marketplace.
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-blue-100">
            Encountered a suspicious listing or behaviour? Please contact the
            CampusTrade team so the matter can be reviewed.
          </p>
          <Link
            href="/marketplace"
            className="mt-6 inline-flex rounded-lg bg-white px-6 py-3 text-sm font-bold text-[#102b55] transition hover:bg-blue-50"
          >
            Explore marketplace
          </Link>
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-white px-6 py-8">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-3 text-sm text-slate-500 sm:flex-row">
          <p>© 2026 CampusTrade Ghana. All rights reserved.</p>
          <Link href="/" className="font-semibold text-blue-700 hover:text-blue-900">
            Return to homepage
          </Link>
        </div>
      </footer>
    </main>
  );
}

import Link from "next/link";
import ProjectCard from "@/components/ProjectCard";
import { listings } from "@/lib/data";

const featured = [
  listings.find((l) => l.id === "indie-podcast-analytics")!,
  listings.find((l) => l.id === "pixel-art-editor")!,
  listings.find((l) => l.id === "ai-recipe-generator")!,
  listings.find((l) => l.id === "fitness-tracker-api")!,
  listings.find((l) => l.id === "splitwise-roommates")!,
  listings.find((l) => l.id === "markdown-blog-engine")!,
];

const stats = [
  { label: "Listed projects", value: "1,200+" },
  { label: "Avg. sale price", value: "$340" },
  { label: "Projects sold", value: "480+" },
  { label: "Avg. time to sell", value: "6 days" },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="px-6 pt-20 pb-16">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="text-4xl font-bold leading-tight tracking-tight text-stone-900 sm:text-5xl">
            The marketplace for projects
            <br />
            that never shipped.
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-lg text-stone-500">
            Buy and sell unfinished apps, side projects, and MVPs.
            <br className="hidden sm:block" />
            Your abandoned project is someone else&apos;s head start.
          </p>
          <div className="mt-8 flex items-center justify-center gap-4">
            <Link
              href="/browse"
              className="rounded-lg bg-stone-900 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-stone-800"
            >
              Browse Projects
            </Link>
            <Link
              href="/sell"
              className="rounded-lg border border-stone-300 bg-white px-6 py-3 text-sm font-medium text-stone-700 transition-colors hover:border-stone-400 hover:bg-stone-50"
            >
              List Yours
            </Link>
          </div>
        </div>
      </section>

      {/* Stats bar */}
      <section className="border-y border-stone-200 bg-white px-6 py-8">
        <div className="mx-auto grid max-w-4xl grid-cols-2 gap-6 sm:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl font-bold text-stone-900">
                {stat.value}
              </div>
              <div className="mt-1 text-xs text-stone-500">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-center text-2xl font-bold text-stone-900">
            How it works
          </h2>

          <div className="mt-12 grid gap-12 md:grid-cols-2">
            {/* Sellers */}
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-amber-600">
                For sellers
              </h3>
              <p className="mt-1 text-sm text-stone-500">
                Got something collecting dust in a private repo? Turn it into
                cash.
              </p>
              <ol className="mt-6 space-y-6">
                {[
                  {
                    step: "1",
                    title: "List it for free",
                    desc: "Describe what you built, what works, what doesn't, and why you stopped. No listing fees.",
                  },
                  {
                    step: "2",
                    title: "Set your price",
                    desc: "From $5 for a napkin sketch to $5,000+ for a near-complete product. You decide what it's worth.",
                  },
                  {
                    step: "3",
                    title: "Transfer & get paid",
                    desc: "Buyer pays into escrow. You transfer the assets. Money hits your account.",
                  },
                ].map((item) => (
                  <li key={item.step} className="flex gap-4">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-amber-100 text-sm font-bold text-amber-700">
                      {item.step}
                    </span>
                    <div>
                      <h4 className="text-sm font-semibold text-stone-900">
                        {item.title}
                      </h4>
                      <p className="mt-0.5 text-sm text-stone-500">
                        {item.desc}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            {/* Buyers */}
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-amber-600">
                For buyers
              </h3>
              <p className="mt-1 text-sm text-stone-500">
                Skip the blank-canvas problem. Start with real code from real
                developers.
              </p>
              <ol className="mt-6 space-y-6">
                {[
                  {
                    step: "1",
                    title: "Browse by stack & stage",
                    desc: "Filter by tech stack, doneness level, category, and price. Find projects that match your skills.",
                  },
                  {
                    step: "2",
                    title: "See what you're getting",
                    desc: "Every listing shows exactly what works, what doesn't, and why the seller stopped. No surprises.",
                  },
                  {
                    step: "3",
                    title: "Buy with escrow protection",
                    desc: "Your payment is held until assets are transferred. Safe transactions, even at $50.",
                  },
                ].map((item) => (
                  <li key={item.step} className="flex gap-4">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-amber-100 text-sm font-bold text-amber-700">
                      {item.step}
                    </span>
                    <div>
                      <h4 className="text-sm font-semibold text-stone-900">
                        {item.title}
                      </h4>
                      <p className="mt-0.5 text-sm text-stone-500">
                        {item.desc}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* Featured listings */}
      <section className="bg-white px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="flex items-end justify-between">
            <div>
              <h2 className="text-2xl font-bold text-stone-900">
                Featured projects
              </h2>
              <p className="mt-1 text-sm text-stone-500">
                Real projects from real developers. Every one of these is
                someone&apos;s abandoned side project.
              </p>
            </div>
            <Link
              href="/browse"
              className="hidden text-sm font-medium text-amber-600 hover:text-amber-700 sm:block"
            >
              View all &rarr;
            </Link>
          </div>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((listing) => (
              <ProjectCard key={listing.id} listing={listing} />
            ))}
          </div>
          <div className="mt-8 text-center sm:hidden">
            <Link
              href="/browse"
              className="text-sm font-medium text-amber-600 hover:text-amber-700"
            >
              View all projects &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* Why halfbaked */}
      <section className="px-6 py-20">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-center text-2xl font-bold text-stone-900">
            Why halfbaked?
          </h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {[
              {
                title: "Start at 40%, not 0%",
                desc: "Every project here has real code, real architecture decisions, and real momentum. You're not starting from a blank terminal.",
              },
              {
                title: "Radically honest listings",
                desc: "No hand-waving. Every listing shows exactly what works, what doesn't, and why the seller walked away. You know what you're buying.",
              },
              {
                title: "Prices from $5 to $5,000",
                desc: "A napkin sketch costs coffee money. A near-complete SaaS costs less than a week of freelance work. The arbitrage is real.",
              },
              {
                title: "Safe transactions",
                desc: "Payment is held in escrow until assets are transferred. Even at $50, you deserve protection.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-stone-200 bg-white p-6"
              >
                <h3 className="text-base font-semibold text-stone-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-500">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-stone-200 bg-white px-6 py-20">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-2xl font-bold text-stone-900">
            Got something half-baked?
          </h2>
          <p className="mt-3 text-stone-500">
            That project you haven&apos;t touched in months? Someone out there
            wants to finish it. List it for free and see what happens.
          </p>
          <Link
            href="/sell"
            className="mt-6 inline-block rounded-lg bg-amber-500 px-8 py-3 text-sm font-semibold text-white transition-colors hover:bg-amber-600"
          >
            List Your Project
          </Link>
        </div>
      </section>
    </>
  );
}

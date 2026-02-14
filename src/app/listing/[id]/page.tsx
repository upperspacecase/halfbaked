import Link from "next/link";
import { notFound } from "next/navigation";
import { listings } from "@/lib/data";
import { DonenessMeter } from "@/components/DonenessMeter";

function formatPrice(price: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
  }).format(price);
}

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function generateStaticParams() {
  return listings.map((listing) => ({
    id: listing.id,
  }));
}

export default async function ListingPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const listing = listings.find((l) => l.id === id);

  if (!listing) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-4xl px-6 py-10">
      {/* Breadcrumb */}
      <nav className="mb-6 flex items-center gap-2 text-sm text-stone-400">
        <Link href="/browse" className="hover:text-stone-600">
          Browse
        </Link>
        <span>/</span>
        <span className="text-stone-600">{listing.name}</span>
      </nav>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Main content */}
        <div className="lg:col-span-2 space-y-8">
          {/* Header */}
          <div>
            <div className="flex items-center gap-2">
              <span className="rounded-md bg-stone-100 px-2 py-0.5 text-xs font-medium text-stone-500">
                {listing.category}
              </span>
              {listing.stars && (
                <span className="flex items-center gap-0.5 text-xs text-stone-400">
                  <svg
                    className="h-3.5 w-3.5"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                  {listing.stars} stars
                </span>
              )}
            </div>
            <h1 className="mt-2 text-3xl font-bold text-stone-900">
              {listing.name}
            </h1>
            <p className="mt-2 text-lg text-stone-500">{listing.tagline}</p>
          </div>

          {/* Doneness */}
          <div className="rounded-xl border border-stone-200 bg-white p-5">
            <DonenessMeter level={listing.doneness} />
          </div>

          {/* Description */}
          <div>
            <h2 className="text-lg font-semibold text-stone-900">About</h2>
            <p className="mt-3 text-sm leading-relaxed text-stone-600">
              {listing.description}
            </p>
          </div>

          {/* What works / What doesn't */}
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-5">
              <h3 className="flex items-center gap-2 text-sm font-semibold text-emerald-700">
                <svg
                  className="h-4 w-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M5 13l4 4L19 7"
                  />
                </svg>
                What works
              </h3>
              <ul className="mt-3 space-y-2">
                {listing.works.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-sm text-emerald-800"
                  >
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-emerald-500" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-red-200 bg-red-50/50 p-5">
              <h3 className="flex items-center gap-2 text-sm font-semibold text-red-700">
                <svg
                  className="h-4 w-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
                What doesn&apos;t
              </h3>
              <ul className="mt-3 space-y-2">
                {listing.doesntWork.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-sm text-red-800"
                  >
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-red-500" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Why I stopped */}
          <div className="rounded-xl border border-stone-200 bg-white p-5">
            <h3 className="text-sm font-semibold text-stone-900">
              Why I stopped
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-stone-600 italic">
              &ldquo;{listing.whyStopped}&rdquo;
            </p>
          </div>

          {/* Tech stack */}
          <div>
            <h3 className="text-sm font-semibold text-stone-900">
              Tech stack
            </h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {listing.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-stone-200 bg-white px-3 py-1.5 text-sm font-mono font-medium text-stone-700"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Assets included */}
          <div>
            <h3 className="text-sm font-semibold text-stone-900">
              Assets included
            </h3>
            <ul className="mt-3 space-y-2">
              {listing.assetsIncluded.map((asset) => (
                <li
                  key={asset}
                  className="flex items-center gap-2 text-sm text-stone-600"
                >
                  <svg
                    className="h-4 w-4 shrink-0 text-amber-500"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  {asset}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-1">
          <div className="sticky top-24 space-y-5">
            {/* Price card */}
            <div className="rounded-xl border border-stone-200 bg-white p-5">
              <div className="text-3xl font-bold text-stone-900">
                {formatPrice(listing.price)}
              </div>
              <p className="mt-1 text-xs text-stone-400">
                One-time purchase &middot; Escrow protected
              </p>
              <button className="mt-4 w-full rounded-lg bg-amber-500 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-amber-600">
                Buy This Project
              </button>
              <button className="mt-2 w-full rounded-lg border border-stone-200 bg-white px-4 py-3 text-sm font-medium text-stone-700 transition-colors hover:bg-stone-50">
                Message Seller
              </button>
            </div>

            {/* Seller info */}
            <div className="rounded-xl border border-stone-200 bg-white p-5">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-stone-400">
                Seller
              </h4>
              <div className="mt-3 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-stone-200 text-sm font-semibold text-stone-600">
                  {listing.seller.initials}
                </div>
                <div>
                  <div className="text-sm font-medium text-stone-900">
                    {listing.seller.name}
                  </div>
                  <div className="text-xs text-stone-400">
                    Listed {formatDate(listing.createdAt)}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

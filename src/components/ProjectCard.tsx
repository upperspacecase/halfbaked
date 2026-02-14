import Link from "next/link";
import { Listing } from "@/lib/data";
import { DonenessBadge } from "./DonenessMeter";

function formatPrice(price: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
  }).format(price);
}

export default function ProjectCard({ listing }: { listing: Listing }) {
  return (
    <Link href={`/listing/${listing.id}`} className="group block">
      <article className="h-full rounded-xl border border-stone-200 bg-white p-5 transition-all duration-200 hover:border-stone-300 hover:shadow-md">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <span className="rounded-md bg-stone-100 px-2 py-0.5 text-[11px] font-medium text-stone-500">
                {listing.category}
              </span>
              {listing.stars && (
                <span className="flex items-center gap-0.5 text-[11px] text-stone-400">
                  <svg
                    className="h-3 w-3"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                  {listing.stars}
                </span>
              )}
            </div>
            <h3 className="mt-2 text-base font-semibold text-stone-900 group-hover:text-amber-600">
              {listing.name}
            </h3>
          </div>
          <span className="shrink-0 text-lg font-bold text-stone-900">
            {formatPrice(listing.price)}
          </span>
        </div>

        <p className="mt-1.5 line-clamp-2 text-sm text-stone-500">
          {listing.tagline}
        </p>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {listing.techStack.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="rounded-md bg-stone-100 px-2 py-0.5 text-[11px] font-mono font-medium text-stone-600"
            >
              {tech}
            </span>
          ))}
          {listing.techStack.length > 4 && (
            <span className="rounded-md bg-stone-100 px-2 py-0.5 text-[11px] font-mono text-stone-400">
              +{listing.techStack.length - 4}
            </span>
          )}
        </div>

        <div className="mt-4 flex items-center justify-between">
          <DonenessBadge level={listing.doneness} />
          <div className="flex items-center gap-2">
            <div className="flex h-6 w-6 items-center justify-center rounded-full bg-stone-200 text-[10px] font-medium text-stone-600">
              {listing.seller.initials}
            </div>
            <span className="text-xs text-stone-400">
              {listing.seller.name}
            </span>
          </div>
        </div>
      </article>
    </Link>
  );
}

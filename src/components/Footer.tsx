import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-stone-200 bg-stone-50">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <span className="text-lg font-bold tracking-tight text-stone-900">
              half<span className="text-amber-500">baked</span>
            </span>
            <p className="mt-2 max-w-xs text-sm text-stone-500">
              The marketplace for projects that never shipped. Buy and sell
              unfinished apps, side projects, and MVPs.
            </p>
          </div>

          <div className="flex gap-16">
            <div>
              <h4 className="text-sm font-semibold text-stone-900">
                Marketplace
              </h4>
              <ul className="mt-3 space-y-2">
                <li>
                  <Link
                    href="/browse"
                    className="text-sm text-stone-500 hover:text-stone-700"
                  >
                    Browse Projects
                  </Link>
                </li>
                <li>
                  <Link
                    href="/sell"
                    className="text-sm text-stone-500 hover:text-stone-700"
                  >
                    List a Project
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-stone-900">Company</h4>
              <ul className="mt-3 space-y-2">
                <li>
                  <Link
                    href="#"
                    className="text-sm text-stone-500 hover:text-stone-700"
                  >
                    About
                  </Link>
                </li>
                <li>
                  <Link
                    href="#"
                    className="text-sm text-stone-500 hover:text-stone-700"
                  >
                    Blog
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-stone-200 pt-6 text-center text-xs text-stone-400">
          halfbaked &mdash; where dead projects find new life
        </div>
      </div>
    </footer>
  );
}

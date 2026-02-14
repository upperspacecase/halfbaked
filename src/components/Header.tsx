import Link from "next/link";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-stone-200 bg-stone-50/80 backdrop-blur-sm">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-2">
          <span className="text-xl font-bold tracking-tight text-stone-900">
            half<span className="text-amber-500">baked</span>
          </span>
        </Link>

        <div className="flex items-center gap-8">
          <Link
            href="/browse"
            className="text-sm font-medium text-stone-600 transition-colors hover:text-stone-900"
          >
            Browse
          </Link>
          <Link
            href="/sell"
            className="rounded-lg bg-stone-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-stone-800"
          >
            List a Project
          </Link>
        </div>
      </nav>
    </header>
  );
}

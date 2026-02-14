"use client";

import { useState } from "react";
import { CATEGORIES, DONENESS_LEVELS, TECH_STACKS } from "@/lib/data";
import type { Category, DonenessLevel } from "@/lib/data";

export default function SellPage() {
  const [doneness, setDoneness] = useState<DonenessLevel | "">("");
  const [category, setCategory] = useState<Category | "">("");
  const [selectedTech, setSelectedTech] = useState<string[]>([]);
  const [works, setWorks] = useState<string[]>([""]);
  const [doesntWork, setDoesntWork] = useState<string[]>([""]);
  const [assets, setAssets] = useState<string[]>([""]);
  const [submitted, setSubmitted] = useState(false);

  function addToList(
    list: string[],
    setList: (l: string[]) => void
  ) {
    setList([...list, ""]);
  }

  function updateList(
    list: string[],
    setList: (l: string[]) => void,
    index: number,
    value: string
  ) {
    const updated = [...list];
    updated[index] = value;
    setList(updated);
  }

  function removeFromList(
    list: string[],
    setList: (l: string[]) => void,
    index: number
  ) {
    if (list.length <= 1) return;
    setList(list.filter((_, i) => i !== index));
  }

  function toggleTech(tech: string) {
    setSelectedTech((prev) =>
      prev.includes(tech) ? prev.filter((t) => t !== tech) : [...prev, tech]
    );
  }

  if (submitted) {
    return (
      <div className="mx-auto max-w-2xl px-6 py-20 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100">
          <svg
            className="h-8 w-8 text-emerald-600"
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
        </div>
        <h1 className="mt-6 text-2xl font-bold text-stone-900">
          Your project has been listed
        </h1>
        <p className="mt-2 text-stone-500">
          We&apos;ll review it and make it live within 24 hours. You&apos;ll get
          an email when someone&apos;s interested.
        </p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl px-6 py-10">
      <div className="mb-10">
        <h1 className="text-2xl font-bold text-stone-900">
          List your project
        </h1>
        <p className="mt-1 text-sm text-stone-500">
          Be honest about what&apos;s there and what&apos;s not. Buyers
          appreciate transparency more than a sales pitch.
        </p>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          setSubmitted(true);
        }}
        className="space-y-8"
      >
        {/* Basics */}
        <section className="space-y-4">
          <h2 className="text-lg font-semibold text-stone-900">The basics</h2>

          <div>
            <label className="block text-sm font-medium text-stone-700">
              Project name
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Splitwise for Roommates"
              className="mt-1 w-full rounded-lg border border-stone-200 bg-white px-3 py-2.5 text-sm text-stone-900 placeholder-stone-400 outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-100"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-stone-700">
              Tagline
            </label>
            <input
              type="text"
              required
              placeholder="One line that explains what this does"
              className="mt-1 w-full rounded-lg border border-stone-200 bg-white px-3 py-2.5 text-sm text-stone-900 placeholder-stone-400 outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-100"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-stone-700">
              Description
            </label>
            <textarea
              required
              rows={4}
              placeholder="Tell the story. What were you trying to build? How far did you get? What's the architecture look like?"
              className="mt-1 w-full rounded-lg border border-stone-200 bg-white px-3 py-2.5 text-sm text-stone-900 placeholder-stone-400 outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-100"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-stone-700">
                Category
              </label>
              <select
                required
                value={category}
                onChange={(e) => setCategory(e.target.value as Category)}
                className="mt-1 w-full rounded-lg border border-stone-200 bg-white px-3 py-2.5 text-sm text-stone-700 outline-none focus:border-amber-400"
              >
                <option value="" disabled>
                  Select a category
                </option>
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-stone-700">
                Price ($)
              </label>
              <input
                type="number"
                required
                min={5}
                max={10000}
                placeholder="e.g. 500"
                className="mt-1 w-full rounded-lg border border-stone-200 bg-white px-3 py-2.5 text-sm text-stone-900 placeholder-stone-400 outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-100"
              />
            </div>
          </div>
        </section>

        {/* Doneness */}
        <section className="space-y-4">
          <div>
            <h2 className="text-lg font-semibold text-stone-900">
              How done is it?
            </h2>
            <p className="mt-1 text-xs text-stone-400">
              Be honest. Buyers will appreciate it.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {DONENESS_LEVELS.map((level) => (
              <button
                key={level}
                type="button"
                onClick={() => setDoneness(level)}
                className={`rounded-lg border px-3 py-2.5 text-sm font-medium transition-colors ${
                  doneness === level
                    ? "border-amber-400 bg-amber-50 text-amber-700"
                    : "border-stone-200 bg-white text-stone-600 hover:border-stone-300"
                }`}
              >
                {level}
              </button>
            ))}
          </div>
        </section>

        {/* Tech stack */}
        <section className="space-y-4">
          <div>
            <h2 className="text-lg font-semibold text-stone-900">
              Tech stack
            </h2>
            <p className="mt-1 text-xs text-stone-400">
              Select all that apply so the right buyers can find this.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {TECH_STACKS.map((tech) => (
              <button
                key={tech}
                type="button"
                onClick={() => toggleTech(tech)}
                className={`rounded-lg border px-3 py-1.5 text-sm font-mono transition-colors ${
                  selectedTech.includes(tech)
                    ? "border-amber-400 bg-amber-50 text-amber-700"
                    : "border-stone-200 bg-white text-stone-600 hover:border-stone-300"
                }`}
              >
                {tech}
              </button>
            ))}
          </div>
        </section>

        {/* What works / What doesn't */}
        <section className="space-y-6">
          <div>
            <h2 className="text-lg font-semibold text-stone-900">
              What works &amp; what doesn&apos;t
            </h2>
            <p className="mt-1 text-xs text-stone-400">
              This is the most important part. Be specific.
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium text-emerald-700">
              What works
            </label>
            <div className="mt-2 space-y-2">
              {works.map((item, i) => (
                <div key={i} className="flex gap-2">
                  <input
                    type="text"
                    value={item}
                    onChange={(e) =>
                      updateList(works, setWorks, i, e.target.value)
                    }
                    placeholder="e.g. User authentication with Google OAuth"
                    className="flex-1 rounded-lg border border-stone-200 bg-white px-3 py-2 text-sm text-stone-900 placeholder-stone-400 outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100"
                  />
                  {works.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeFromList(works, setWorks, i)}
                      className="px-2 text-stone-400 hover:text-stone-600"
                    >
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
                    </button>
                  )}
                </div>
              ))}
              <button
                type="button"
                onClick={() => addToList(works, setWorks)}
                className="text-xs font-medium text-emerald-600 hover:text-emerald-700"
              >
                + Add another
              </button>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-red-700">
              What doesn&apos;t work
            </label>
            <div className="mt-2 space-y-2">
              {doesntWork.map((item, i) => (
                <div key={i} className="flex gap-2">
                  <input
                    type="text"
                    value={item}
                    onChange={(e) =>
                      updateList(doesntWork, setDoesntWork, i, e.target.value)
                    }
                    placeholder="e.g. Payment integration (started but not connected)"
                    className="flex-1 rounded-lg border border-stone-200 bg-white px-3 py-2 text-sm text-stone-900 placeholder-stone-400 outline-none focus:border-red-400 focus:ring-2 focus:ring-red-100"
                  />
                  {doesntWork.length > 1 && (
                    <button
                      type="button"
                      onClick={() =>
                        removeFromList(doesntWork, setDoesntWork, i)
                      }
                      className="px-2 text-stone-400 hover:text-stone-600"
                    >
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
                    </button>
                  )}
                </div>
              ))}
              <button
                type="button"
                onClick={() => addToList(doesntWork, setDoesntWork)}
                className="text-xs font-medium text-red-600 hover:text-red-700"
              >
                + Add another
              </button>
            </div>
          </div>
        </section>

        {/* Why I stopped */}
        <section className="space-y-4">
          <div>
            <h2 className="text-lg font-semibold text-stone-900">
              Why did you stop?
            </h2>
            <p className="mt-1 text-xs text-stone-400">
              This is surprisingly useful signal for buyers. No judgment.
            </p>
          </div>

          <textarea
            rows={3}
            placeholder="e.g. Got a full-time job and lost the weekend time. The idea is solid, I just can't dedicate the hours."
            className="w-full rounded-lg border border-stone-200 bg-white px-3 py-2.5 text-sm text-stone-900 placeholder-stone-400 outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-100"
          />
        </section>

        {/* Assets included */}
        <section className="space-y-4">
          <div>
            <h2 className="text-lg font-semibold text-stone-900">
              What&apos;s included in the sale?
            </h2>
            <p className="mt-1 text-xs text-stone-400">
              Code repo, domain, designs, user list, social accounts, docs, etc.
            </p>
          </div>

          <div className="space-y-2">
            {assets.map((item, i) => (
              <div key={i} className="flex gap-2">
                <input
                  type="text"
                  value={item}
                  onChange={(e) =>
                    updateList(assets, setAssets, i, e.target.value)
                  }
                  placeholder="e.g. Full source code (GitHub repo)"
                  className="flex-1 rounded-lg border border-stone-200 bg-white px-3 py-2 text-sm text-stone-900 placeholder-stone-400 outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-100"
                />
                {assets.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeFromList(assets, setAssets, i)}
                    className="px-2 text-stone-400 hover:text-stone-600"
                  >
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
                  </button>
                )}
              </div>
            ))}
            <button
              type="button"
              onClick={() => addToList(assets, setAssets)}
              className="text-xs font-medium text-amber-600 hover:text-amber-700"
            >
              + Add another
            </button>
          </div>
        </section>

        {/* Repo link */}
        <section className="space-y-4">
          <div>
            <h2 className="text-lg font-semibold text-stone-900">
              Repository link
            </h2>
            <p className="mt-1 text-xs text-stone-400">
              Optional. If it&apos;s public, buyers can peek before purchasing. If
              private, they&apos;ll get access after payment.
            </p>
          </div>

          <input
            type="url"
            placeholder="https://github.com/you/your-project"
            className="w-full rounded-lg border border-stone-200 bg-white px-3 py-2.5 text-sm text-stone-900 placeholder-stone-400 outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-100"
          />
        </section>

        {/* Submit */}
        <div className="border-t border-stone-200 pt-8">
          <button
            type="submit"
            className="w-full rounded-lg bg-amber-500 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-amber-600 sm:w-auto"
          >
            List Project for Free
          </button>
          <p className="mt-2 text-xs text-stone-400">
            No listing fees. We take a small cut only when you sell (10% under
            $500, 8% above).
          </p>
        </div>
      </form>
    </div>
  );
}

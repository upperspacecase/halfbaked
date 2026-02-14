"use client";

import { useState, useMemo } from "react";
import ProjectCard from "@/components/ProjectCard";
import {
  listings,
  CATEGORIES,
  DONENESS_LEVELS,
  type Category,
  type DonenessLevel,
} from "@/lib/data";

type SortOption = "newest" | "price-asc" | "price-desc" | "most-complete";

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "most-complete", label: "Most Complete" },
];

const ALL_TECH = Array.from(
  new Set(listings.flatMap((l) => l.techStack))
).sort();

export default function BrowsePage() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<Category | "All">(
    "All"
  );
  const [selectedDoneness, setSelectedDoneness] = useState<
    DonenessLevel | "All"
  >("All");
  const [selectedTech, setSelectedTech] = useState<string | "All">("All");
  const [sort, setSort] = useState<SortOption>("newest");

  const filtered = useMemo(() => {
    let result = [...listings];

    if (search) {
      const q = search.toLowerCase();
      result = result.filter(
        (l) =>
          l.name.toLowerCase().includes(q) ||
          l.tagline.toLowerCase().includes(q) ||
          l.techStack.some((t) => t.toLowerCase().includes(q))
      );
    }

    if (selectedCategory !== "All") {
      result = result.filter((l) => l.category === selectedCategory);
    }

    if (selectedDoneness !== "All") {
      result = result.filter((l) => l.doneness === selectedDoneness);
    }

    if (selectedTech !== "All") {
      result = result.filter((l) => l.techStack.includes(selectedTech));
    }

    switch (sort) {
      case "newest":
        result.sort(
          (a, b) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
        break;
      case "price-asc":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        result.sort((a, b) => b.price - a.price);
        break;
      case "most-complete":
        result.sort(
          (a, b) =>
            DONENESS_LEVELS.indexOf(b.doneness) -
            DONENESS_LEVELS.indexOf(a.doneness)
        );
        break;
    }

    return result;
  }, [search, selectedCategory, selectedDoneness, selectedTech, sort]);

  const hasFilters =
    selectedCategory !== "All" ||
    selectedDoneness !== "All" ||
    selectedTech !== "All" ||
    search !== "";

  return (
    <div className="mx-auto max-w-6xl px-6 py-10">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-stone-900">Browse projects</h1>
        <p className="mt-1 text-sm text-stone-500">
          {listings.length} half-baked projects looking for a new home
        </p>
      </div>

      {/* Filters */}
      <div className="mb-8 space-y-4">
        {/* Search */}
        <div className="relative">
          <svg
            className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
          <input
            type="text"
            placeholder="Search by name, tech stack, or keyword..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-lg border border-stone-200 bg-white py-2.5 pl-10 pr-4 text-sm text-stone-900 placeholder-stone-400 outline-none transition-colors focus:border-amber-400 focus:ring-2 focus:ring-amber-100"
          />
        </div>

        {/* Filter row */}
        <div className="flex flex-wrap items-center gap-3">
          <select
            value={selectedCategory}
            onChange={(e) =>
              setSelectedCategory(e.target.value as Category | "All")
            }
            className="rounded-lg border border-stone-200 bg-white px-3 py-2 text-sm text-stone-700 outline-none focus:border-amber-400"
          >
            <option value="All">All Categories</option>
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>

          <select
            value={selectedDoneness}
            onChange={(e) =>
              setSelectedDoneness(e.target.value as DonenessLevel | "All")
            }
            className="rounded-lg border border-stone-200 bg-white px-3 py-2 text-sm text-stone-700 outline-none focus:border-amber-400"
          >
            <option value="All">Any Doneness</option>
            {DONENESS_LEVELS.map((level) => (
              <option key={level} value={level}>
                {level}
              </option>
            ))}
          </select>

          <select
            value={selectedTech}
            onChange={(e) => setSelectedTech(e.target.value)}
            className="rounded-lg border border-stone-200 bg-white px-3 py-2 text-sm text-stone-700 outline-none focus:border-amber-400"
          >
            <option value="All">Any Tech Stack</option>
            {ALL_TECH.map((tech) => (
              <option key={tech} value={tech}>
                {tech}
              </option>
            ))}
          </select>

          <div className="ml-auto">
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortOption)}
              className="rounded-lg border border-stone-200 bg-white px-3 py-2 text-sm text-stone-700 outline-none focus:border-amber-400"
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {hasFilters && (
          <button
            onClick={() => {
              setSearch("");
              setSelectedCategory("All");
              setSelectedDoneness("All");
              setSelectedTech("All");
            }}
            className="text-xs font-medium text-amber-600 hover:text-amber-700"
          >
            Clear all filters
          </button>
        )}
      </div>

      {/* Results */}
      {filtered.length > 0 ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((listing) => (
            <ProjectCard key={listing.id} listing={listing} />
          ))}
        </div>
      ) : (
        <div className="py-20 text-center">
          <p className="text-lg font-medium text-stone-400">
            No projects match your filters
          </p>
          <p className="mt-1 text-sm text-stone-400">
            Try broadening your search or clearing some filters.
          </p>
        </div>
      )}
    </div>
  );
}

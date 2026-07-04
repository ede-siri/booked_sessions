"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { GENRES, MOODS, CITIES, POPULARITY_TIER_LABELS } from "@/lib/constants";
import type { PopularityTier } from "@/types/database";
import { trackEvent } from "@/lib/analytics";

export function SearchFilters() {
  const router = useRouter();
  const searchParams = useSearchParams();

  function updateFilter(key: string, value: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    trackEvent("filter_used", { filter: key, value });
    router.push(`/search?${params.toString()}`);
  }

  const selectClass =
    "rounded-lg border border-border bg-surface px-3 py-2 text-sm text-foreground focus:border-accent/50 focus:outline-none";

  return (
    <div className="flex flex-wrap gap-3">
      <select
        className={selectClass}
        value={searchParams.get("genre") ?? ""}
        onChange={(e) => updateFilter("genre", e.target.value)}
      >
        <option value="">All genres</option>
        {GENRES.map((g) => (
          <option key={g} value={g}>{g}</option>
        ))}
      </select>

      <select
        className={selectClass}
        value={searchParams.get("city") ?? ""}
        onChange={(e) => updateFilter("city", e.target.value)}
      >
        <option value="">All cities</option>
        {CITIES.map((c) => (
          <option key={c} value={c}>{c}</option>
        ))}
      </select>

      <select
        className={selectClass}
        value={searchParams.get("mood") ?? ""}
        onChange={(e) => updateFilter("mood", e.target.value)}
      >
        <option value="">All moods</option>
        {MOODS.map((m) => (
          <option key={m} value={m}>{m}</option>
        ))}
      </select>

      <select
        className={selectClass}
        value={searchParams.get("popularity_tier") ?? ""}
        onChange={(e) => updateFilter("popularity_tier", e.target.value)}
      >
        <option value="">All popularity</option>
        {(Object.entries(POPULARITY_TIER_LABELS) as [PopularityTier, string][]).map(
          ([value, label]) => (
            <option key={value} value={value}>{label}</option>
          ),
        )}
      </select>
    </div>
  );
}

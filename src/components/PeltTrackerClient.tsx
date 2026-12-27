"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Check, RotateCcw, Search } from "lucide-react";
import { RDR2_PELTS, type PeltCategory } from "@/lib/rdr2-data";
import { trackGoal } from "@/components/AnalyticsEvents";

const STORAGE_KEY = "rdr2_pelts_v1";

export function PeltTrackerClient() {
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [category, setCategory] = useState<"All" | PeltCategory>("Satchel");
  const [query, setQuery] = useState("");
  const [hydrated, setHydrated] = useState(false);

  const ledger = useRef<HTMLDetailsElement>(null);
  const [temporary, setTemporary] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      const stored = raw && JSON.parse(raw);
      if (stored && typeof stored === "object") setChecked(stored);
    } catch {
      setTemporary(true);
    }
    if (ledger.current) ledger.current.open = window.matchMedia("(min-width: 768px)").matches;
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(checked));
    } catch {
      setTemporary(true);
    }
  }, [checked, hydrated]);

  const toggle = (id: string) => {
    setChecked((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      if (next[id]) trackGoal("pelt_checked");
      return next;
    });
  };

  const reset = () => {
    if (window.confirm("Clear all hunting progress across all categories?")) setChecked({});
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return RDR2_PELTS.filter((entry) => {
      if (category !== "All" && entry.category !== category) return false;
      if (!q) return true;
      return (
        entry.animal.toLowerCase().includes(q) ||
        entry.item.toLowerCase().includes(q) ||
        entry.group.toLowerCase().includes(q) ||
        entry.weapon.toLowerCase().includes(q)
      );
    });
  }, [category, query]);

  const satchelEntries = RDR2_PELTS.filter((p) => p.category === "Satchel");
  const satchelDone = satchelEntries.filter((p) => checked[p.id]).length;
  const pct = Math.round((satchelDone / satchelEntries.length) * 100);

  const remainingByAnimal = useMemo(() => {
    const map = new Map<string, number>();
    for (const entry of RDR2_PELTS) {
      if (category !== "All" && entry.category !== category) continue;
      if (checked[entry.id]) continue;
      map.set(entry.animal, (map.get(entry.animal) ?? 0) + entry.qty);
    }
    return Array.from(map.entries()).sort((a, b) => b[1] - a[1]);
  }, [category, checked]);

  return (
    <section
      className="space-y-5 rounded-2xl border p-4 sm:p-6"
      style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}
    >
      <div className="progress flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-lg font-semibold" style={{ color: "var(--ap-text)" }}>
            Satchels · {satchelDone} / {satchelEntries.length} ({pct}%)
          </p>
          <p className="text-xs" style={{ color: "var(--ap-muted)" }}>
            {temporary ? "Storage unavailable. Progress may be lost on reload." : "Saved on this device"}
          </p>
        </div>
        <button
          type="button"
          data-track="reset_pelts"
          onClick={reset}
          disabled={!Object.values(checked).some(Boolean)}
          className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-opacity hover:opacity-80"
          style={{ borderColor: "var(--ap-border)", color: "var(--ap-text)" }}
        >
          <RotateCcw className="h-3.5 w-3.5" /> Reset
        </button>
      </div>

      <div className="h-2 w-full overflow-hidden rounded-full" style={{ backgroundColor: "var(--ap-recessed)" }}>
        <div
          className="h-full transition-all duration-200"
          style={{ width: `${pct}%`, backgroundColor: "var(--ap-accent)" }}
        />
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-1.5">
          {(["Satchel", "Camp", "Trapper", "All"] as const).map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                data-track={`filter_${cat.toLowerCase()}`}
                aria-pressed={active}
                onClick={() => { setCategory(cat); setQuery(""); }}
                className="rounded-full border px-3 py-1.5 text-xs font-semibold transition-opacity hover:opacity-85"
                style={{
                  backgroundColor: active ? "var(--ap-accent)" : "var(--ap-recessed)",
                  borderColor: active ? "var(--ap-accent)" : "var(--ap-border)",
                  color: active ? "#fff" : "var(--ap-text)",
                }}
              >
                {cat === "Satchel" ? "Satchels (21)" : cat}
              </button>
            );
          })}
        </div>

        <label
          className="flex h-9 w-full items-center gap-2 rounded-lg border px-3 sm:w-56"
          style={{ backgroundColor: "var(--ap-recessed)", borderColor: "var(--ap-border)" }}
        >
          <Search className="h-3.5 w-3.5 shrink-0" style={{ color: "var(--ap-muted)" }} />
          <input
            type="search"
            value={query}
            data-track="search_pelts"
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Filter by animal or weapon"
            placeholder="Animal or weapon"
            className="w-full min-w-0 bg-transparent text-xs outline-none"
            style={{ color: "var(--ap-text)" }}
          />
        </label>
      </div>

      <div className="journal">
        <details className="ledger" ref={ledger}>
          <summary aria-live="polite">
            {remainingByAnimal.reduce((total, [, qty]) => total + qty, 0)} left to hunt · {category}
          </summary>
          <div
            className="rounded-xl border p-3.5 space-y-2"
            style={{ backgroundColor: "var(--ap-recessed)", borderColor: "var(--ap-border)" }}
          >

            {remainingByAnimal.length === 0 && <p>Everything collected.</p>}
            <div className="flex flex-wrap gap-1.5">
              {remainingByAnimal.map(([animal, count]) => (
                <button type="button"
                  aria-pressed={query === animal}
                  onClick={() => setQuery(query === animal ? "" : animal)}
                  key={animal}
                  className="rounded-md border px-2 py-0.5 text-xs"
                  style={{ borderColor: "var(--ap-border)", color: "var(--ap-muted)" }}
                >
                  {count}× {animal}
                </button>
              ))}
            </div>
          </div>
        </details>
        <div className="grid gap-2">
          {query && <button type="button" className="clear-search" onClick={() => setQuery("")}>
            {filtered.length || "No"} matches · Clear search ×
          </button>}
          {filtered.map((entry) => {
            const isDone = !!checked[entry.id];
            return (
              <button
                key={entry.id}
                type="button"
                data-track={`toggle_${entry.category.toLowerCase()}`}
                onClick={() => toggle(entry.id)}
                aria-pressed={isDone}
                className="flex w-full items-start gap-3 rounded-xl border p-3 text-left transition-colors"
                style={{
                  backgroundColor: "var(--ap-recessed)",
                  borderColor: isDone ? "var(--ap-accent)" : "var(--ap-border)",
                  opacity: isDone ? 0.72 : 1,
                }}
              >
                <span
                  className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border"
                  style={{
                    backgroundColor: isDone ? "var(--ap-accent)" : "transparent",
                    borderColor: isDone ? "var(--ap-accent)" : "var(--ap-border)",
                    color: "#fff",
                  }}
                >
                  {isDone && <Check className="h-3.5 w-3.5" />}
                </span>
                <span className="min-w-0 flex-1 space-y-0.5">
                  <span
                    className={`block text-sm font-semibold ${isDone ? "line-through" : ""}`}
                    style={{ color: "var(--ap-text)" }}
                  >
                    {entry.qty}× {entry.item}
                  </span>
                  <span className="block text-xs" style={{ color: "var(--ap-muted)" }}>
                    {entry.group} · Weapon: {entry.weapon} · {entry.location}
                  </span>
                  {entry.tip && (
                    <span className="block text-xs font-medium" style={{ color: "var(--ap-accent)" }}>
                      {entry.tip}
                    </span>
                  )}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

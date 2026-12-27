"use client";

import { useEffect, useMemo, useState } from "react";
import { Check, RotateCcw } from "lucide-react";

const STORAGE_KEY = "rdr2_missables_v1";

type ChapterFilter = "All" | "Ch.2" | "Ch.3" | "Ch.4" | "Ch.6";

const MISSABLES = [
  { id: "m-t-poor", title: "Give to the Poor (Trophy)", chapter: "Ch.2", deadline: "End of Ch.4", detail: "Donate $250 of your own money to the camp tithing box (gang donations do not count)." },
  { id: "m-t-errand", title: "Errand Boy (Trophy)", chapter: "Ch.2", deadline: "End of Ch.4", detail: "Complete 5 camp item requests during daylight hours (8 AM–8 PM), e.g., Jack's Thimble, Pearson's Rabbit, Dutch's Pipe." },
  { id: "m-t-friends", title: "Friends With Benefits (Trophy)", chapter: "Ch.2", deadline: "End of Ch.4", detail: "Complete at least one companion activity in camp during Chapters 2, 3, and 4." },
  { id: "m-t-lend", title: "Lending a Hand (Trophy)", chapter: "Ch.6", deadline: "End of Ch.6", detail: "Complete all optional honor story missions across Chapters 2, 3, 4, and 6." },
  { id: "m-w-rolling", title: "Rare Rolling Block Rifle (Weapon)", chapter: "Ch.3", deadline: "During Mission", detail: "Only lootable during the Chapter 3 mission 'Magicians for Sport' while rescuing Trelawny." },
  { id: "m-w-shotgun", title: "Rare Shotgun (Weapon)", chapter: "Ch.2", deadline: "Anytime (1-chance)", detail: "Dropped by the Hermit at Manito Glade north of Annesburg—pick it up before leaving." },
  { id: "m-w-gunslingers", title: "Unique Gunslinger Revolvers", chapter: "Ch.2", deadline: "During Duels", detail: "Pick up Granger's, Flaco's, Midnight's, and Calloway's revolvers immediately after defeating each target." },
  { id: "m-c-pearson", title: "Pearson's Scout Jacket (Camp Request)", chapter: "Ch.2", deadline: "Before Ch.3", detail: "Trigger Pearson's rabbit request in Horseshoe Overlook around midday (low health core often helps)." },
  { id: "m-s-aberdeen", title: "Aberdeen Pig Farm Money Bank Trick", chapter: "Ch.6", deadline: "Late Ch.6", detail: "Save this stranger encounter until right before the final Chapter 6 mission to transfer Arthur's cash to John in the Epilogue." },
] as const;

export function MissablesChecklistClient() {
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [chapter, setChapter] = useState<ChapterFilter>("All");
  const [temporary, setTemporary] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      const stored = raw && JSON.parse(raw);
      if (stored && typeof stored === "object" && !Array.isArray(stored)) setChecked(stored);
    } catch { setTemporary(true); }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(checked)); } catch { setTemporary(true); }
  }, [checked, hydrated]);

  const filtered = useMemo(
    () => MISSABLES.filter((m) => chapter === "All" || m.chapter === chapter),
    [chapter]
  );
  const done = MISSABLES.filter((m) => checked[m.id]).length;
  const pct = Math.round((done / MISSABLES.length) * 100);

  return (
    <section className="space-y-4 rounded-2xl border p-4 sm:p-6" style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-base font-semibold" style={{ color: "var(--ap-text)" }}>
            Missables Progress: {done} / {MISSABLES.length} ({pct}%)
          </p>
          <p className="text-xs" style={{ color: "var(--ap-muted)" }}>{temporary ? "Storage unavailable. Changes may be lost on reload." : "Saved in this browser · No login required"}</p>
        </div>
        <button
          type="button"
          data-track="reset_missables"
          disabled={!hydrated || done === 0}
          onClick={() => {
            if (window.confirm("Clear all checked items across every chapter? This cannot be undone.")) {
              setChecked({});
            }
          }}
          className="disabled:opacity-50 inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium hover:opacity-80"
          style={{ borderColor: "var(--ap-border)", color: "var(--ap-text)" }}
        >
          <RotateCcw className="h-3.5 w-3.5" /> Reset
        </button>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {(["All", "Ch.2", "Ch.3", "Ch.4", "Ch.6"] as const).map((c) => {
          const active = chapter === c;
          return (
            <button
              key={c}
              type="button"
              data-track={`missable_filter_${c}`}
              aria-pressed={active}
              onClick={() => setChapter(c)}
              className="rounded-full border px-3 py-1 text-xs font-semibold"
              style={{
                backgroundColor: active ? "var(--ap-accent)" : "var(--ap-recessed)",
                borderColor: active ? "var(--ap-accent)" : "var(--ap-border)",
                color: active ? "var(--ap-bg)" : "var(--ap-text)",
              }}
            >
              {c}
            </button>
          );
        })}
      </div>

      <div className="grid gap-2">
        {filtered.map((item) => {
          const isDone = !!checked[item.id];
          return (
            <button
              key={item.id}
              type="button"
              data-track={`toggle_missable_${item.id}`}
              onClick={() => setChecked((prev) => ({ ...prev, [item.id]: !prev[item.id] }))}
              aria-pressed={isDone}
              className="flex w-full items-start gap-3 rounded-xl border p-3 text-left transition-opacity"
              style={{
                backgroundColor: "var(--ap-recessed)",
                borderColor: isDone ? "var(--ap-accent)" : "var(--ap-border)",
              }}
            >
              <span
                className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border"
                style={{
                  backgroundColor: isDone ? "var(--ap-accent)" : "transparent",
                  borderColor: isDone ? "var(--ap-accent)" : "var(--ap-border)",
                  color: "var(--ap-bg)",
                }}
              >
                {isDone && <Check className="h-3.5 w-3.5" />}
              </span>
              <span className="min-w-0 flex-1 space-y-0.5">
                <span className={`block text-sm font-semibold ${isDone ? "line-through" : ""}`} style={{ color: "var(--ap-text)" }}>
                  {item.title}
                </span>
                <span className="block text-xs" style={{ color: "var(--ap-muted)" }}>
                  {item.chapter} · Deadline: {item.deadline} — {item.detail}
                </span>
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}

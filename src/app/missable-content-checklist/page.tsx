import { pageMetadata } from "@/lib/page-metadata";
import { GuideContext } from "@/components/GuideContext";
import { GuideFaq } from "@/components/GuideFaq";
import { MissablesChecklistClient } from "@/components/MissablesChecklistClient";

export const metadata = pageMetadata("/missable-content-checklist", {
  title: "RDR2 Missable Trophies, Weapons & Camp Requests Checklist",
  description:
    "Spoiler-free interactive Red Dead Redemption 2 missables checklist by chapter: 4 missable trophies, Rare Rolling Block Rifle, camp requests, and the Aberdeen Pig Farm trick.",
});

const FAQS = [
  { q: "Can in-game 100% completion be permanently missed in RDR2?", a: "No. Standard 100% completion can always be finished in the Epilogue, but 4 specific trophies, several camp requests, and a handful of unique weapons are permanently missable after Chapters 4 or 6." },
  { q: "When is the deadline for the Errand Boy and Give to the Poor trophies?", a: "Both must be finished before the end of Chapter 4 while camp life and tithing box donations are still active." },
];

export default function MissablesPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-8 sm:px-6 sm:py-12">
      <h1 className="text-3xl font-bold tracking-tight" style={{ color: "var(--ap-text)" }}>
        RDR2 Missable Content &amp; Trophies Checklist
      </h1>
      <MissablesChecklistClient />
      <GuideContext path="/missable-content-checklist" />
      <GuideFaq items={FAQS} />
    </div>
  );
}

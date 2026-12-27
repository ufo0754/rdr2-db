"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

type Fields = Record<string, string | number>;

function send(event: string, path: string, fields: Fields = {}) {
  try {
    const w = window as Window & { gtag?: (...args: unknown[]) => void };
    w.gtag?.("event", event, {
      ...fields,
      page_path: path,
      page_location: window.location.origin + path,
    });
  } catch {
    // Analytics must never interrupt tool usage.
  }
}

export function trackGoal(event: "pelt_checked" | "system_xml_copied") {
  send(event, window.location.pathname);
}

function depth() {
  const height = Math.max(1, document.documentElement.scrollHeight);
  return Math.max(0, Math.min(100, Math.round((100 * (window.scrollY + window.innerHeight)) / height)));
}

export function AnalyticsEvents() {
  const path = usePathname() || "/";
  useEffect(() => {
    let start: number | null = document.hidden ? null : performance.now();
    let maximum = depth();
    let actions = 0;
    let last = "none";
    let started = false;
    let segment = 1;

    function scroll() {
      if (start !== null) maximum = Math.max(maximum, depth());
    }
    function finish(reason: "route_change" | "hidden" | "pagehide") {
      if (start === null) return;
      const duration = Math.max(0, Math.round(performance.now() - start));
      start = null;
      if (duration < 10 && !actions) return;
      send("page_activity_summary", path, {
        summary_reason: reason,
        segment_number: segment++,
        visible_ms: duration,
        max_scroll_pct: maximum,
        interactions_count: actions,
        last_action: last,
        transport_type: "beacon",
      });
    }
    function resume() {
      if (document.hidden || start !== null) return;
      start = performance.now();
      maximum = depth();
      actions = 0;
      last = "none";
    }
    function visibility() {
      if (document.hidden) finish("hidden");
      else resume();
    }
    function hide() {
      finish("pagehide");
    }
    function interact(el: Element, kind: string) {
      if (start === null) return;
      if (!started && el.hasAttribute("data-track")) {
        started = true;
        send("tool_start", path);
      }
      actions++;
      const label = el.getAttribute("data-track") || kind;
      last = label;
      send("tool_interaction", path, { element_type: kind, element_label: label, section: "main" });
    }
    function click(event: MouseEvent) {
      const target = event.target;
      if (!(target instanceof Element) || start === null) return;
      const btn = target.closest("button");
      if (btn) interact(btn, "button");
    }
    function change(event: Event) {
      const target = event.target;
      if (!(target instanceof Element) || start === null) return;
      if (target.matches("input, select")) interact(target, target.tagName.toLowerCase());
    }

    window.addEventListener("scroll", scroll, { passive: true });
    document.addEventListener("visibilitychange", visibility);
    window.addEventListener("pagehide", hide);
    document.addEventListener("click", click);
    document.addEventListener("change", change);
    return () => {
      finish("route_change");
      window.removeEventListener("scroll", scroll);
      document.removeEventListener("visibilitychange", visibility);
      window.removeEventListener("pagehide", hide);
      document.removeEventListener("click", click);
      document.removeEventListener("change", change);
    };
  }, [path]);

  return null;
}

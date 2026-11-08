"use client";

import * as React from "react";
import { usePathname } from "next/navigation";
import { animate, inView } from "framer-motion";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { EASE } from "@/lib/motion";

/**
 * Site-wide scroll choreography with Framer Motion, in one place.
 *
 * Every page heading, eyebrow, lead paragraph and `[data-fx]` block eases in as it
 * scrolls into view — blur-to-sharp, a short rise and a slight scale-up — with a
 * small stagger between siblings that enter together. Pages and CMS-written
 * content need no wrapper components: the layer finds them by selector, also when
 * they stream in late.
 *
 * Uses the individual `translate` / `scale` CSS properties, so it composes with the
 * transforms other effects already use (card tilt, gradient headings, Reveal).
 * Elements already on screen at load are left alone, and
 * visitors who prefer reduced motion get a plain fade and 10px rise (no blur or scale). Everything is cleaned up between routes.
 */
const SELECTOR = [
  "#main-content :is(h1, h2, h3, h4):not(.sr-only)",
  "#main-content .lux-eyebrow",
  "#main-content p.text-lead",
  "footer :is(h2, h3)",
  "[data-fx]",
].join(",");

export function MotionLayer() {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();

  React.useEffect(() => {
    const stops = new Set<() => void>();
    const waiting = new Set<HTMLElement>();
    const clear = (el: HTMLElement) => {
      el.style.removeProperty("opacity");
      el.style.removeProperty("translate");
      el.style.removeProperty("scale");
      el.style.removeProperty("filter");
      waiting.delete(el);
    };
    let batch = 0;
    let batchTimer = 0;

    const prepare = (root: ParentNode) => {
      root.querySelectorAll<HTMLElement>(SELECTOR).forEach((el) => {
        if (el.dataset.fxDone) return;
        el.dataset.fxDone = "1";
        // Skip anything a Reveal / RevealTitle wrapper is already animating.
        if (el.closest("[style*='opacity']")) return;
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.92 && rect.bottom > 0) return;

        el.style.opacity = "0";
        el.style.translate = reduceMotion ? "0 10px" : "0 22px";
        if (!reduceMotion) {
          el.style.scale = "0.97";
          el.style.filter = "blur(6px)";
        }

        waiting.add(el);
        const stop = inView(
          el,
          () => {
            if (!waiting.has(el)) return;
            const order = batch++;
            window.clearTimeout(batchTimer);
            batchTimer = window.setTimeout(() => (batch = 0), 120);
            const controls = animate(
              el,
              reduceMotion
                ? { opacity: 1, translate: "0 0" }
                : { opacity: 1, translate: "0 0", scale: 1, filter: "blur(0px)" },
              { duration: 0.7, delay: Math.min(order, 4) * 0.07, ease: EASE },
            );
            controls.then(() => clear(el));
          },
          { amount: 0.3 },
        );
        stops.add(stop);
      });
    };

    prepare(document);

    // Anything scrolled past before it could animate (fast scrolling, jump links) just appears.
    let scrollFrame = 0;
    const settleSkipped = () => {
      scrollFrame = 0;
      waiting.forEach((el) => {
        if (el.getBoundingClientRect().bottom < 0) clear(el);
      });
    };
    const onScroll = () => {
      if (!scrollFrame) scrollFrame = window.requestAnimationFrame(settleSkipped);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    let pending = 0;
    const observer = new MutationObserver(() => {
      window.cancelAnimationFrame(pending);
      pending = window.requestAnimationFrame(() => prepare(document));
    });
    const main = document.getElementById("main-content");
    if (main) observer.observe(main, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.cancelAnimationFrame(scrollFrame);
      window.cancelAnimationFrame(pending);
      window.clearTimeout(batchTimer);
      stops.forEach((stop) => stop());
      // Anything still waiting to be revealed goes back to normal so the next run can re-arm it.
      waiting.forEach(clear);
      document.querySelectorAll<HTMLElement>("[data-fx-done]").forEach((el) => {
        delete el.dataset.fxDone;
      });
    };
  }, [pathname, reduceMotion]);

  return null;
}

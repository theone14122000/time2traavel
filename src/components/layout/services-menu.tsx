"use client";

import * as React from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { OFFERINGS } from "@/lib/offerings";
import { EASE } from "@/lib/motion";
import { cn } from "@/lib/utils";

const PANEL_ID = "site-header-services-panel";
const CLOSE_DELAY_MS = 140;

/**
 * Desktop "Services" dropdown. The label itself still links to /services; hovering,
 * focusing or pressing the chevron opens the five core services. Escape closes it.
 */
export function ServicesMenu({
  active,
  className,
}: {
  active: boolean;
  /** Same trigger styling as the other primary nav links. */
  className: string;
}) {
  const reduceMotion = useReducedMotion();
  const [open, setOpen] = React.useState(false);
  const timer = React.useRef<ReturnType<typeof setTimeout> | null>(null);
  const root = React.useRef<HTMLDivElement | null>(null);

  const clear = () => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = null;
  };
  const show = () => {
    clear();
    setOpen(true);
  };
  const scheduleHide = () => {
    clear();
    timer.current = setTimeout(() => setOpen(false), CLOSE_DELAY_MS);
  };

  React.useEffect(() => clear, []);

  React.useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const onPointer = (event: PointerEvent) => {
      if (root.current && !root.current.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  return (
    <div
      ref={root}
      className="relative"
      onMouseEnter={show}
      onMouseLeave={scheduleHide}
      onFocus={show}
      onBlur={(event) => {
        const next = event.relatedTarget;
        if (!(next instanceof Node) || !event.currentTarget.contains(next)) setOpen(false);
      }}
    >
      <div className="flex items-center">
        <Link
          href="/services"
          aria-current={active ? "page" : undefined}
          className={cn(className, "pr-1")}
          onClick={() => setOpen(false)}
        >
          Services
          {active ? (
            <span aria-hidden="true" className="absolute inset-x-3.5 bottom-1 h-px bg-gold" />
          ) : null}
        </Link>
        <button
          type="button"
          aria-label="Show services menu"
          aria-expanded={open}
          aria-controls={PANEL_ID}
          onClick={() => setOpen((value) => !value)}
          className="-ml-1 flex size-7 items-center justify-center rounded-full text-ink/70 transition-colors hover:text-ink"
        >
          <ChevronDown
            aria-hidden="true"
            className={cn("size-3.5 transition-transform duration-200", open && "rotate-180")}
          />
        </button>
      </div>

      <AnimatePresence>
        {open ? (
          <div className="absolute left-1/2 top-full z-50 w-[min(26rem,calc(100dvw_-_3rem))] -translate-x-1/2 pt-2">
            <motion.div
              id={PANEL_ID}
              initial={reduceMotion ? false : { opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, transition: { duration: 0.15 } }}
              transition={{ duration: 0.22, ease: EASE }}
              className="rounded-2xl border border-line bg-paper p-3 shadow-hard-lg"
            >
              <p className="label-brutal px-2 pb-2 pt-1 text-ink-soft">Travel services</p>
              <ul className="grid gap-1">
                {OFFERINGS.map(({ slug, title, tagline, Icon }, index) => (
                  <motion.li
                    key={slug}
                    initial={reduceMotion ? false : { opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.04 * index, duration: 0.25, ease: EASE }}
                  >
                    <Link
                      href={`/services/${slug}`}
                      onClick={() => setOpen(false)}
                      className="group flex items-center gap-3 rounded-xl px-2.5 py-2.5 transition-colors hover:bg-cream"
                    >
                      <span className="grid size-10 shrink-0 place-items-center rounded-full bg-forest text-white transition-transform duration-300 group-hover:scale-110 group-hover:bg-gold group-hover:text-ink">
                        <Icon aria-hidden="true" className="size-[1.125rem]" />
                      </span>
                      <span className="min-w-0">
                        <span className="block font-display text-[1.0625rem] leading-tight text-ink">
                          {title}
                        </span>
                        <span className="mt-0.5 block truncate text-xs text-ink-soft">{tagline}</span>
                      </span>
                    </Link>
                  </motion.li>
                ))}
              </ul>
              <div className="mt-2 flex justify-end border-t border-line pt-2.5">
                <Link
                  href="/services"
                  onClick={() => setOpen(false)}
                  className="label-brutal inline-flex items-center gap-1.5 rounded-full bg-forest px-4 py-2 text-white transition-colors hover:bg-[var(--tt-forest-hover)]"
                >
                  All services
                  <ArrowRight aria-hidden="true" className="size-3.5" />
                </Link>
              </div>
            </motion.div>
          </div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

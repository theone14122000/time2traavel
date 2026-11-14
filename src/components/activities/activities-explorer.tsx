"use client";

import * as React from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, CalendarDays, Clock, MapPin } from "lucide-react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import {
  ACTIVITIES,
  ACTIVITY_CATEGORIES,
  DIFFICULTY_LABEL,
  type Activity,
  type ActivityCategory,
  type ActivityRegion,
} from "@/lib/activities";
import { EASE } from "@/lib/motion";
import { cn } from "@/lib/utils";

type RegionFilter = "All" | ActivityRegion;
const REGIONS: RegionFilter[] = ["All", "Himachal Pradesh", "Rest of India"];

/** Colour per category so every card gets its own gradient tile. */
const TILE: Record<ActivityCategory, string> = {
  Air: "from-[#4a86b8] via-[#2f9aa6] to-[#9fd3e6]",
  Water: "from-[#1f7a8c] via-[#2f9aa6] to-[#7fd1c4]",
  Snow: "from-[#5f7fa6] via-[#8fb0d6] to-[#e3eef9]",
  "Trek & climb": "from-[#2d5a46] via-[#3f9a7a] to-[#a8d5a2]",
  Wildlife: "from-[#7a5a2a] via-[#b98d4a] to-[#e6cf9f]",
  "Culture & wellness": "from-[#8a5a7a] via-[#c18ba8] to-[#f0cfdc]",
  "Road & camp": "from-[#a4572f] via-[#d08a4a] to-[#f2cf9a]",
};

function DifficultyDots({ level }: { level: 1 | 2 | 3 }) {
  return (
    <span className="inline-flex items-center gap-1.5" aria-label={`Difficulty: ${DIFFICULTY_LABEL[level]}`}>
      {[1, 2, 3].map((dot) => (
        <span
          key={dot}
          aria-hidden="true"
          className={cn("size-2 rounded-full", dot <= level ? "bg-gold" : "bg-ink/15")}
        />
      ))}
      <span className="text-xs font-medium text-ink-soft">{DIFFICULTY_LABEL[level]}</span>
    </span>
  );
}

function ActivityCard({ activity }: { activity: Activity }) {
  const { Icon } = activity;
  return (
    <article className="card-shine group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-paper shadow-hard-sm">
      <div className={cn("relative flex h-36 items-end justify-between overflow-hidden bg-gradient-to-br p-4", TILE[activity.category])}>
        <span aria-hidden="true" className="absolute -right-6 -top-6 size-32 rounded-full bg-white/20 blur-2xl" />
        <Icon aria-hidden="true" className="absolute right-4 top-4 size-16 text-white/85 transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110" />
        <span className="relative rounded-full bg-white/90 px-3 py-1 text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-ink backdrop-blur">
          {activity.category}
        </span>
        <span className="relative rounded-full bg-ink/70 px-3 py-1 text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-white backdrop-blur">
          {activity.region === "Himachal Pradesh" ? "Himachal" : "India"}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <h3 className="font-display text-xl leading-tight text-ink">{activity.name}</h3>
        <p className="flex items-start gap-1.5 text-sm font-medium text-forest">
          <MapPin aria-hidden="true" className="mt-0.5 size-3.5 shrink-0" />
          {activity.places}
        </p>
        <p className="text-[0.9375rem] leading-relaxed text-ink-soft">{activity.blurb}</p>

        <dl className="mt-auto grid gap-1.5 border-t border-line pt-3 text-xs text-ink-soft">
          <div className="flex items-center gap-2">
            <CalendarDays aria-hidden="true" className="size-3.5 shrink-0 text-gold" />
            <dt className="sr-only">Best season</dt>
            <dd>{activity.season}</dd>
          </div>
          <div className="flex items-center gap-2">
            <Clock aria-hidden="true" className="size-3.5 shrink-0 text-gold" />
            <dt className="sr-only">Typical duration</dt>
            <dd>{activity.duration}</dd>
          </div>
          <DifficultyDots level={activity.difficulty} />
        </dl>

        <Link
          href={`/plan-my-trip?activity=${encodeURIComponent(activity.name)}`}
          className="label-brutal mt-1 inline-flex w-fit items-center gap-1.5 text-forest transition-colors hover:text-bronze"
        >
          Plan this
          <ArrowRight aria-hidden="true" className="size-3.5 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </article>
  );
}

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "rounded-full border px-4 py-2 text-sm font-medium transition-all duration-200",
        active
          ? "border-forest bg-forest text-white shadow-hard-sm"
          : "border-line bg-paper text-ink hover:border-gold hover:bg-cream",
      )}
    >
      {children}
    </button>
  );
}

export function ActivitiesExplorer() {
  const reduceMotion = useReducedMotion();
  const [region, setRegion] = React.useState<RegionFilter>("All");
  const [category, setCategory] = React.useState<ActivityCategory | "All">("All");

  const visible = ACTIVITIES.filter(
    (activity) =>
      (region === "All" || activity.region === region) &&
      (category === "All" || activity.category === category),
  );

  return (
    <div>
      <div className="grid gap-4">
        <div role="group" aria-label="Filter by place" className="flex flex-wrap gap-2">
          {REGIONS.map((item) => (
            <Chip key={item} active={region === item} onClick={() => setRegion(item)}>
              {item === "All" ? "Everywhere" : item}
            </Chip>
          ))}
        </div>
        <div role="group" aria-label="Filter by type" className="flex flex-wrap gap-2">
          <Chip active={category === "All"} onClick={() => setCategory("All")}>
            All types
          </Chip>
          {ACTIVITY_CATEGORIES.map((item) => (
            <Chip key={item} active={category === item} onClick={() => setCategory(item)}>
              {item}
            </Chip>
          ))}
        </div>
      </div>

      <p className="mt-6 text-sm font-medium text-ink-soft" aria-live="polite">
        Showing {visible.length} {visible.length === 1 ? "activity" : "activities"}
      </p>

      <motion.ul layout={!reduceMotion} className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {visible.map((activity) => (
            <motion.li
              key={activity.slug}
              layout={!reduceMotion}
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94, transition: { duration: 0.15 } }}
              transition={{ duration: 0.35, ease: EASE }}
              className="h-full"
            >
              <ActivityCard activity={activity} />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>

      {visible.length === 0 ? (
        <p className="mt-10 rounded-2xl border border-line bg-paper p-8 text-center text-ink-soft">
          Nothing matches that combination yet. Try another type — or tell us what you have in mind and we will plan it.
        </p>
      ) : null}
    </div>
  );
}

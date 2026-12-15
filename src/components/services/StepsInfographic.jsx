"use client";
import { cn } from "@/lib/utils";
import Section from "@/components/site/Section";
import Reveal from "@/components/site/Reveal";

/**
 * "How to Book" rendered as a process infographic instead of plain cards:
 * a numbered journey with an icon per step, a connecting track, and a short
 * tag that summarises what the step asks for.
 *
 * Desktop (lg+): horizontal track with the five nodes on it, copy underneath.
 * Below lg: vertical timeline, nodes on the left, copy on the right.
 */
export default function StepsInfographic({ steps }) {
  const items = steps.items;
  const last = items.length - 1;

  return (
    <Section tone="mist" aria-labelledby="how-to-book-heading">
      <Reveal className="mx-auto flex max-w-3xl flex-col items-center gap-3 text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-3 py-1 font-brsemi text-xs uppercase tracking-[0.18em] text-ev-700">
          {items.length} steps · a few minutes
        </span>
        <h2
          id="how-to-book-heading"
          className="flex flex-wrap items-baseline justify-center gap-x-2 font-brsemi text-3xl tracking-tight sm:text-4xl"
        >
          <span className="text-ink">{steps.prefix}</span>
          <span className="text-ev-700">{steps.highlight}</span>
        </h2>
        {steps.lede && <p className="font-brmedium text-mute">{steps.lede}</p>}
      </Reveal>

      {/* ---------------------------------------------------------------- */}
      {/* Desktop: horizontal journey                                       */}
      {/* ---------------------------------------------------------------- */}
      <ol className="relative mt-16 hidden lg:grid" style={{ gridTemplateColumns: `repeat(${items.length}, minmax(0, 1fr))` }}>
        {/* track */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-[10%] top-9 h-px">
          <div className="h-full w-full bg-gradient-to-r from-ev-200 via-ev-400 to-ev-200" />
          <div className="absolute inset-0 animate-track-flow motion-reduce:hidden bg-[linear-gradient(90deg,transparent_0%,#6d09f9_50%,transparent_100%)] bg-[length:40%_100%] bg-no-repeat opacity-70" />
        </div>

        <Reveal as="div" stagger={0.1} className="contents">
          {items.map((step, i) => (
            <li key={step.title} className="relative flex flex-col items-center px-3 text-center">
              <Node step={step} index={i} isLast={i === last} />
              <Copy step={step} className="mt-6 items-center" />
            </li>
          ))}
        </Reveal>
      </ol>

      {/* ---------------------------------------------------------------- */}
      {/* Mobile / tablet: vertical timeline                               */}
      {/* ---------------------------------------------------------------- */}
      <ol className="relative mt-12 lg:hidden">
        <div aria-hidden="true" className="absolute bottom-10 left-9 top-10 w-px bg-gradient-to-b from-ev-200 via-ev-400 to-ev-200" />
        <Reveal as="div" stagger={0.1} className="flex flex-col gap-8">
          {items.map((step, i) => (
            <li key={step.title} className="relative grid grid-cols-[72px_1fr] gap-4">
              <Node step={step} index={i} isLast={i === last} />
              <Copy step={step} className="pt-1" />
            </li>
          ))}
        </Reveal>
      </ol>
    </Section>
  );
}

function Node({ step, index, isLast }) {
  const Icon = step.icon;
  return (
    <div className="relative flex h-[72px] w-[72px] shrink-0 items-center justify-center">
      {/* halo */}
      <span
        aria-hidden="true"
        className={cn(
          "absolute inset-0 rounded-full border-2 bg-white transition-colors duration-300 ease-out-strong",
          isLast ? "border-ev-700" : "border-ev-200"
        )}
      />
      <span
        aria-hidden="true"
        className={cn(
          "absolute inset-[6px] rounded-full",
          isLast ? "bg-ev-700 text-white" : "bg-ev-50 text-ev-700"
        )}
      />
      {Icon && <Icon className={cn("relative h-7 w-7", isLast ? "text-white" : "text-ev-700")} strokeWidth={1.75} aria-hidden="true" />}
      {/* step number */}
      <span className="absolute -right-1 -top-1 flex h-7 w-7 items-center justify-center rounded-full bg-night font-brbold text-xs text-white ring-4 ring-[#F9F9FA]">
        {index + 1}
      </span>
    </div>
  );
}

function Copy({ step, className }) {
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      {step.tag && (
        <span className="inline-flex w-fit items-center rounded-full bg-ev-100 px-2.5 py-0.5 font-brsemi text-[11px] uppercase tracking-[0.14em] text-ev-800">
          {step.tag}
        </span>
      )}
      <h3 className="font-brbold text-lg leading-snug text-ink">{step.title}</h3>
      <p className="font-brmedium text-sm leading-relaxed text-mute lg:max-w-[22ch]">{step.body}</p>
    </div>
  );
}

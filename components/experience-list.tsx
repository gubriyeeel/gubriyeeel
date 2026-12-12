"use client";

import { useState } from "react";
import { PlusIcon } from "@radix-ui/react-icons";
import type { Experience } from "@/lib/experiences";
import { cn } from "@/lib/utils";

function fmt(date: string) {
  return new Date(date).toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

/** Every role visible at a glance; expand one to see its impact and stack. */
export function ExperienceList({ experiences }: { experiences: Experience[] }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <ol className="-mx-4 flex flex-col gap-1 sm:-mx-5">
      {experiences.map((exp, i) => {
        const isOpen = open === i;
        const current = !exp.end;
        const end = exp.end ? fmt(exp.end) : "Present";
        const period = exp.start ? `${fmt(exp.start)} – ${end}` : end;
        const highlights = exp.highlights ?? [];
        const expandable = exp.tech.length > 0 || highlights.length > 0;
        return (
          <li
            key={exp.companyName}
            className={cn(
              "rounded-[1.5rem] transition-colors duration-300",
              expandable && "hover:bg-card has-[:focus-visible]:bg-card",
            )}
          >
            <button
              type="button"
              aria-expanded={expandable ? isOpen : undefined}
              disabled={!expandable}
              onClick={() => setOpen(isOpen ? null : i)}
              className={cn(
                "group flex w-full items-center gap-4 rounded-[1.5rem] px-4 py-4 text-left outline-none transition-[padding] duration-500 ease-out sm:px-5",
                isOpen && expandable && "pb-2",
              )}
            >
              <span className="min-w-0 flex-1">
                <span className="flex items-center gap-2">
                  <span className="font-semibold tracking-tight">
                    {exp.companyName}
                  </span>
                  {current ? (
                    <span className="relative flex size-1.5">
                      <span className="ping-soft absolute inset-0 rounded-full bg-positive" />
                      <span className="relative size-1.5 rounded-full bg-positive" />
                    </span>
                  ) : null}
                </span>
                <span className="block truncate text-sm text-muted-foreground">
                  {exp.position}
                </span>
              </span>
              <span className="hidden shrink-0 text-right text-sm tabular-nums text-muted-foreground sm:block">
                {period}
              </span>
              <PlusIcon
                className={cn(
                  !expandable && "invisible",
                  "size-4 shrink-0 text-muted-foreground transition-transform duration-500 ease-spring group-hover:text-foreground",
                  isOpen && "rotate-45",
                )}
              />
            </button>

            <div
              className={cn(
                "grid transition-[grid-template-rows] duration-500 ease-out",
                isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
              )}
            >
              <div className="overflow-hidden">
                <div
                  className={cn(
                    "px-4 pb-4 transition-[opacity,transform,filter] duration-500 ease-out sm:px-5",
                    isOpen
                      ? "opacity-100"
                      : "-translate-y-1 opacity-0 blur-[2px]",
                  )}
                >
                  <p className="mb-3 text-sm text-muted-foreground sm:hidden">
                    {period}
                  </p>
                  {highlights.length > 0 ? (
                    <ul className="mb-4 flex flex-col gap-2">
                      {highlights.map((line) => (
                        <li
                          key={line}
                          className="flex gap-3 text-sm leading-relaxed text-muted-foreground"
                        >
                          <span
                            aria-hidden
                            className="mt-[0.6em] size-1 shrink-0 rounded-full bg-brand"
                          />
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                  <ul className="flex flex-wrap gap-1.5">
                    {exp.tech.map((t) => (
                      <li key={t} className="chip">
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </li>
        );
      })}
    </ol>
  );
}

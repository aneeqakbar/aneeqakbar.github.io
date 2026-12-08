"use client";

import { useState } from "react";
import type { Project } from "../content";

// The project list. Each name is a full-width row that opens its case study.
export function WorkIndex({ projects }: { projects: Project[] }) {
  const [open, setOpen] = useState(0);

  return (
    <ul className="border-t border-ink">
      {projects.map((p, i) => {
        const isOpen = open === i;
        return (
          <li key={p.name} className="border-b border-ink">
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`work-${i}`}
                onClick={() => setOpen(isOpen ? -1 : i)}
                className="group flex w-full items-end justify-between gap-6 py-5 text-left sm:py-6"
              >
                <span className="flex items-baseline gap-4 sm:gap-8">
                  <span className="font-mono text-xs text-muted">{String(i + 1).padStart(2, "0")}</span>
                  <span
                    className={`display text-[clamp(4rem,15vw,12.5rem)] transition-[color,transform] duration-500 group-hover:translate-x-3 group-hover:text-signal ${
                      isOpen ? "text-signal" : ""
                    }`}
                  >
                    {p.name}
                  </span>
                </span>
                <span className="flex flex-col items-end gap-2 pb-2 text-right font-mono text-xs text-muted sm:pb-5">
                  <span className="hidden sm:block">{p.kind}</span>
                  <span>{p.year}</span>
                  <span
                    aria-hidden="true"
                    className={`mt-1 grid size-9 place-items-center rounded-full border border-ink text-base text-ink transition-transform duration-500 ${
                      isOpen ? "rotate-45 bg-ink text-paper" : ""
                    }`}
                  >
                    +
                  </span>
                </span>
              </button>
            </h3>

            <div id={`work-${i}`} className="drawer" data-open={isOpen} inert={!isOpen}>
              <div>
                <div className="grid gap-10 pb-12 pt-2 sm:pl-14 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
                  <div>
                    <p className="font-mono text-xs uppercase tracking-[0.14em] text-signal">{p.role}</p>
                    <p className="mt-5 max-w-lg text-xl leading-snug sm:text-2xl">{p.summary}</p>
                    <a
                      href={p.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-8 inline-flex items-center gap-2 border-b border-ink pb-0.5 font-mono text-sm transition-colors hover:border-signal hover:text-signal"
                    >
                      {p.linkLabel} <span aria-hidden="true">↗</span>
                    </a>
                  </div>
                  <div>
                    <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">What I built</p>
                    <dl className="mt-4">
                      {p.built.map((b) => (
                        <div key={b.area} className="grid gap-x-6 gap-y-1 border-t border-rule py-4 sm:grid-cols-[10.5rem_1fr]">
                          <dt className="pt-0.5 font-mono text-xs uppercase tracking-[0.1em]">{b.area}</dt>
                          <dd className="leading-relaxed text-muted">{b.detail}</dd>
                        </div>
                      ))}
                    </dl>
                    <ul className="mt-6 flex flex-wrap gap-2">
                      {p.stack.map((t) => (
                        <li key={t} className="border border-rule px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-muted">
                          {t}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

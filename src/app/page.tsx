import type { CSSProperties } from "react";
import { EventStream } from "../components/EventStream";
import { Reveal } from "../components/Reveal";
import { WorkIndex } from "../components/WorkIndex";
import { career, projects, range, services, site, stack, stats } from "../content";

const mailto = `mailto:${site.email}?subject=${encodeURIComponent("Project enquiry")}`;

function Section({ index, label }: { index: string; label: string }) {
  return (
    <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.16em]">
      <span className="text-signal">{index}</span>
      <span aria-hidden="true" className="h-px w-8 bg-current opacity-40" />
      {label}
    </p>
  );
}

function Rise({ children, delay }: { children: React.ReactNode; delay: number }) {
  return (
    <span className="rise" style={{ "--delay": `${delay}ms` } as CSSProperties}>
      <span>{children}</span>
    </span>
  );
}

export default function Home() {
  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-rule bg-paper/85 backdrop-blur-md">
        <div className="flex h-12 items-center justify-between px-5 font-mono text-[11px] uppercase tracking-[0.08em] sm:px-8 sm:tracking-[0.14em]">
          <a href="#top" className="font-semibold">
            {site.name}
          </a>
          <nav aria-label="Main" className="flex items-center gap-6">
            <a href="#work" className="hidden transition-colors hover:text-signal sm:block">
              Work
            </a>
            <a href="#range" className="hidden transition-colors hover:text-signal sm:block">
              Range
            </a>
            <a href="#career" className="hidden transition-colors hover:text-signal sm:block">
              Career
            </a>
            <a href="#services" className="hidden transition-colors hover:text-signal sm:block">
              Services
            </a>
            <a href="#contact" className="flex items-center gap-2 transition-colors hover:text-signal">
              <span className="size-1.5 rounded-full bg-signal" />
              {site.availability}
            </a>
          </nav>
        </div>
      </header>

      <main id="top">
        {/* Hero */}
        <section className="px-5 pt-24 sm:px-8 sm:pt-28">
          <div className="flex justify-between font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
            <span>{site.role}</span>
            <span>{site.location}</span>
          </div>

          <h1 className="display mt-6 text-[clamp(3.4rem,11.6vw,13rem)]">
            <Rise delay={0}>I build AI products</Rise>
            <Rise delay={90}>that hold up in</Rise>
            <Rise delay={180}>
              <span className="serif-accent text-signal">production.</span>
            </Rise>
          </h1>

          <div className="mt-10 grid gap-10 border-t border-ink pt-8 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
            <Reveal delay={300} className="min-w-0">
              <p className="max-w-xl text-xl leading-snug sm:text-2xl">{site.intro}</p>
              <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
                <a
                  href={mailto}
                  className="group inline-flex items-center gap-3 bg-ink px-6 py-3.5 font-mono text-xs uppercase tracking-[0.14em] text-paper transition-colors duration-300 hover:bg-signal"
                >
                  Start a project
                  <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </a>
                <a
                  href="#work"
                  className="border-b border-ink pb-0.5 font-mono text-xs uppercase tracking-[0.14em] transition-colors hover:border-signal hover:text-signal"
                >
                  See the work
                </a>
              </div>
            </Reveal>
            <Reveal delay={420} className="min-w-0">
              <EventStream />
            </Reveal>
          </div>
        </section>

        {/* Numbers */}
        <section aria-label="In numbers" className="mt-20 border-y border-ink sm:mt-28">
          <dl className="grid grid-cols-2 lg:grid-cols-4">
            {stats.map((s, i) => (
              <Reveal
                key={s.label}
                delay={i * 70}
                className="border-rule px-5 py-8 max-lg:odd:border-r max-lg:[&:nth-child(-n+2)]:border-b sm:px-8 lg:border-r lg:last:border-r-0"
              >
                <dt className="display text-[clamp(3.5rem,8vw,7rem)]">
                  {s.value}
                  <span className="text-signal">{s.unit}</span>
                </dt>
                <dd className="mt-3 max-w-[16rem] text-sm leading-snug text-muted">{s.label}</dd>
              </Reveal>
            ))}
          </dl>
        </section>

        {/* Work */}
        <section id="work" className="px-5 py-24 sm:px-8 sm:py-32">
          <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <Section index="01" label="Selected work" />
            <p className="font-mono text-xs text-muted">Three products in production. Select one to open it.</p>
          </Reveal>
          <Reveal>
            <WorkIndex projects={projects} />
          </Reveal>
        </section>

        {/* Range */}
        <section id="range" className="px-5 py-24 sm:px-8 sm:py-32">
          <Reveal>
            <Section index="02" label="Range" />
            <h2 className="display mt-8 max-w-5xl text-[clamp(3rem,7vw,6.5rem)]">
              The whole stack, <span className="serif-accent text-signal">in depth.</span>
            </h2>
          </Reveal>
          <dl className="mt-14 border-t border-ink">
            {range.map((r, i) => (
              <Reveal key={r.domain} delay={i * 40}>
                <div className="group grid gap-x-8 gap-y-4 border-b border-ink py-7 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:items-center">
                  <dt className="display text-4xl transition-colors duration-300 group-hover:text-signal sm:text-5xl">
                    {r.domain}
                  </dt>
                  <dd>
                    <ul className="grid gap-x-8 gap-y-2 font-mono text-xs uppercase tracking-[0.08em] text-muted sm:grid-cols-2">
                      {r.items.map((it) => (
                        <li key={it} className="flex items-center gap-3">
                          <span aria-hidden="true" className="size-1 shrink-0 bg-signal" />
                          {it}
                        </li>
                      ))}
                    </ul>
                  </dd>
                </div>
              </Reveal>
            ))}
          </dl>
        </section>

        {/* Stack ticker */}
        <div aria-hidden="true" className="overflow-hidden border-y border-ink bg-ink py-5 text-paper">
          <div className="marquee">
            {[0, 1].map((n) => (
              <ul key={n} className="flex shrink-0">
                {stack.map((s) => (
                  <li key={s} className="display flex items-center gap-8 pr-8 text-4xl sm:text-5xl">
                    {s}
                    <span className="size-2.5 rounded-full bg-signal" />
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
        <p className="sr-only">Tools I work with: {stack.join(", ")}.</p>

        {/* Career */}
        <section id="career" className="bg-ink px-5 py-24 text-paper sm:px-8 sm:py-32">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
            <Reveal>
              <Section index="03" label="Career" />
              <h2 className="display mt-8 text-[clamp(3rem,7vw,6.5rem)]">
                Six years, <span className="serif-accent text-signal">one</span> direction.
              </h2>
              <p className="mt-6 max-w-sm leading-relaxed text-faint">
                Independent engineer, then principal engineer on an AI platform, then first engineering
                hire at a startup.
              </p>
            </Reveal>
            <ol>
              {career.map((c, i) => (
                <li key={c.when}>
                  <Reveal
                    delay={i * 60}
                    className="grid gap-x-8 gap-y-2 border-t border-rule-dark py-6 sm:grid-cols-[11rem_1fr]"
                  >
                    <p className="pt-1 font-mono text-xs text-faint">{c.when}</p>
                    <div>
                      <h3 className="text-xl font-medium tracking-tight sm:text-2xl">
                        {c.title} <span className="serif-accent text-signal">at {c.where}</span>
                      </h3>
                      <p className="mt-2 max-w-xl leading-relaxed text-faint">{c.note}</p>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Services */}
        <section id="services" className="px-5 py-24 sm:px-8 sm:py-32">
          <Reveal>
            <Section index="04" label="Services" />
            <h2 className="display mt-8 max-w-5xl text-[clamp(3rem,7vw,6.5rem)]">
              What you can <span className="serif-accent text-signal">hire me</span> for.
            </h2>
          </Reveal>
          <ol className="mt-14 grid border-t border-ink sm:grid-cols-2">
            {services.map((s, i) => (
              <li key={s.title} className="border-b border-ink sm:odd:border-r sm:odd:pr-10 sm:even:pl-10">
                <Reveal delay={(i % 2) * 80} className="group py-9">
                  <p className="font-mono text-xs text-muted">{String(i + 1).padStart(2, "0")}</p>
                  <h3 className="mt-4 text-2xl font-medium tracking-tight transition-colors duration-300 group-hover:text-signal sm:text-3xl">
                    {s.title}
                  </h3>
                  <p className="mt-3 max-w-md leading-relaxed text-muted">{s.body}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </section>

        {/* Contact */}
        <section id="contact" className="border-t border-ink px-5 pb-10 pt-24 sm:px-8 sm:pt-32">
          <Reveal>
            <Section index="05" label="Contact" />
            <a href={mailto} className="group mt-8 block">
              <span className="display block text-[clamp(4rem,17vw,17rem)] transition-colors duration-500 group-hover:text-signal">
                Let&rsquo;s <span className="serif-accent">build</span> it.
              </span>
            </a>
            <div className="mt-10 flex flex-col justify-between gap-6 border-t border-ink pt-6 sm:flex-row sm:items-end">
              <p className="max-w-md text-lg leading-snug">
                Send the problem, the constraints and the deadline. I&rsquo;ll reply with how I&rsquo;d
                architect it and what it takes to ship.
              </p>
              <a
                href={mailto}
                className="w-fit border-b border-ink pb-0.5 font-mono text-sm transition-colors hover:border-signal hover:text-signal sm:text-base"
              >
                {site.email} <span aria-hidden="true">↗</span>
              </a>
            </div>
          </Reveal>
        </section>
      </main>

      <footer className="flex flex-col gap-3 border-t border-rule px-5 py-6 font-mono text-[11px] uppercase tracking-[0.14em] text-muted sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>
          {site.name} / {site.role}
        </p>
        <ul className="flex gap-6">
          {site.links.map((l) => (
            <li key={l.label}>
              <a href={l.href} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-signal">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </footer>
    </>
  );
}

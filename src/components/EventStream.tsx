"use client";

import { useEffect, useState } from "react";

// A simulated production event stream. It stands in for the kind of systems
// described in the case studies: scheduled jobs, queues, AI calls, payments.

const EVENTS = [
  ["campaign.scheduled", "scheduler"],
  ["queue.enqueued", "outreach"],
  ["llm.draft.generated", "ai"],
  ["email.sent", "outreach"],
  ["webhook.delivered", "api"],
  ["form.filled", "extension"],
  ["checkout.completed", "billing"],
  ["subscription.renewed", "billing"],
  ["order.synced", "shopify"],
  ["match.scored", "ai"],
] as const;

type Line = { id: number; time: string; name: string; source: string; ms: number; retried: boolean };

const VISIBLE = 8;

function stamp(d: Date) {
  const p = (n: number, l = 2) => String(n).padStart(l, "0");
  return `${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}.${p(d.getMilliseconds(), 3)}`;
}

function makeLine(id: number): Line {
  const [name, source] = EVENTS[Math.floor(Math.random() * EVENTS.length)];
  return {
    id,
    time: stamp(new Date()),
    name,
    source,
    ms: 4 + Math.floor(Math.random() * 180),
    retried: Math.random() < 0.12,
  };
}

export function EventStream() {
  const [lines, setLines] = useState<Line[]>([]);
  const [count, setCount] = useState(0);

  useEffect(() => {
    let id = 0;
    const push = () => {
      id += 1;
      const line = makeLine(id);
      setLines((prev) => [...prev.slice(-(VISIBLE - 1)), line]);
      setCount(id);
    };
    for (let i = 0; i < VISIBLE; i++) push();

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(push, 850);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="bg-ink font-mono text-[11px] leading-relaxed text-paper sm:text-xs">
      <div className="flex items-center justify-between border-b border-rule-dark px-4 py-3 text-faint">
        <span className="flex items-center gap-2">
          <span className="size-1.5 rounded-full bg-signal" />
          events.stream
        </span>
        <span>simulated</span>
      </div>
      <ol aria-hidden="true" className="h-[15.5rem] space-y-1.5 overflow-hidden px-4 py-4 sm:h-[17rem]">
        {lines.map((l) => (
          <li key={l.id} className="stream-line flex gap-3 whitespace-nowrap">
            <span className="text-faint">{l.time}</span>
            <span className="min-w-0 flex-1 truncate">
              {l.name}
              <span className="text-faint"> @{l.source}</span>
            </span>
            {l.retried && <span className="text-signal">retry 1</span>}
            <span className="w-12 text-right text-faint">{l.ms}ms</span>
            <span>ok</span>
          </li>
        ))}
      </ol>
      <div className="flex items-center justify-between border-t border-rule-dark px-4 py-3 text-faint">
        <span>
          processed <span className="text-paper">{count.toLocaleString("en-US")}</span>
          <span className="blink text-signal"> _</span>
        </span>
        <span>0 dropped</span>
      </div>
      <p className="sr-only">
        A simulated stream of production events such as scheduled campaigns, AI drafts, sent emails
        and completed checkouts, each acknowledged within milliseconds.
      </p>
    </div>
  );
}

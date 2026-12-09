"use client";

import React, { useEffect, useRef, useState } from "react";

/** The page width each preview is laid out at before it is scaled into its tile. */
const PAGE_W = 1280;
const PAGE_H = 800;

export type Tool = { name: string; href: string; label: React.ReactNode };

/** One live landing page, laid out at desktop width and scaled to fit its tile. */
function Preview({ tool }: { tool: Tool }) {
  const box = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.2);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const fit = () => setScale(el.clientWidth / PAGE_W);
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return (
    <figure className="min-w-0">
      <a
        href={tool.href}
        target="_blank"
        rel="noreferrer"
        aria-label={`Open ${tool.name}`}
        className="block"
      >
        <div
          ref={box}
          className="relative w-full overflow-hidden border border-[var(--rule-2)] bg-white"
          style={{ aspectRatio: `${PAGE_W} / ${PAGE_H}` }}
        >
          <iframe
            src={tool.href}
            title={`${tool.name} landing page`}
            loading="lazy"
            sandbox="allow-scripts allow-same-origin"
            tabIndex={-1}
            className="pointer-events-none absolute left-0 top-0 origin-top-left border-0"
            style={{
              width: PAGE_W,
              height: PAGE_H,
              transform: `scale(${scale})`,
            }}
          />
        </div>
      </a>
      <figcaption className="mt-1.5 text-[1.05rem] leading-snug">
        <a
          href={tool.href}
          target="_blank"
          rel="noreferrer"
          className="underline decoration-[var(--rule-2)] underline-offset-2 hover:decoration-[var(--ink)]"
        >
          {tool.label}
        </a>
      </figcaption>
    </figure>
  );
}

/** Live previews of the teaching tools, two by two. */
export function ToolPreviews({ tools }: { tools: Tool[] }) {
  return (
    <div className="mt-2 grid grid-cols-2 gap-x-4 gap-y-3">
      {tools.map((t) => (
        <Preview key={t.name} tool={t} />
      ))}
    </div>
  );
}

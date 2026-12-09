import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import Link from "next/link";
import matter from "gray-matter";
import ReactMarkdown, { type Components } from "react-markdown";
import { ArrowLeft } from "lucide-react";

// ============================================================================
// /courses/accessibility: WHAT THE COURSE SITE OFFERS STUDENTS
// ============================================================================
// The text lives in accessibility.md beside this file, so the page shows only
// what the markdown says. The layout matches the course index: the masthead
// stays in view on the left while the sections read on the right.
// ============================================================================

export const dynamic = "force-static";

const FILE = path.join(process.cwd(), "src/app/(courses-index)/courses/accessibility/accessibility.md");

/** Read on every render, so an edit to the markdown shows on reload while developing. */
function readPage() {
  const { data, content } = matter(fs.readFileSync(FILE, "utf8"));
  return { title: String(data.title), summary: String(data.summary), content };
}

export function generateMetadata(): Metadata {
  const { title, summary } = readPage();
  return { title: `${title} | Courses | Davood Wadi, PhD`, description: summary };
}

/** The markdown split into prose and tables. react-markdown reads prose, and tables are drawn here. */
type Part = { kind: "prose"; text: string } | { kind: "table"; head: string[]; rows: string[][] };

function parts(md: string): Part[] {
  const out: Part[] = [];
  let prose: string[] = [];
  let table: string[] = [];
  const cells = (line: string) =>
    line
      .trim()
      .replace(/^\||\|$/g, "")
      .split("|")
      .map((c) => c.trim());
  const flush = () => {
    if (prose.length) out.push({ kind: "prose", text: prose.join("\n") });
    if (table.length) {
      const [head, , ...rows] = table;
      out.push({ kind: "table", head: cells(head), rows: rows.map(cells) });
    }
    prose = [];
    table = [];
  };
  for (const line of md.split("\n")) {
    const isRow = line.trim().startsWith("|");
    if (isRow && prose.length) flush();
    if (!isRow && table.length) flush();
    (isRow ? table : prose).push(line);
  }
  flush();
  return out;
}

/** Inline bold inside table cells. */
function inline(text: string) {
  return text.split(/(\*\*[^*]+\*\*)/).map((t, i) =>
    t.startsWith("**") ? (
      <strong key={i} className="font-semibold text-ink">
        {t.slice(2, -2)}
      </strong>
    ) : (
      t
    ),
  );
}

const PROSE: Components = {
  h2: ({ children }) => (
    <h2 className="mt-12 border-t border-ink/15 pt-8 text-[1.375rem] font-semibold leading-tight text-ink first:mt-0">
      {children}
    </h2>
  ),
  p: ({ children }) => <p className="mt-4 max-w-[62ch] text-[1.0625rem] leading-[1.65] text-ink-2">{children}</p>,
  ul: ({ children }) => <ul className="mt-4 max-w-[62ch] list-disc space-y-2 pl-5 text-[1.0625rem] leading-[1.6] text-ink-2">{children}</ul>,
  ol: ({ children }) => <ol className="mt-4 max-w-[62ch] list-decimal space-y-2 pl-5 text-[1.0625rem] leading-[1.6] text-ink-2">{children}</ol>,
  strong: ({ children }) => <strong className="font-semibold text-ink">{children}</strong>,
  a: ({ children, href }) => (
    <a href={href} className="text-signal underline underline-offset-4">
      {children}
    </a>
  ),
};

export default function AccessibilityPage() {
  const { title: TITLE, summary: SUMMARY, content } = readPage();
  return (
    <div className="min-h-screen bg-paper text-ink font-sans">
      <Link
        href="/courses"
        className="fixed top-4 left-4 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-paper text-ink-2 transition-colors duration-200 hover:text-signal md:top-8 md:left-8"
        aria-label="Back to courses"
      >
        <ArrowLeft className="w-5 h-5" />
      </Link>

      <div className="mx-auto grid w-full max-w-7xl gap-x-16 px-6 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:px-12">
        <header className="pt-20 pb-10 md:pt-28 lg:sticky lg:top-0 lg:flex lg:h-svh lg:flex-col lg:justify-center lg:py-16">
          <h1 className="font-sans text-4xl md:text-5xl font-bold leading-[1.12] tracking-[-0.02em] text-ink">{TITLE}</h1>
          <p className="mt-4 max-w-[42ch] text-lg leading-[1.55] text-ink-2">{SUMMARY}</p>
          <p className="mt-6 border-t border-ink/15 pt-4 text-sm text-ink-3">Davood Wadi, PhD</p>
        </header>

        <main className="pb-24 lg:py-20">
          {parts(content).map((part, i) =>
            part.kind === "prose" ? (
              <ReactMarkdown key={i} components={PROSE}>
                {part.text}
              </ReactMarkdown>
            ) : (
              <div key={i} className="mt-5 overflow-x-auto">
                <table className="w-full max-w-[62ch] border-collapse text-left text-[1rem] leading-[1.5]">
                  <thead>
                    <tr className="border-b border-ink/25">
                      {part.head.map((h) => (
                        <th key={h} scope="col" className="py-2 pr-4 font-semibold text-ink">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {part.rows.map((row, r) => (
                      <tr key={r} className="border-b border-ink/12">
                        {row.map((cell, c) => (
                          <td key={c} className={c === 0 ? "py-2 pr-4 text-ink-2" : "py-2 pr-4 text-ink tabular-nums"}>
                            {inline(cell)}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ),
          )}
        </main>
      </div>
    </div>
  );
}

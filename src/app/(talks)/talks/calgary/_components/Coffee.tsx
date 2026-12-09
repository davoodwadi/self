import React from "react";

/* --------------------------------------------------------------------------
   Paper 1, the stimulus with full information, drawn plainly: two packages
   standing on a shelf line, each printed with its name and offer only. The
   speaker names the just-below price and the optimal choice.
   -------------------------------------------------------------------------- */

const COFFEES = [
  { name: "Coffee A", offer: "$4.99 for 10 oz" },
  { name: "Coffee B", offer: "$5.00 for 11 oz" },
];

export function CoffeeShelf() {
  return (
    <figure
      className="w-full"
      aria-label="Two coffee packages on a shelf. Coffee A: $4.99 for 10 oz. Coffee B: $5.00 for 11 oz."
    >
      <ul className="grid grid-cols-2 gap-12 border-b-2 border-[var(--ink)] px-8">
        {COFFEES.map((c) => (
          <li
            key={c.name}
            className="flex min-h-[17rem] flex-col items-center justify-center gap-2 border-2 border-b-0 border-[var(--ink)] px-4 text-center"
          >
            <strong className="text-[1.6rem] font-semibold text-[var(--ink)]">
              {c.name}
            </strong>{" "}
            <span className="text-[1.6rem] text-[var(--ink)]">{c.offer}</span>
          </li>
        ))}
      </ul>
    </figure>
  );
}

"use client";

import { useState } from "react";
import LandingTabs, { areas } from "./landing-tabs";

export default function LandingShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const [activeId, setActiveId] = useState(areas[0].id);

  return (
    <>
      <header className="w-full border-b border-zinc-200 bg-white dark:border-zinc-800 dark:bg-black">
        <nav
          aria-label="Platform areas header"
          className="mx-auto flex w-full max-w-5xl flex-wrap justify-center gap-x-6 gap-y-2 px-6 py-4"
        >
          {areas.map((area) => {
            const isActive = area.id === activeId;
            return (
              <button
                key={area.id}
                type="button"
                aria-current={isActive ? "page" : undefined}
                onClick={() => setActiveId(area.id)}
                className={`border-b-2 pb-1 text-sm font-medium transition-colors ${
                  isActive
                    ? "border-black text-black dark:border-zinc-50 dark:text-zinc-50"
                    : "border-transparent text-zinc-600 hover:text-black dark:text-zinc-400 dark:hover:text-zinc-50"
                }`}
              >
                {area.label}
              </button>
            );
          })}
        </nav>
      </header>
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-center gap-6 py-32 px-6 text-center bg-white dark:bg-black sm:px-16">
        {children}
        <LandingTabs activeId={activeId} onSelect={setActiveId} />
      </main>
    </>
  );
}

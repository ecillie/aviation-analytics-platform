"use client";

export const areas = [
  {
    id: "flight-outlook",
    label: "Flight Outlook",
    description:
      "Enter a flight number to see whether it's expected to leave on time, be delayed, or be cancelled, and how long a delay is likely to run.",
  },
  {
    id: "route-competition",
    label: "Route Competition",
    description:
      "See which carriers fly a route, how much market share each holds, and how capacity and frequency change over time.",
  },
  {
    id: "fare-intelligence",
    label: "Fare Intelligence",
    description:
      "Explore historical fare trends on U.S. routes and see how carriers compare on price.",
  },
  {
    id: "operations-reliability",
    label: "Operations and Reliability",
    description:
      "Measure on-time performance, delays, and cancellations by airport, carrier, and route to see how dependably flights run.",
  },
  {
    id: "unified-pages",
    label: "Route and Airport Pages",
    description:
      "One page per route and airport that combines competition, fares, and reliability in a single view.",
  },
  {
    id: "about",
    label: "About",
    description:
      "Learn what the platform is, where its aviation data comes from, and who built it.",
  },
];

export default function LandingTabs({
  activeId,
  onSelect,
}: {
  activeId: string;
  onSelect: (id: string) => void;
}) {
  const active = areas.find((tab) => tab.id === activeId) ?? areas[0];

  return (
    <div className="w-full">
      <div
        role="tablist"
        aria-label="Platform areas"
        className="flex flex-wrap justify-center gap-2"
      >
        {areas.map((tab) => {
          const isSelected = tab.id === active.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              id={`tab-${tab.id}`}
              aria-selected={isSelected}
              aria-controls="landing-tabpanel"
              onClick={() => onSelect(tab.id)}
              className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                isSelected
                  ? "border-black bg-black text-white dark:border-zinc-50 dark:bg-zinc-50 dark:text-black"
                  : "border-zinc-300 text-zinc-700 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-900"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>
      <div
        role="tabpanel"
        id="landing-tabpanel"
        aria-labelledby={`tab-${active.id}`}
        className="mt-6 text-base leading-7 text-zinc-600 dark:text-zinc-400"
      >
        {active.description}
      </div>
    </div>
  );
}

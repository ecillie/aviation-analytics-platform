import LandingShell from "./landing-shell";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center bg-zinc-50 font-sans dark:bg-black">
      <LandingShell>
        <h1 className="text-3xl font-semibold leading-tight tracking-tight text-black dark:text-zinc-50 sm:text-5xl">
          Aviation Analytics Platform
        </h1>
        <p className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
          Explore and analyze aviation data in one place, turning flight and
          airport records into clear insights.
        </p>
      </LandingShell>
    </div>
  );
}

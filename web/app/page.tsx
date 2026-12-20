import LandingTabs from "./landing-tabs";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-center gap-6 py-32 px-6 text-center bg-white dark:bg-black sm:px-16">
        <h1 className="text-3xl font-semibold leading-tight tracking-tight text-black dark:text-zinc-50 sm:text-5xl">
          Aviation Analytics Platform
        </h1>
        <p className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
          Explore and analyze aviation data in one place, turning flight and
          airport records into clear insights.
        </p>
        <LandingTabs />
      </main>
    </div>
  );
}

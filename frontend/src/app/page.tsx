export default function HomePage() {
  return (
    <main className="flex h-dvh w-full flex-col items-center justify-center overflow-hidden px-6 text-center font-sans">
      <div className="flex flex-col items-center gap-4">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-5xl">
          Hello world from Anchal.
        </h1>

        <p className="text-base text-neutral-600 sm:text-lg dark:text-neutral-400">
          For now, check my GitHub{" "}
          <a
            href="https://github.com/AnchalDevBytes"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono font-medium text-foreground underline underline-offset-4 transition-opacity hover:opacity-70"
          >
            @AnchalDevBytes
          </a>
        </p>

        <p className="font-mono text-xs tracking-widest text-neutral-500 uppercase sm:text-sm dark:text-neutral-500">
          Portfolio coming soon
        </p>
      </div>
    </main>
  );
}

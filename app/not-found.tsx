import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center text-center py-24">
      <div className="lcars-bar mb-8 w-64" />
      <h1 className="text-6xl font-bold mb-4 bg-gradient-to-r from-neutral-900 via-neutral-700 to-neutral-900 dark:from-white dark:via-neutral-300 dark:to-white bg-clip-text text-transparent">
        404
      </h1>
      <p className="text-xl text-neutral-600 dark:text-neutral-400 mb-2">
        Warp core offline. This page doesn&apos;t exist.
      </p>
      <p className="text-sm text-neutral-500 mb-8">
        The coordinates you requested couldn&apos;t be located on any star chart.
      </p>
      <Link
        href="/"
        className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-colordanger text-white font-medium hover:bg-colordangerbright transition-colors"
      >
        Return to Base
      </Link>
      <div className="lcars-bar mt-8 w-64" />
    </div>
  );
}
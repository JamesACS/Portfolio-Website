"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log the error to an error reporting service here
    console.error(error);
  }, [error]);

  return (
    <div className="flex flex-col items-center justify-center text-center py-24">
      <div className="lcars-bar mb-8 w-64" />
      <h1 className="text-4xl font-bold mb-4">Red Alert</h1>
      <p className="text-lg text-neutral-600 dark:text-neutral-400 mb-8">
        Something went wrong. Please try again.
      </p>
      <div className="flex gap-4">
        <button
          onClick={reset}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-colordanger text-white font-medium hover:bg-colordangerbright transition-colors"
        >
          Try Again
        </button>
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-neutral-300 dark:border-neutral-700 font-medium hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
        >
          Return Home
        </Link>
      </div>
      <div className="lcars-bar mt-8 w-64" />
    </div>
  );
}
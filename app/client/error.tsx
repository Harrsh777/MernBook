"use client";

import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center gap-3 px-6 text-center">
      <h2 className="text-xl font-semibold">The client portal could not be loaded</h2>
      <p className="max-w-md text-sm opacity-70">Something went wrong while loading this section. Please try again.</p>
      <button
        type="button"
        onClick={reset}
        className="rounded-lg border border-current px-4 py-2 text-sm font-medium transition hover:opacity-70"
      >
        Try again
      </button>
    </div>
  );
}

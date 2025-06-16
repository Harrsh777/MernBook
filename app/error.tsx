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
    <main className="min-h-screen flex flex-col items-center justify-center bg-black text-white px-6 text-center">
      <h1 className="text-3xl font-semibold">Something went wrong</h1>
      <p className="mt-3 max-w-md text-white/60">
        An unexpected error occurred. You can try again or head back home.
      </p>
      <button
        type="button"
        onClick={reset}
        className="mt-8 rounded-full bg-white px-6 py-2.5 text-sm font-medium text-black transition hover:bg-white/90"
      >
        Try again
      </button>
    </main>
  );
}

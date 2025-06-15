import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-black text-white px-6 text-center">
      <p className="text-sm uppercase tracking-widest text-white/50">404</p>
      <h1 className="mt-2 text-3xl font-semibold">Page not found</h1>
      <p className="mt-3 max-w-md text-white/60">
        The page you are looking for does not exist or has been moved.
      </p>
      <Link
        href="/"
        className="mt-8 rounded-full bg-white px-6 py-2.5 text-sm font-medium text-black transition hover:bg-white/90"
      >
        Back to home
      </Link>
    </main>
  );
}

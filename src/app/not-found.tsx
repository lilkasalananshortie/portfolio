import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-6 px-4 text-center">
      <span className="inline-block bg-brutal-pink text-white px-4 py-2 brutal-border text-6xl md:text-8xl font-black -rotate-2">
        404
      </span>
      <h1 className="text-2xl md:text-4xl font-black uppercase">
        This page doesn&apos;t exist
      </h1>
      <Link
        href="/"
        className="brutal-btn bg-brutal-yellow text-black px-6 py-3 text-sm"
      >
        Back to home
      </Link>
    </main>
  );
}

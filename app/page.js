import Link from "next/link";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col sm:flex-row items-center justify-evenly px-4 sm:gap-5">
      <section className="max-w-[600px]">
        <h1 className="text-[54px] font-bold sm:text-[56px]">
          Find your next favourite book
        </h1>
        <p className="sm:hidden font-normal text-2xl">
          A cosy corner of the web where readers discover hand‑picked titles
          across every genre, from timeless classics to hidden indie gems.
        </p>
        <p className="hidden sm:block font-normal text-2xl">
          Tiny Library is a cosy corner of the web where readers discover
          hand‑picked titles across every genre, from timeless classics to
          hidden indie gems.
        </p>
        <Link
          className="inline-block border-2 text-xl font-semibold p-1.25 mt-5 mb-2"
          href="/books"
        >
          Browse Books
        </Link>
      </section>
      <section>
        <img className="w-[420px] sm:w-[627px] " src="/hero-image.png" />
      </section>
    </main>
  );
}

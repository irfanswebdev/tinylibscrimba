import Link from "next/link";

export default function Home() {
  return (
    <main className="flex flex-col sm:flex-row items-center">
      <section>
        <h1>Find your next favourite book</h1>
        <p>
          A cosy corner of the web where readers discover hand‑picked titles
          across every genre, from timeless classics to hidden indie gems.
        </p>
        <Link className="inline-block border p-1" href="/books">
          Browse Books
        </Link>
      </section>
      <section>
        <img className="w-[420px] sm:w-[627px] " src="/hero-image.png" />
      </section>
    </main>
  );
}

import heroImg from "@/public/hero-image-square.png";
import Link from "next/link";

export default function About() {
  return (
    <main className="flex flex-col gap-3 min-w-full">
      <section className="flex flex-col gap-3">
        <div className="w-full max-w-[420px] sm:max-w-[500px] mx-auto overflow-hidden">
          <img
            className="w-full h-auto block"
            src={heroImg.src}
            alt="hero image"
          />
        </div>

        <div className="flex flex-col gap-3 items-center max-w-[600px]">
          <h3>About Tiny Library</h3>
          <h2>Small Shelf, big impact</h2>
          <p>
            Tiny Library started as a simple idea: make it easier for curious
            readers to actually find books  they’ll love, not just scroll 
            endless lists. Every title here is chosen with care, not algorithms.
          </p>
          <Link
            className="inline-block border-2 text-xl font-normal p-1.25 mt-5 mb-2 w-fit"
            href="/about/contact"
          >
            Contact Us
          </Link>
        </div>
      </section>

      <section className="flex flex-col gap-3">
        <div className="">
          <h2>Curated, not crowded</h2>
          <p>
            Tiny Library keeps the catalogue intentionally small so every book
            feels like a recommendation.
          </p>
        </div>

        <div className="">
          <h2>Easy to browse</h2>
          <p>
            Clear categories and simple descriptions make it quick to choose
            what you actually want to read next.
          </p>
        </div>

        <div className="">
          <h2>Readers first</h2>
          <p>
            Every part of Tiny Library is designed to help you spend less time
            searching and more time reading.
          </p>
        </div>
      </section>
      <section>
        <h2>Our Ethos</h2>
        <p>
          At Tiny Library, we believe a good book shouldn’t be hard to find.
          Our ethos is to create a small, carefully curated space
          where every title earns its place on the shelf and readers 
          can trust that anything they pick up is worth their time.
        </p>

        <hr />

        <p>
          Instead of overwhelming you  with thousands of options, Tiny Library
          focuses on a modest collection that feels personal and approachable.
          We want readers to feel like they’ve stepped into a cosy, well‑loved 
          library where someone has  already done the hard work of 
          sorting through the noise.
        </p>
      </section>
    </main>
  );
}

// src/app/home.js
import Image from "next/image";
import banner from "@/app/assets/genrebanner.jpg";
import { articleMetadata } from "@/utils/articleMetadata.mjs";

export const metadata = articleMetadata("/");

export default function Home() {
  return (
    <>
      <div className="article-intro">
        <h1 id="article-title" className="article-title">
          About
        </h1>

        <blockquote className="article-quote">
          “We shall see that at which dogs howl in the dark, and that at which cats prick up their ears after midnight.”
          <br />
          <span className="quote-credit">
            — H. P. Lovecraft
          </span>
        </blockquote>
      </div>

      {/* 2nd Banner Box with Image */}
      <div className="article-banner">
        <Image
          src={banner}
          alt="Atmospheric horror background"
          className="w-full h-auto object-cover"
          sizes="(min-width: 1440px) 1080px, (min-width: 900px) calc(100vw - 310px), calc(100vw - 32px)"
          priority
        />
      </div>

      {/* New Section Below Banners */}
      <section className="article-content">
        <div className="article-prose">
          <h3 id="about-this-site" className="article-section-title">About</h3>

          <h2 id="home">Home</h2>

          <p className="article-paragraph">
            This is a smaller sibling blog to my other site Fiction Map. It&lsquo;s a resource
            for writers looking to improve their craft and write scarier, better horror stories.
          </p>

          <p className="article-paragraph">
            Horror is a special genre. It is definable by what it does not possess:
            clear plot goals, antagonists, positive themes, tidy resolutions, and happy endings.
          </p>

          <p className="article-paragraph">
            ...Except for horror, where this is the goal.
          </p>

          <p className="article-paragraph">
            Special storytelling rules apply to horror, which are covered in this blog. I hope you find it useful!
          </p>

          <h2 id="blog">Blog</h2>

          <p className="article-paragraph">
            Below are key elements often used in horror storytelling to enhance tension and unsettle the audience.
          </p>

          <h2 id="contact">Contact</h2>

          <p className="article-paragraph">
            Below are key elements often used in horror storytelling to enhance tension and unsettle the audience.
          </p>
        </div>
      </section>
    </>
  );
}
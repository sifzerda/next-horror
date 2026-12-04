// src/app/techniques.js
import Comments from '@/components/Comments';
import Image from "next/image";
import techBanner from "@/app/assets/techbanner.jpg";
import { articleMetadata } from "@/utils/articleMetadata.mjs";

export const metadata = articleMetadata("/techniques");

function Techniques() {
  return (
    <>
      {/* 1st Banner Box */}
      <div className="article-intro">
        <h1 id="article-title" className="article-title">Techniques</h1>

        <blockquote className="article-quote">
          “It is a mistake to fancy that horror is associated inextricably with darkness, silence, and solitude.”
          <br />
          <span className="quote-credit">— H. P. Lovecraft</span>
        </blockquote>

        <blockquote className="article-quote">
          “More disturbing than the unknown is a distortion of the familiar.”
          <br />
          <span className="quote-credit">— Magic: The Gathering</span>
        </blockquote>
      </div>

      {/* 2nd Banner Box with Image */}
      <div className="article-banner">
        <Image
          src={techBanner}
          alt="Zombies against a red moon background"
          className="w-full h-auto object-cover"
          sizes="(min-width: 1440px) 1080px, (min-width: 900px) calc(100vw - 310px), calc(100vw - 32px)"
          priority
        />
      </div>

      {/* New Section Below Banners */}
      <section className="article-content">
        {/* Text Column */}
        <div className="article-prose">
          <h3 id="about-the-techniques" className="article-section-title">About the Techniques</h3>

          <h2 id="home">Home</h2>

          <p className="article-paragraph">
            These horror techniques leverage language, pacing, and atmosphere to provoke emotional and psychological responses.
            Carefully chosen words and imagery distort what’s familiar, creating unease and suspense in the reader’s mind.
          </p>

          <h2 id="blog">Blog</h2>

          <p className="article-paragraph">
            Below are key elements often used in horror storytelling to enhance tension and unsettle the audience.
          </p>

          <h2 id="contact">Contact</h2>

          <h1 data-pagefind-ignore className="comment-heading">Leave a Comment</h1>

          <Comments />

          {/* Back to Top Link */}
          <a data-pagefind-ignore href="#" className="secondary-button mt-6 inline-block">Back to Top</a>

        </div>

        {/* Vertical Boxes on the Right */}
        <div data-pagefind-ignore className="article-aside">
          {/* About Box */}
          <div className="article-aside-card">
            <div className="font-semibold mb-1 text-red-500">About</div>
            <p className="font-source-code-pro text-xs mt-1">Learn more about our story and mission.</p>
          </div>

          {/* Index Box */}
          <div className="article-aside-card">
            <div className="font-semibold mb-1 text-red-500">Index</div>
            <ol className="font-source-code-pro flex flex-col list-disc list-inside text-xs leading-tight">
              <li className="mb-px">
                <a href="#home" className="hover:underline">Home</a>
              </li>
              <li className="mb-px">
                <a href="#blog" className="hover:underline">Blog</a>
              </li>
              <li className="mb-px">
                <a href="#contact" className="hover:underline">Contact</a>
              </li>
            </ol>
          </div>

          {/* Also See Box */}
          <div className="article-aside-card">
            <div className="font-semibold mb-1 text-red-500">Also See</div>
            <ol className="font-source-code-pro flex flex-col list-disc list-inside text-xs leading-tight">
              <li className="mb-px">
                <a href="/types" className="hover:underline">Types</a>
              </li>
              <li className="mb-px">
                <a href="/scarywords" className="hover:underline">Scary Words</a>
              </li>
              <li className="mb-px">
                <a href="/tropes" className="hover:underline">Tropes</a>
              </li>
            </ol>
          </div>

        </div>


      </section>

    </>
  );
}

export default Techniques;

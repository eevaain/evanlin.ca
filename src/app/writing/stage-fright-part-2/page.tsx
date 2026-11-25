import type { Metadata } from "next";
import RedirectToSubstack from "./redirect-to-substack";

const articleTitle = "stage fright part 2";
const articleDescription = "continuation from stage fright";
const articlePath = "/writing/stage-fright-part-2";
const articleImage = "/stage-fright-part-2-performance.png";
const imageAlt = "Two musicians performing on guitar and piano at Charity Chords";
const articleUrl = "https://evanlin.substack.com/p/stage-fright-part-2";

export const metadata: Metadata = {
  title: `${articleTitle} | Evan Lin`,
  description: articleDescription,
  alternates: {
    canonical: articlePath,
  },
  openGraph: {
    title: articleTitle,
    description: articleDescription,
    type: "article",
    url: articlePath,
    publishedTime: "2026-11-24T00:00:00-05:00",
    authors: ["Evan Lin"],
    images: [
      {
        url: articleImage,
        width: 880,
        height: 576,
        alt: imageAlt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: articleTitle,
    description: articleDescription,
    images: [{ url: articleImage, alt: imageAlt }],
  },
};

export default function StageFrightPartTwoPage() {
  return (
    <main className="mx-auto max-w-2xl px-6 pt-2 md:pt-10">
      <RedirectToSubstack url={articleUrl} />
      <h1 className="mb-4 text-2xl font-semibold text-stone-900">
        Opening {articleTitle}…
      </h1>
      <a
        href={articleUrl}
        className="text-base text-red-900 underline underline-offset-4"
      >
        Continue to Substack
      </a>
    </main>
  );
}

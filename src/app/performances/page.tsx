import type { Metadata } from "next";
import VideoEmbed from "@/components/video-embed";

export const metadata: Metadata = {
  title: "🎤 | Evan Lin",
  description: "Some covers, impromptu music, and little performances by Evan Lin.",
};

const performances = [
  {
    id: "qU_o_l_DEOQ",
    title: "JANE DOE",
    description: "piano + guitar · duet",
    date: "February 2, 2026",
    dateTime: "2026-02-02",
    portrait: true,
  },
  {
    id: "kPQHZfojk6g",
    title: "country roads take me home",
    description: "duet",
    date: "March 21, 2025",
    dateTime: "2025-03-21",
    portrait: true,
  },
  {
    id: "eoYT94PhGyY",
    title: "fly me to the moon",
    description: "",
    date: "November 14, 2026",
    dateTime: "2026-11-14",
    portrait: false,
  },
  {
    id: "orjAbyUUVVA",
    title: "can’t take my eyes off you",
    description: "",
    date: "November 24, 2026",
    dateTime: "2026-11-24",
    portrait: false,
  },
  {
    id: "7LGwNQYGZlU",
    title: "光るなら",
    description: "impromptu recorder + guitar",
    date: "November 26, 2026",
    dateTime: "2026-11-26",
    portrait: false,
  },
];

export default function Performances() {
  return (
    <main className="mx-auto max-w-3xl pt-2 md:pt-10">
      <div className="max-w-2xl space-y-9 md:pr-10">
        <header className="space-y-3">
          <h1 className="text-xl text-red-900 md:text-2xl">a little live music 🎤</h1>
          <p className="text-base leading-relaxed text-stone-600">
            some covers, impromptu music, and little moments.
          </p>
        </header>

        <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2">
          {performances.map((performance) => (
            <section
              key={performance.id}
              className={`min-w-0 space-y-3 ${performance.portrait ? "" : "sm:col-span-2"}`}
              aria-labelledby={`video-${performance.id}`}
            >
              <div className={`space-y-1 ${performance.portrait ? "sm:min-h-24" : ""}`}>
                <h2 id={`video-${performance.id}`} className="text-base font-medium">
                  {performance.title}
                </h2>
                {performance.description && (
                  <p className="text-sm text-stone-600">{performance.description}</p>
                )}
                <time dateTime={performance.dateTime} className="block text-sm text-stone-500">
                  {performance.date}
                </time>
              </div>
              <VideoEmbed
                id={performance.id}
                title={performance.description ? `${performance.title} — ${performance.description}` : performance.title}
                portrait={performance.portrait}
              />
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}

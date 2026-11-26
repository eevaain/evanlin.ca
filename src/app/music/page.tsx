import type { Metadata } from "next";
import MusicPlayer from "@/components/music-player";
import "./music.css";

export const metadata: Metadata = {
  title: "🎧 | Evan Lin",
  description: "A little shuffle through the songs Evan keeps coming back to.",
};

export default function Music() {
  return (
    <main className="mx-auto max-w-3xl pt-2 md:pt-10">
      <div className="max-w-2xl space-y-7 md:pr-10">
        <header className="space-y-3">
          <h1 className="text-xl text-red-900 md:text-2xl">a little shuffle 🎧</h1>
          <p className="text-base leading-relaxed text-stone-600">
            some songs i keep coming back to. let me pick one for you.
          </p>
        </header>
        <MusicPlayer />
      </div>
    </main>
  );
}

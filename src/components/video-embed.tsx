"use client";

import { useState } from "react";

type VideoEmbedProps = {
  id: string;
  title: string;
  portrait?: boolean;
};

export default function VideoEmbed({ id, title, portrait = false }: VideoEmbedProps) {
  const [playing, setPlaying] = useState(false);

  return (
    <div
      className={`relative min-h-[200px] w-full overflow-hidden rounded-lg bg-stone-900 ${portrait ? "aspect-[9/16] max-w-[320px]" : "aspect-video"}`}
    >
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&playsinline=1&rel=0`}
          title={title}
          className="absolute inset-0 h-full w-full border-0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          aria-label={`Play ${title}`}
          className="group absolute inset-0 grid h-full w-full cursor-pointer place-items-center focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-white"
        >
          {/* YouTube hosts these thumbnails; the full player loads only on click. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
            alt=""
            width={480}
            height={360}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <span className="pointer-events-none absolute inset-0 bg-black/10 transition-colors group-hover:bg-black/20" />
          <span className="relative grid h-14 w-20 place-items-center rounded-xl bg-black/75 text-white shadow-md transition-colors group-hover:bg-black/90">
            <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M7 4.5 20 12 7 19.5v-15Z" fill="currentColor" />
            </svg>
          </span>
        </button>
      )}
    </div>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import songs from "@/data/songs.json";
import { shuffledSongIndices } from "@/lib/shuffle-songs";
import RetroTV from "@/components/retro-tv";
import {
  loadSpotifyEmbedApi,
  type SpotifyEmbedController,
} from "@/lib/spotify-embed";

const playlistUrl = "https://open.spotify.com/playlist/38zYwVmLhmzAfdkY3JV3ov";

export default function MusicPlayer() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState(false);
  const hostRef = useRef<HTMLDivElement>(null);
  const controllerRef = useRef<SpotifyEmbedController | null>(null);
  const readyRef = useRef(false);
  const selectedRef = useRef(0);
  const wantsPlaybackRef = useRef(false);
  const shuffledRef = useRef<number[]>([]);
  const selectedSong = songs[selectedIndex];

  useEffect(() => {
    let cancelled = false;
    let controller: SpotifyEmbedController | null = null;

    loadSpotifyEmbedApi()
      .then((api) => {
        if (cancelled || !hostRef.current) return;

        // Spotify replaces this node, so React owns only the outer container.
        const target = document.createElement("div");
        hostRef.current.replaceChildren(target);
        const initialIndex = selectedRef.current;

        api.createController(
          target,
          {
            uri: `spotify:track:${songs[initialIndex].id}`,
            width: "100%",
            height: 152,
          },
          (embed) => {
            if (cancelled) {
              embed.destroy();
              return;
            }

            controller = embed;
            controllerRef.current = embed;
            const iframe = hostRef.current?.querySelector("iframe");
            if (iframe) {
              iframe.title = "Spotify music player";
              iframe.allow = "autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture";
            }

            embed.addListener("ready", () => {
              if (cancelled || readyRef.current) return;
              readyRef.current = true;
              setReady(true);
              if (selectedRef.current !== initialIndex) {
                embed.loadEntity(`spotify:track:${songs[selectedRef.current].id}`);
              }
              if (wantsPlaybackRef.current) embed.play();
            });
          },
        );
      })
      .catch(() => {
        if (!cancelled) setError(true);
      });

    const timeout = window.setTimeout(() => {
      if (!cancelled && !readyRef.current) setError(true);
    }, 20000);

    return () => {
      cancelled = true;
      window.clearTimeout(timeout);
      readyRef.current = false;
      controllerRef.current = null;
      controller?.destroy();
    };
  }, []);

  function playSong(index: number) {
    selectedRef.current = index;
    wantsPlaybackRef.current = true;
    setSelectedIndex(index);

    if (readyRef.current && controllerRef.current) {
      controllerRef.current.loadEntity(`spotify:track:${songs[index].id}`);
      controllerRef.current.play();
    }
  }

  function playRandomSong() {
    if (shuffledRef.current.length === 0) {
      shuffledRef.current = shuffledSongIndices(songs.length, selectedRef.current);
    }
    playSong(shuffledRef.current.shift()!);
  }

  return (
    <div className="space-y-6">
      <p className="sr-only" aria-live="polite" aria-atomic="true">
        {selectedSong.title} by {selectedSong.artist}
      </p>

      <RetroTV channel={selectedIndex + 1} onNext={playRandomSong}>
        <div ref={hostRef} className="music-tv-player" />
        {!ready && !error && (
          <p role="status" className="music-tv-status">Loading Spotify…</p>
        )}
        {error && !ready && (
          <p role="status" className="music-tv-status">
            Spotify is taking a while to load. You can open this song below.
          </p>
        )}
      </RetroTV>

      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1">
        <a
          href={`https://open.spotify.com/track/${selectedSong.id}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block text-sm text-red-900 hover:underline"
        >
          open this song on Spotify
        </a>
        <a
          href={playlistUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block text-sm text-red-900 hover:underline"
        >
          the playlist on Spotify
        </a>
      </div>
    </div>
  );
}

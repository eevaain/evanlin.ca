"use client";

import { useEffect, useRef, useState } from "react";
import { preconnect, preload } from "react-dom";
import songs from "@/data/songs.json";
import { shuffledSongIndices } from "@/lib/shuffle-songs";
import RetroTV from "@/components/retro-tv";
import { loadSpotifyEmbedApi, type SpotifyEmbedController } from "@/lib/spotify-embed";

const playlistUrl = "https://open.spotify.com/playlist/38zYwVmLhmzAfdkY3JV3ov";

export default function MusicPlayer({ showLinks = true, shelf = false }: { showLinks?: boolean; shelf?: boolean }) {
  // Fetch the small bootstrap early without executing it before its callback exists.
  preconnect("https://open.spotify.com");
  preconnect("https://embed-cdn.spotifycdn.com");
  preload("https://open.spotify.com/embed/iframe-api/v1", { as: "script" });

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState(false);
  const hostRef = useRef<HTMLDivElement>(null);
  const controllerRef = useRef<SpotifyEmbedController | null>(null);
  const readyRef = useRef(false);
  const selectedRef = useRef(0);
  const initialSongChosenRef = useRef(false);
  const loadedUriRef = useRef(`spotify:track:${songs[0].id}`);
  const pendingPlaybackRef = useRef<string | null>(null);
  const shuffledRef = useRef<number[]>([]);
  const selectedSong = songs[selectedIndex];

  useEffect(() => {
    let cancelled = false;
    let controller: SpotifyEmbedController | null = null;

    // Choose in the browser so the cached HTML stays safe to hydrate.
    if (!initialSongChosenRef.current) {
      initialSongChosenRef.current = true;
      const index = Math.floor(Math.random() * songs.length);
      selectedRef.current = index;
      setSelectedIndex(index);
    }

    loadSpotifyEmbedApi()
      .then((api) => {
        if (cancelled || !hostRef.current) return;

        // Spotify replaces this node, so React owns only the outer container.
        const target = document.createElement("div");
        hostRef.current.replaceChildren(target);
        const initialIndex = selectedRef.current;
        loadedUriRef.current = `spotify:track:${songs[initialIndex].id}`;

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
              if (cancelled) return;
              readyRef.current = true;
              setReady(true);
              setError(false);

              const selectedUri = `spotify:track:${songs[selectedRef.current].id}`;
              if (loadedUriRef.current !== selectedUri) {
                loadedUriRef.current = selectedUri;
                embed.loadEntity(selectedUri);
                return;
              }

              // Each track gets a new ready event. Retry the click's play request
              // once it is ready, then leave the player's pause control alone.
              if (pendingPlaybackRef.current === selectedUri) embed.play();
            });

            embed.addListener("playback_update", ({ data }) => {
              if (!cancelled && data.playingURI === pendingPlaybackRef.current && !data.isPaused) {
                pendingPlaybackRef.current = null;
              }
            });
          },
        );
      })
      .catch(() => {
        if (!cancelled) {
          setError(true);
        }
      });

    const timeout = window.setTimeout(() => {
      if (!cancelled && !readyRef.current) {
        setError(true);
      }
    }, 20000);

    return () => {
      cancelled = true;
      window.clearTimeout(timeout);
      readyRef.current = false;
      controllerRef.current = null;
      pendingPlaybackRef.current = null;
      controller?.destroy();
    };
  }, []);

  function playSong(index: number) {
    initialSongChosenRef.current = true;
    const uri = `spotify:track:${songs[index].id}`;
    selectedRef.current = index;
    pendingPlaybackRef.current = uri;
    setSelectedIndex(index);

    if (readyRef.current && controllerRef.current) {
      loadedUriRef.current = uri;
      controllerRef.current.loadEntity(uri);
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

      <RetroTV channel={selectedIndex + 1} onNext={playRandomSong} shelf={shelf}>
        <div className="music-tv-player" aria-busy={!ready && !error}>
          <div ref={hostRef} className="music-tv-embed" />
          {!ready && !error && (
            <p role="status" className="music-tv-status">Loading Spotify…</p>
          )}
          {error && !ready && (
            <div role="status" className="music-tv-status">
              <div>
                <p>Spotify is taking a while to load.</p>
                <a
                  href={`https://open.spotify.com/track/${selectedSong.id}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-block underline"
                >
                  open this song on Spotify
                </a>
              </div>
            </div>
          )}
        </div>
      </RetroTV>

      {showLinks && (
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
      )}
    </div>
  );
}

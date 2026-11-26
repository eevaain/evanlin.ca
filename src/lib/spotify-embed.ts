export interface SpotifyPlaybackState {
  playingURI: string;
  isPaused: boolean;
  isBuffering: boolean;
  duration: number;
  position: number;
}

export interface SpotifyPlaybackUpdateEvent {
  data: SpotifyPlaybackState;
}

export interface SpotifyPlaybackStartedEvent {
  data: { playingURI: string };
}

interface SpotifyEmbedEvents {
  ready: undefined;
  playback_update: SpotifyPlaybackUpdateEvent;
  playback_started: SpotifyPlaybackStartedEvent;
}

export interface SpotifyEmbedController {
  loadEntity(uriOrUrl: string, preferVideo?: boolean, startAt?: number): void;
  play(): void;
  pause(): void;
  destroy(): void;
  addListener<Event extends keyof SpotifyEmbedEvents>(
    event: Event,
    listener: (event: SpotifyEmbedEvents[Event]) => void,
  ): void;
  removeListener<Event extends keyof SpotifyEmbedEvents>(
    event: Event,
    listener?: (event: SpotifyEmbedEvents[Event]) => void,
  ): void;
}

export interface SpotifyEmbedOptions {
  uri?: string;
  url?: string;
  width?: string | number;
  height?: string | number;
}

export interface SpotifyEmbedApi {
  createController(
    element: HTMLElement,
    options: SpotifyEmbedOptions,
    callback: (controller: SpotifyEmbedController) => void,
  ): void;
}

declare global {
  interface Window {
    onSpotifyIframeApiReady?: (api: SpotifyEmbedApi) => void;
    __evanSpotifyEmbedApi?: SpotifyEmbedApi;
    __evanSpotifyEmbedPromise?: Promise<SpotifyEmbedApi>;
  }
}

const scriptUrl = "https://open.spotify.com/embed/iframe-api/v1";

// Keep the shared script alive across route changes and React Strict Mode remounts.
export function loadSpotifyEmbedApi(): Promise<SpotifyEmbedApi> {
  if (typeof window === "undefined") {
    return Promise.reject(new Error("The Spotify player needs a browser."));
  }

  if (window.__evanSpotifyEmbedApi) {
    return Promise.resolve(window.__evanSpotifyEmbedApi);
  }
  if (window.__evanSpotifyEmbedPromise) {
    return window.__evanSpotifyEmbedPromise;
  }

  const pending = new Promise<SpotifyEmbedApi>((resolve, reject) => {
    const previousReady = window.onSpotifyIframeApiReady;
    const existing = document.querySelector<HTMLScriptElement>(
      `script[src="${scriptUrl}"]`,
    );
    const script = existing ?? document.createElement("script");
    let settled = false;

    const cleanup = () => {
      window.clearTimeout(timeout);
      script.removeEventListener("error", onError);
      if (window.onSpotifyIframeApiReady === onReady) {
        window.onSpotifyIframeApiReady = previousReady;
      }
    };

    const fail = (error: Error) => {
      if (settled) return;
      settled = true;
      cleanup();
      script.remove();
      reject(error);
    };

    const onError = () => {
      fail(new Error("Spotify could not load. Please try again."));
    };

    const onReady = (api: SpotifyEmbedApi) => {
      if (settled) return;
      settled = true;
      window.__evanSpotifyEmbedApi = api;
      cleanup();
      resolve(api);
      previousReady?.(api);
    };

    const timeout = window.setTimeout(() => {
      fail(new Error("Spotify took too long to load. Please try again."));
    }, 15_000);

    window.onSpotifyIframeApiReady = onReady;
    script.addEventListener("error", onError, { once: true });

    if (!existing) {
      try {
        script.src = scriptUrl;
        script.async = true;
        document.head.appendChild(script);
      } catch {
        fail(new Error("Spotify could not load. Please try again."));
      }
    }
  });

  window.__evanSpotifyEmbedPromise = pending;
  // A failed request must not poison subsequent attempts.
  void pending.catch(() => {
    if (window.__evanSpotifyEmbedPromise === pending) {
      delete window.__evanSpotifyEmbedPromise;
    }
  });

  return pending;
}

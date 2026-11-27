import { useId, type ReactNode } from "react";
import RadioShelf from "@/components/radio-shelf";
import shelfStyles from "./radio-shelf.module.css";
import "./retro-tv.css";

type RetroTVProps = {
  children: ReactNode;
  channel: number;
  onNext: () => void;
  shelf?: boolean;
};

export default function RetroTV({ children, channel, onNext, shelf = false }: RetroTVProps) {
  const id = useId().replace(/:/g, "");

  return (
    <div className={`music-tv-container ${shelf ? shelfStyles.mount : ""}`}>
      <section className="music-tv" aria-label="Retro television music player">
        <svg
          className="music-tv-chassis"
          viewBox="0 0 720 360"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={`${id}-case`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#60655f" />
              <stop offset="0.45" stopColor="#51564f" />
              <stop offset="1" stopColor="#444940" />
            </linearGradient>
          </defs>
          <rect x="2" y="2" width="716" height="356" rx="26" fill={`url(#${id}-case)`} stroke="#33382f" strokeWidth="3" vectorEffect="non-scaling-stroke" />
          <rect x="8" y="8" width="704" height="344" rx="21" fill="none" stroke="#ffffff" strokeOpacity="0.12" vectorEffect="non-scaling-stroke" />
          <path d="M30 12H690" stroke="#ffffff" strokeOpacity="0.15" vectorEffect="non-scaling-stroke" />
        </svg>

        <div className="music-tv-grid">
          <div className="music-tv-screen">
            <div className="music-tv-screen-top" aria-hidden="true">
              <span>CH. {String(channel).padStart(2, "0")}</span>
              <span>STEREO</span>
            </div>
            {children}
          </div>

          <div className="music-tv-controls">
            <div className="music-tv-button-group">
              <button
                type="button"
                className="music-tv-next"
                onClick={onNext}
                aria-label="Play next random song"
                title="Play next random song"
              >
                <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
                  <path d="M6 5.5 15 12l-9 6.5V5.5Z" fill="currentColor" />
                  <path d="M18 5.5v13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </button>
              <span className="music-tv-button-label" aria-hidden="true">next song</span>
            </div>

            <svg className="music-tv-speaker" viewBox="0 0 60 100" aria-hidden="true">
              {Array.from({ length: 13 }, (_, index) => (
                <path
                  key={index}
                  d={`M7 ${8 + index * 7}H53`}
                  stroke="#282d25"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              ))}
            </svg>
          </div>

          <div className="music-tv-bottom" aria-hidden="true">
            <div className="music-tv-brand"><span className="music-tv-led" />EVAN / STEREO</div>
            <div className="music-tv-tape">
              <svg viewBox="0 0 160 22" preserveAspectRatio="none">
                <rect x="1" y="1" width="158" height="20" rx="3" fill="#383e34" stroke="#70756c" />
                <path d="M9 8H151M9 10H151" stroke="#22271f" strokeWidth="2" />
                <path d="M65 16H95" stroke="#73786e" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
              <span>VHS</span>
            </div>
          </div>
        </div>
        <div className="music-tv-feet" aria-hidden="true"><span /><span /></div>
      </section>
      {shelf && <RadioShelf />}
    </div>
  );
}

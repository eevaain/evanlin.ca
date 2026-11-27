import { useId } from "react";
import styles from "./radio-shelf.module.css";

export default function RadioShelf() {
  const id = useId().replace(/:/g, "");

  return (
    <svg
      className={styles.shelf}
      viewBox="0 0 720 74"
      preserveAspectRatio="none"
      data-radio-shelf=""
      data-contact-y="18"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={`${id}-top`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#a47c56" />
          <stop offset="1" stopColor="#8b6341" />
        </linearGradient>
        <linearGradient id={`${id}-front`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#805737" />
          <stop offset="1" stopColor="#654329" />
        </linearGradient>
      </defs>

      {/* Both depth axes converge at (360, -336), including the brackets. */}
      <path d="m126 36 15.1-24v58Zm468 0-15.1-24v58Z" fill="#4d3525" />
      <path d="M114 36h12l15.1 34h-11.23Zm492 0h-12l-15.1 34h11.23Z" fill="#795236" />

      <path d="M24 0h672l24 24H0Z" fill={`url(#${id}-top)`} />
      <path d="M0 24h720v12H0Z" fill={`url(#${id}-front)`} />
      <path d="M1 24h718" stroke="#bc946c" strokeOpacity=".65" />
      <path d="M0 35h720" stroke="#4c3221" strokeWidth="2" />

      <g fill="none" stroke="#d1ac80" strokeWidth=".7" opacity=".28">
        <path d="M29 5c70-3 108 4 184 1s119-3 188 0 158-2 221-1l68 1" />
        <path d="M22 13c124-4 193 2 305-1s247 1 386 0" />
        <path d="M12 20c87-3 124 3 208 0s136 2 209 0 146 2 271 0" />
        <path d="M9 29c100-3 183 2 278-1s171 3 239 0 105 1 182 0" />
        <path d="M462 8c11-3 24-2 31 0-9 2-22 3-31 0Z" />
      </g>
    </svg>
  );
}

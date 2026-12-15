
"use client";

import { useState } from "react";
import {
  FaSpotify,
  FaSnowflake,
  FaGuitar,
  FaHeadphones,
} from "react-icons/fa6";
import { dictionaries, type Locale } from "../../lib/i18n";

const tracks = [
  {
    title: "Show Me How",
    artist: "Men I Trust",
    id: "75IQVo8hqI1iwVZyvkN2VT",
    url: "https://open.spotify.com/track/75IQVo8hqI1iwVZyvkN2VT",
  },
  {
    title: "Numb",
    artist: "Men I Trust",
    id: "6Ijmj8Z0L31hCp5pLZnT5U",
    url: "https://open.spotify.com/track/6Ijmj8Z0L31hCp5pLZnT5U",
  },
  {
    title: "Lauren",
    artist: "Men I Trust",
    id: "62zFcDLa1CjCY9yp6VO4ga",
    url: "https://open.spotify.com/track/62zFcDLa1CjCY9yp6VO4ga",
  },
];

export default function SpotifyPlayer({ locale }: { locale: Locale }) {
  const t = dictionaries[locale].spotify;
  const [isOpen, setIsOpen] = useState(false);
  const [selectedTrack, setSelectedTrack] = useState(0);
  // Load the embed only after the popup is first opened, then keep it
  // mounted so music keeps playing when the popup closes.
  const [hasOpened, setHasOpened] = useState(false);

  const currentTrack = tracks[selectedTrack];

  return (
    <div className="spotify-wrapper">
      {/* Spotify Trigger */}
      <button
        type="button"
        className="spotify-trigger"
        onClick={() => {
          setIsOpen((value) => !value);
          setHasOpened(true);
        }}
        aria-label={t.open}
        title="Spotify"
        aria-expanded={isOpen}
      >
        {/* Spotify Logo - Always Visible */}
        <FaSpotify
          size={25}
          className="spotify-icon"
        />

        <svg
          className="social-hover-line"
          viewBox="0 0 40 26"
          aria-hidden="true"
        >
          <path d="M2 13 C8 24 24 25 30 14 C36 3 23 0 16 5 C8 11 15 20 24 17 C30 16 35 11 38 7" />
        </svg>
      </button>

      {/* Spotify Popup */}
      <div
        className={`spotify-popup ${
          isOpen ? "is-open" : "is-closed"
        }`}
        data-lenis-prevent
      >
        <div className="spotify-popup-header">
          <div>
            <span className="spotify-eyebrow">
              {t.nowPlaying}
            </span>
            <h3>{t.change}</h3>
          </div>

          <button
            type="button"
            className="spotify-close"
            onClick={() => setIsOpen(false)}
            aria-label={t.close}
          >
            ×
          </button>
        </div>

        {/* Track Selection */}
        <div className="spotify-moods">
          <button
            type="button"
            className={selectedTrack === 0 ? "active" : ""}
            onClick={() => setSelectedTrack(0)}
            aria-label="Show Me How"
          >
            <FaSnowflake />
          </button>

          <button
            type="button"
            className={selectedTrack === 1 ? "active" : ""}
            onClick={() => setSelectedTrack(1)}
            aria-label="Numb"
          >
            <FaGuitar />
          </button>

          <button
            type="button"
            className={selectedTrack === 2 ? "active" : ""}
            onClick={() => setSelectedTrack(2)}
            aria-label="Lauren"
          >
            <FaHeadphones />
          </button>
        </div>

        <div className="spotify-divider" />

        <div className="spotify-section-title">
          <FaSpotify size={21} />
          <span>{t.top}</span>
        </div>

        {/* Current Track */}
        <div className="spotify-track">
          <div className="spotify-track-info">
            <strong>{currentTrack.title}</strong>
            <span>{currentTrack.artist}</span>
          </div>
        </div>

        {/* Spotify Embed */}
        <div className="spotify-embed-player">
          {hasOpened && (
            <iframe
              key={currentTrack.id}
              src={`https://open.spotify.com/embed/track/${currentTrack.id}`}
              title={t.trackTitle(currentTrack.title, currentTrack.artist)}
              width="100%"
              height="152"
              loading="lazy"
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            />
          )}
        </div>

        {/* Listen on Spotify */}
        <a
          className="spotify-listen"
          href={currentTrack.url}
          target="_blank"
          rel="noopener noreferrer"
        >
          {t.listen}
        </a>
      </div>
    </div>
  );
}

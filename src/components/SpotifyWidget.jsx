import { useState } from "react";

// Replace with your own Spotify Playlist ID (from https://spotify.com...)
const SPOTIFY_PLAYLIST_ID = "37i9dQZF1DWWQRwui0ExPn"; // Lo-Fi Beats

export function SpotifyWidget() {
  const [isOn, setIsOn] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);

  const handleMainButtonClick = () => {
    if (!isOn) {
      // Turn ON and show player
      setIsOn(true);
      setIsMinimized(false);
    } else if (isMinimized) {
      // Re-click MUSIC when minimized -> expand player while keeping audio running
      setIsMinimized(false);
    } else {
      // Turn OFF and stop audio
      setIsOn(false);
      setIsMinimized(false);
    }
  };

  return (
    <div className="fixed right-4 bottom-4 z-40 flex flex-col items-end gap-2.5 font-[Aldrich]">
      {/* Fixed-Size Frosted Glass Spotify Player Panel (Stays mounted when minimized so audio keeps playing) */}
      {isOn && (
        <div
          className={`w-72 overflow-hidden rounded-2xl border border-white/15 bg-[#0a0a0a]/90 p-2.5 shadow-2xl backdrop-blur-2xl transition-all duration-300 sm:w-80 ${
            isMinimized
              ? "pointer-events-none h-0 scale-95 border-transparent p-0 opacity-0"
              : "h-auto scale-100 opacity-100"
          }`}
        >
          <div className="mb-2 flex items-center justify-between px-1 text-[10px] tracking-widest text-gray-400">
            <span className="flex items-center gap-1.5">
              <span className="size-1.5 animate-pulse rounded-full bg-green-400"></span>
              SPOTIFY MUSIC
            </span>

            {/* Minimize Button */}
            <button
              type="button"
              onClick={() => setIsMinimized(true)}
              aria-label="Minimize Spotify player"
              title="Minimize (keep playing)"
              className="flex cursor-pointer items-center gap-1 rounded-md border border-white/15 bg-white/5 px-2 py-0.5 text-[10px] font-bold text-gray-300 transition hover:border-white/40 hover:bg-white hover:text-black"
            >
              <span>MINIMIZE</span>
              <span>—</span>
            </button>
          </div>

          <iframe
            title="Spotify Background Playlist"
            src={`https://open.spotify.com/embed/playlist/7LDraiCPNyNbs1lMQfljtF?utm_source=generator&si=e80840c3a4ee49d8`}
            width="100%"
            height="152"
            frameBorder="0"
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            loading="lazy"
            className="rounded-xl"
          />
        </div>
      )}

      {/* Single Fixed-Size Floating MUSIC Toggle Pill */}
      <button
        type="button"
        onClick={handleMainButtonClick}
        aria-label={
          !isOn
            ? "Turn on Spotify player"
            : isMinimized
              ? "Re-open Spotify player"
              : "Turn off Spotify player"
        }
        className={`flex h-11 w-40 cursor-pointer items-center justify-between rounded-2xl border px-3.5 text-xs font-bold tracking-wider shadow-2xl backdrop-blur-2xl transition-all duration-300 active:scale-95 ${
          isOn
            ? "border-green-400/50 bg-green-500/15 text-white hover:bg-green-500/25"
            : "border-white/15 bg-white/5 text-gray-300 hover:border-white/40 hover:bg-white/10 hover:text-white"
        }`}
      >
        <span className="flex items-center gap-2">
          <svg
            viewBox="0 0 24 24"
            className={`size-4 shrink-0 ${isOn ? "text-green-400" : "text-gray-400"}`}
            fill="currentColor"
          >
            <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" />
          </svg>
          <span>MUSIC</span>
        </span>

        <span
          className={`rounded-md px-2 py-0.5 text-[10px] font-extrabold tracking-widest ${
            isOn
              ? "bg-green-400 text-black"
              : "border border-white/15 bg-black/50 text-gray-400"
          }`}
        >
          {!isOn ? "OFF" : isMinimized ? "MIN" : "ON"}
        </span>
      </button>
    </div>
  );
}

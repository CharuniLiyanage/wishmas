import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Volume2, VolumeX } from "lucide-react";

import assetPath from "../utils/assetPath";

export default function MusicPlayer() {
  const audioRef = useRef(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const audio = audioRef.current;

    if (!audio) return;

    // Set background music volume to 25%
    audio.volume = 0.25;

    // Restore saved music preference
    const savedPreference = localStorage.getItem(
      "wishmas-music"
    );

    if (savedPreference === "on") {
      audio.play().catch(() => {
        // Browser may require user interaction first
        setIsPlaying(false);
      });
    }
  }, []);

  const toggleMusic = async () => {
    const audio = audioRef.current;

    if (!audio) return;

    setError("");

    if (!audio.paused) {
      audio.pause();

      localStorage.setItem("wishmas-music", "off");
    } else {
      try {
        await audio.play();

        localStorage.setItem("wishmas-music", "on");
      } catch (err) {
        console.error("Music playback failed:", err);

        setError("Unable to play Christmas music.");
        setIsPlaying(false);
      }
    }
  };

  return (
    <div className="relative">

      {/* Background Audio */}
      <audio
        ref={audioRef}
        src={assetPath("music/christmas.mp3")}
        loop
        preload="none"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onError={() => {
          setIsPlaying(false);
          setError("Christmas music file could not be loaded.");
        }}
      />

      {/* Music Control Button */}
      <motion.button
        type="button"
        onClick={toggleMusic}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        aria-label={
          isPlaying
            ? "Pause Christmas music"
            : "Play Christmas music"
        }
        aria-pressed={isPlaying}
        title={
          isPlaying
            ? "Pause Christmas music"
            : "Play Christmas music"
        }
        className={`relative flex h-10 w-10 items-center justify-center rounded-full border transition-all duration-300 ${
          isPlaying
            ? "border-[#FFD700] bg-[#C41E3A] text-[#FFE9A7] shadow-lg shadow-red-500/30"
            : "border-[#D4AF37]/50 bg-transparent text-[#FFE9A7] hover:bg-white/10"
        }`}
      >
        {isPlaying ? (
          <Volume2 size={19} />
        ) : (
          <VolumeX size={19} />
        )}

        {/* Animated Playing Indicator */}
        {isPlaying && (
          <motion.span
            animate={{
              scale: [1, 1.5, 1],
              opacity: [0.8, 0, 0.8],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="pointer-events-none absolute inset-0 rounded-full border border-[#FFD700]"
          />
        )}
      </motion.button>

      {/* Error Message */}
      {error && (
        <div
          role="alert"
          className="absolute right-0 top-14 z-50 w-56 rounded-xl border border-red-300 bg-[#C41E3A] p-3 text-xs text-white shadow-xl"
        >
          {error}
        </div>
      )}

    </div>
  );
}
import {
  Component,
  useState,
  useEffect,
  useRef,
  useCallback,
} from "react";

import {
  Link,
  useSearchParams,
} from "react-router-dom";

import {
  motion,
  AnimatePresence,
} from "framer-motion";

import {
  Gift,
  Sparkles,
  Heart,
  RotateCcw,
  Volume2,
  VolumeX,
  Share2,
  ArrowRight,
  Copy,
  Check,
} from "lucide-react";

import confetti from "canvas-confetti";

import ChristmasWorld from "../components/christmas-magic/scenes/ChristmasWorld";
import SnowGlobeScene from "../components/christmas-magic/scenes/SnowGlobeScene";
import MagicGift from "../components/christmas-magic/scenes/MagicGift";

import assetPath from "../utils/assetPath";

const DEFAULT_WISH =
  "May your Christmas be filled with love, happiness, beautiful memories and magical moments. Wishing you and your family a Merry Christmas!";

// ================= ERROR BOUNDARY =================

class SceneErrorBoundary extends Component {
  constructor(props) {
    super(props);

    this.state = {
      hasError: false,
    };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="relative flex h-full w-full items-center justify-center overflow-hidden">
          <img
            src={assetPath("images/christmas-hero.png")}
            alt="Christmas village"
            className="absolute inset-0 h-full w-full object-cover"
          />

          <div className="absolute inset-0 bg-[#07172F]/50" />

          <p className="relative rounded-xl bg-black/50 px-4 py-3 text-center text-xs text-white">
            3D preview unavailable.
            Your Christmas wish is still waiting!
          </p>
        </div>
      );
    }

    return this.props.children;
  }
}

// ================= MAIN PAGE =================

export default function ChristmasSurprise() {
  const [searchParams] = useSearchParams();

  const sender = (
    searchParams.get("from") || ""
  ).trim().slice(0, 40);

  const message = (
    searchParams.get("message") || DEFAULT_WISH
  ).trim().slice(0, 300) || DEFAULT_WISH;

  const musicEnabled =
    searchParams.get("music") !== "off";

  const [stage, setStage] = useState("intro");
  const [playing, setPlaying] = useState(false);
  const [copied, setCopied] = useState(false);
  const [shareStatus, setShareStatus] = useState("");
  const [sceneKey, setSceneKey] = useState(0);

  const wishRef = useRef(null);
  const audioRef = useRef(null);
  const revealedRef = useRef(false);

  const giftOpened =
    stage === "opening" || stage === "wish";

  useEffect(() => {
    if (stage === "intro" || stage === "world") {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, [stage]);

  // ================= MUSIC =================

  useEffect(() => {
    const audio = audioRef.current;

    if (audio) {
      audio.volume = 0.25;
    }

    return () => {
      audio?.pause();
    };
  }, []);

  const playMusic = async () => {
    if (!audioRef.current) return;

    try {
      await audioRef.current.play();
    } catch {
      setPlaying(false);
    }
  };

  const toggleMusic = () => {
    if (!audioRef.current) return;

    if (audioRef.current.paused) {
      playMusic();
    } else {
      audioRef.current.pause();
    }
  };

  // ================= START SURPRISE =================

  const startSurprise = () => {
    setStage("world");

    if (musicEnabled) {
      playMusic();
    }
  };

  // ================= GIFT OPENING =================

  const openGift = () => {
    if (stage !== "world") return;

    setStage("opening");
  };

  // ================= REVEAL WISH =================

  const revealWish = useCallback(() => {
    if (revealedRef.current) return;

    revealedRef.current = true;

    setStage("wish");

    const colors = [
      "#C41E3A",
      "#165B33",
      "#D4AF37",
      "#FFFFFF",
      "#FFE9A7",
    ];

    confetti({
      particleCount: 150,
      spread: 100,
      origin: { y: 0.6 },
      colors,
      disableForReducedMotion: true,
    });

    confetti({
      particleCount: 70,
      angle: 60,
      spread: 65,
      origin: { x: 0, y: 0.7 },
      colors,
      disableForReducedMotion: true,
    });

    confetti({
      particleCount: 70,
      angle: 120,
      spread: 65,
      origin: { x: 1, y: 0.7 },
      colors,
      disableForReducedMotion: true,
    });
  }, []);

  // Fallback if the 3D animation cannot complete.

  useEffect(() => {
    if (stage !== "opening") return;

    const timer = setTimeout(
      revealWish,
      4000
    );

    return () => clearTimeout(timer);
  }, [stage, revealWish]);

  useEffect(() => {
    if (stage !== "wish") return;
    const timer = setTimeout(() => {
      wishRef.current?.scrollIntoView({ block: "start", behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
    }, 750);
    return () => clearTimeout(timer);
  }, [stage]);

  // ================= REPLAY =================

  const replaySurprise = () => {
    revealedRef.current = false;

    setStage("intro");
    setSceneKey((previous) => previous + 1);
    setCopied(false);
    setShareStatus("");

    confetti.reset();

    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
  };

  // ================= SHARE =================

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(
        window.location.href
      );

      setCopied(true);
      setShareStatus("Magic link copied!");
    } catch {
      setShareStatus(
        "Please copy the link from your browser address bar."
      );
    }
  };

  const shareSurprise = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: "A Magical Christmas Surprise",
          text: "Open this little Christmas surprise! 🎄",
          url: window.location.href,
        });
      } catch (error) {
        if (error.name !== "AbortError") {
          await copyLink();
        }
      }
    } else {
      await copyLink();
    }
  };

  return (
    <div className="relative min-h-[100svh] overflow-x-clip bg-[#07172F] font-body text-white">

      {/* BACKGROUND MUSIC */}

      <audio
        ref={audioRef}
        src={assetPath("music/christmas.mp3")}
        loop
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={() => setPlaying(false)}
      />

      {/* BRANDING */}

      <div className="absolute left-5 top-5 z-30">

        <Link
          to="/"
          className="font-heading text-xl font-bold text-[#FFE9A7] md:text-2xl"
        >
          🎄 Wishmas
        </Link>

      </div>

      {/* MUSIC CONTROL */}

      <button
        onClick={toggleMusic}
        aria-label={
          playing ? "Mute music" : "Play music"
        }
        className="absolute right-5 top-5 z-30 flex h-11 w-11 items-center justify-center rounded-full border border-[#D4AF37]/50 bg-[#07172F]/80 text-[#FFE9A7] backdrop-blur-md"
      >
        {playing ? (
          <Volume2 size={20} />
        ) : (
          <VolumeX size={20} />
        )}
      </button>

      <AnimatePresence mode="wait">

        {/* ================= INTRO ================= */}

        {stage === "intro" ? (
          <motion.section
            key={`intro-${sceneKey}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7 }}
            className="relative flex min-h-[100svh] flex-col items-center justify-center px-5 pb-10 pt-24 text-center"
          >

            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,#254C64_0%,#07172F_70%)]" />

            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="relative z-10"
            >

              <p className="text-xs font-semibold tracking-[0.3em] text-[#FFE9A7]">
                A SPECIAL CHRISTMAS DELIVERY
              </p>

              <h1 className="mx-auto mt-5 max-w-3xl font-heading text-3xl font-bold leading-tight text-[#FFE9A7] sm:text-4xl md:text-6xl">
                Someone Sent You
                <br />
                Christmas Magic!
              </h1>

              <p className="mt-4 text-sm text-white/75 md:text-base">
                A little surprise is waiting just for you.
              </p>

            </motion.div>

            {/* SNOW GLOBE */}

            <div className="relative h-[clamp(220px,75vw,390px)] w-full max-w-xl">

              <SceneErrorBoundary>
                <SnowGlobeScene />
              </SceneErrorBoundary>

            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="relative z-10"
            >

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={startSurprise}
                className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-[#FFE9A7] bg-[#C41E3A] px-5 py-4 sm:px-7 font-semibold text-white shadow-[0_0_35px_rgba(212,175,55,0.25)]"
              >
                <Gift size={23} className="shrink-0" />

                Open My Surprise

                <Sparkles size={20} className="shrink-0" />
              </motion.button>

              <p className="mt-5 text-xs text-white/50">
                A little magic. A lot of love.
              </p>

            </motion.div>

          </motion.section>
        ) : (

          /* ================= CHRISTMAS WORLD ================= */

          <motion.section
            key={`world-${sceneKey}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="relative flex min-h-[100svh] flex-col"
          >

            {/* 3D WORLD */}

            <div className="relative order-2 h-[clamp(240px,75vw,420px)] w-full shrink-0 overflow-hidden sm:h-[420px] lg:h-[500px]">

              <SceneErrorBoundary>

                <ChristmasWorld
                  celebrated={stage === "wish"}
                >

                  <MagicGift
                    position={[0, 0, 3]}
                    opened={giftOpened}
                    onOpen={openGift}
                    onReveal={revealWish}
                  />

                </ChristmasWorld>

              </SceneErrorBoundary>

            </div>

            {/* GRADIENT */}

            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#07172F]/30 via-transparent to-[#07172F]/40" />

            {/* TOP HEADING */}

            <div className="pointer-events-none relative z-10 order-1 px-4 pb-3 pt-24 text-center">

              <motion.h1
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="font-heading text-3xl font-bold text-[#FFE9A7] drop-shadow-xl md:text-5xl"
              >
                {stage === "wish"
                  ? "Christmas Magic!"
                  : "Welcome to Christmas Wonderland!"}
              </motion.h1>

              {stage === "world" && (
                <p className="mt-3 text-sm text-white/85">
                  Santa has a special gift for you!
                </p>
              )}

            </div>


            {/* BOTTOM CONTENT */}

            <div className="relative z-10 order-3 mx-auto w-full max-w-3xl px-4 pb-8 pt-5 text-center md:pb-12">

              <AnimatePresence mode="wait">

                {/* UNOPENED GIFT */}

                {stage === "world" && (
                  <motion.div
                    key="unopened"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                  >

                    <p className="mb-4 text-sm text-[#FFE9A7]">
                      Tap the magical gift to discover your wish.
                    </p>

                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={openGift}
                      className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-[#FFE9A7] bg-[#C41E3A] px-5 py-4 sm:px-8 font-semibold text-white shadow-2xl"
                    >
                      <Gift size={23} className="shrink-0" />

                      Unwrap My Gift

                      <Sparkles size={20} className="shrink-0" />
                    </motion.button>

                  </motion.div>
                )}

                {/* OPENING ANIMATION */}

                {stage === "opening" && (
                  <motion.div
                    key="opening"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="py-6"
                  >

                    <motion.div
                      animate={{
                        scale: [1, 1.2, 1],
                        rotate: [0, 15, -15, 0],
                      }}
                      transition={{
                        duration: 1.5,
                        repeat: Infinity,
                      }}
                      className="mx-auto mb-4 w-fit text-5xl"
                    >
                      ✨
                    </motion.div>

                    <p className="font-heading text-2xl font-bold text-[#FFE9A7]">
                      Unwrapping Christmas Magic...
                    </p>

                  </motion.div>
                )}

                {/* PERSONALIZED WISH */}

                {stage === "wish" && (
                  <motion.div
                    key="wish"
                     ref={wishRef}
                    initial={{
                      opacity: 0,
                      scale: 0.85,
                      y: 30,
                    }}
                    animate={{
                      opacity: 1,
                      scale: 1,
                      y: 0,
                    }}
                    transition={{ duration: 0.7 }}
                    className="mx-auto w-full min-w-0 max-w-2xl scroll-mt-4 rounded-3xl border border-[#D4AF37]/70 bg-[#07172F]/85 p-5 shadow-[0_0_45px_rgba(212,175,55,0.15)] backdrop-blur-lg md:p-8"
                  >

                    <motion.div
                      animate={{
                        scale: [1, 1.12, 1],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                      }}
                      className="mb-4 text-4xl"
                    >
                      🎄❤️🎄
                    </motion.div>

                    <p className="text-xs tracking-[0.25em] text-[#FFE9A7]">
                      A CHRISTMAS WISH FOR YOU
                    </p>

                    <h2 className="mt-4 font-heading text-3xl font-bold text-[#FFE9A7] sm:text-4xl md:text-6xl">
                      Merry Christmas!
                    </h2>

                    <div className="mx-auto my-5 h-px w-24 bg-[#D4AF37]" />

                    <p className="whitespace-pre-wrap [overflow-wrap:anywhere] text-base leading-relaxed text-white/95 md:text-lg">
                      {message}
                    </p>

                    {sender && (
                      <div className="mt-6">

                        <p className="text-sm text-white/60">
                          With love,
                        </p>

                        <p className="mt-1 [overflow-wrap:anywhere] font-heading text-2xl font-bold text-[#FFE9A7]">
                          {sender} ❤️
                        </p>

                      </div>
                    )}

                    <Heart
                      size={24}
                      className="mx-auto mt-6 text-[#C41E3A]"
                      fill="#C41E3A"
                    />

                    {/* ACTION BUTTONS */}

                    <div className="mt-7 grid gap-3 sm:grid-cols-2">

                      <button
                        onClick={replaySurprise}
                        className="flex items-center justify-center gap-2 rounded-xl border border-[#D4AF37]/50 bg-white/5 px-4 py-3 text-sm text-[#FFE9A7]"
                      >
                        <RotateCcw size={17} />

                        Replay Magic
                      </button>

                      <button
                        onClick={shareSurprise}
                        className="flex items-center justify-center gap-2 rounded-xl border border-[#D4AF37]/50 bg-white/5 px-4 py-3 text-sm text-[#FFE9A7]"
                      >
                        <Share2 size={17} />

                        Share This Wish
                      </button>

                    </div>

                    <button
                      onClick={copyLink}
                      className="mx-auto mt-4 flex items-center justify-center gap-2 text-xs text-white/70"
                    >
                      {copied ? (
                        <Check size={15} />
                      ) : (
                        <Copy size={15} />
                      )}

                      {copied
                        ? "Link Copied!"
                        : "Copy Magic Link"}
                    </button>

                    {shareStatus && (
                      <p
                        role="status"
                        className="mt-3 text-xs text-[#FFE9A7]"
                      >
                        {shareStatus}
                      </p>
                    )}

                    <div className="my-6 h-px bg-white/10" />

                    <p className="mb-4 text-sm text-white/70">
                      Spread a little Christmas magic
                      to someone you love.
                    </p>

                    <Link
                      to="/christmas-magic"
                      className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#C41E3A] px-5 py-4 text-sm font-semibold text-white hover:bg-[#A5152E]"
                    >
                      <Gift size={20} className="shrink-0" />

                      Create Your Own Surprise

                      <ArrowRight size={18} className="shrink-0" />
                    </Link>

                  </motion.div>
                )}

              </AnimatePresence>

              <p className="mt-6 text-xs text-white/40">
                Made with love by Wishmas ❤️
              </p>

            </div>

          </motion.section>
        )}

      </AnimatePresence>

    </div>
  );
}
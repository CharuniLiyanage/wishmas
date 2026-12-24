
import {
  Component,
  useState,
  useEffect,
  useRef,
  useCallback,
} from "react";

import { Link, useSearchParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

import {
  Gift,
  Sparkles,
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
    this.state = { hasError: false };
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
            3D preview unavailable. Your Christmas wish is still waiting!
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

  const sender = (searchParams.get("from") || "").trim().slice(0, 40);

  const cardStyle = (searchParams.get("style") || "classic").toLowerCase();

  const senderLabels = {
    classic: "With love,",
    love: "Forever yours,",
    friendship: "Your friend,",
    family: "With love from your family,",
    blessings: "Blessings to you from,",
    cute: "Sending hugs,",
  };

  const senderEmojis = {
    classic: "❤️",
    love: "❤️",
    friendship: "🤗",
    family: "🏡",
    blessings: "✨",
    cute: "🎅",
  };

  const senderLabel = senderLabels[cardStyle] || senderLabels.classic;
  const senderEmoji = senderEmojis[cardStyle] || senderEmojis.classic;

  const message =
    (searchParams.get("message") || DEFAULT_WISH).trim().slice(0, 300) ||
    DEFAULT_WISH;

  const musicEnabled = searchParams.get("music") !== "off";

  const [stage, setStage] = useState("intro");
  const [playing, setPlaying] = useState(false);
  const [copied, setCopied] = useState(false);
  const [shareStatus, setShareStatus] = useState("");
  const [sceneKey, setSceneKey] = useState(0);

  const wishRef = useRef(null);
  const audioRef = useRef(null);
  const revealedRef = useRef(false);

  const giftOpened = ["opening", "letter"].includes(stage);

  // ================= SCROLL =================

  useEffect(() => {
    if (stage === "intro" || stage === "world") {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, [stage]);

  // ================= MUSIC =================

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = 0.25;
    }

    return () => audioRef.current?.pause();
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

  // ================= START =================

  const startSurprise = () => {
    setStage("world");

    if (musicEnabled) {
      playMusic();
    }
  };

  // ================= OPEN GIFT =================

  const openGift = () => {
    if (stage !== "world") return;

    setStage("opening");
  };

  // ================= GIFT REVEAL =================

  const revealWish = useCallback(() => {
    if (revealedRef.current) return;

    revealedRef.current = true;

    setStage("letter");

    const colors = [
      "#C41E3A",
      "#165B33",
      "#D4AF37",
      "#FFFFFF",
      "#FFE9A7",
    ];

    confetti({
      particleCount: 180,
      spread: 110,
      origin: { y: 0.55 },
      colors,
      disableForReducedMotion: true,
    });

    confetti({
      particleCount: 80,
      angle: 60,
      spread: 70,
      origin: { x: 0, y: 0.65 },
      colors,
      disableForReducedMotion: true,
    });

    confetti({
      particleCount: 80,
      angle: 120,
      spread: 70,
      origin: { x: 1, y: 0.65 },
      colors,
      disableForReducedMotion: true,
    });
  }, []);

  // Fallback timer if the 3D gift reveal callback does not fire.

  useEffect(() => {
    if (stage !== "opening") return;

    const timer = setTimeout(revealWish, 4000);

    return () => clearTimeout(timer);
  }, [stage, revealWish]);

  // ================= LETTER SCROLL =================

  useEffect(() => {
    if (stage !== "letter") return;

    const timer = setTimeout(() => {
      wishRef.current?.scrollIntoView({
        block: "start",
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)")
          .matches
          ? "instant"
          : "smooth",
      });
    }, 500);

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
      await navigator.clipboard.writeText(window.location.href);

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

  // ================= UI =================

  return (
    <div className="relative min-h-[100svh] overflow-x-clip bg-[#07172F] font-body text-white">

      <audio
        ref={audioRef}
        src={assetPath("music/christmas.mp3")}
        loop
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={() => setPlaying(false)}
      />

      {/* NAVIGATION */}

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
        aria-label={playing ? "Mute music" : "Play music"}
        className="absolute right-5 top-5 z-30 flex h-11 w-11 items-center justify-center rounded-full border border-[#D4AF37]/50 bg-[#07172F]/80 text-[#FFE9A7] backdrop-blur-md transition hover:bg-[#D4AF37]/20"
      >
        {playing ? <Volume2 size={20} /> : <VolumeX size={20} />}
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
                className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-[#FFE9A7] bg-[#C41E3A] px-5 py-4 font-semibold text-white shadow-[0_0_35px_rgba(212,175,55,0.25)] sm:px-7"
              >
                <Gift size={23} />
                Open My Surprise
                <Sparkles size={20} />
              </motion.button>

              <p className="mt-5 text-xs text-white/50">
                A little magic. A lot of love.
              </p>
            </motion.div>
          </motion.section>
        ) : stage === "letter" ? (

          /* ================= CLEAN LETTER VIEW ================= */

          <motion.section
            key={`letter-${sceneKey}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7 }}
            className="relative flex min-h-[100svh] flex-col items-center justify-start px-4 pb-32 pt-20 sm:px-6"
          >

            {/* LETTER CONTENT */}

            <div className="relative z-10 mx-auto w-full max-w-3xl">

              <motion.div
                ref={wishRef}
                initial={{ opacity: 0, scale: 0.92, y: 25 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{
                  duration: 0.9,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative w-full scroll-mt-4"
              >

                {/* CHRISTMAS LETTER */}

                <div className="relative overflow-hidden rounded-[1.5rem] border-[5px] border-[#D4AF37] bg-[#165B33] shadow-[0_15px_60px_rgba(0,0,0,0.35)]">

                  <img
                    src={assetPath("images/santa-letter.jpg")}
                    alt="A festive Christmas greeting letter from Santa"
                    className="block h-auto w-full object-contain"
                  />

                  {/* PERSONALIZED GREETING MESSAGE */}

                  <div className="absolute left-[13%] right-[13%] top-[54%] flex h-[26%] items-center justify-center overflow-hidden text-center">

                    <p className="max-h-full w-full overflow-hidden whitespace-pre-wrap break-words font-serif text-[clamp(12px,2.35vw,23px)] font-medium leading-[1.45] text-[#54251B] drop-shadow-[0_1px_1px_rgba(255,255,255,0.45)]">
                      {message}
                    </p>

                  </div>

                  {/* OPTIONAL SENDER SIGN-OFF */}

                  {sender && (
                    <div className="absolute bottom-[5%] left-[12%] right-[12%] text-left">

                      <p className="font-serif text-xs italic text-white/90 sm:text-sm">
                        {senderLabel}
                      </p>

                      <p className="mt-0.5 font-serif text-base font-bold text-white drop-shadow-sm sm:text-lg md:text-xl">
                        {sender} {senderEmoji}
                      </p>

                    </div>
                  )}

                </div>
              </motion.div>

              {/* ACTION BUTTONS */}

              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 }}
                className="mt-7 grid gap-3 sm:grid-cols-2"
              >

                <button
                  onClick={replaySurprise}
                  className="flex items-center justify-center gap-2 rounded-xl border border-[#165B33]/50 bg-[#165B33]/20 px-4 py-3 text-sm font-semibold text-[#FFE9A7] transition hover:bg-[#165B33]/40"
                >
                  <RotateCcw size={17} />
                  Replay Magic
                </button>

                <button
                  onClick={shareSurprise}
                  className="flex items-center justify-center gap-2 rounded-xl border border-[#C41E3A]/50 bg-[#C41E3A]/20 px-4 py-3 text-sm font-semibold text-[#FFE9A7] transition hover:bg-[#C41E3A]/40"
                >
                  <Share2 size={17} />
                  Share This Wish
                </button>

              </motion.div>

              {/* COPY LINK */}

              <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2 }}
                onClick={copyLink}
                className="mx-auto mt-4 flex items-center justify-center gap-2 text-xs font-medium text-white/60 transition hover:text-[#FFE9A7]"
              >
                {copied ? <Check size={15} /> : <Copy size={15} />}
                {copied ? "Link Copied!" : "Copy Magic Link"}
              </motion.button>

              {shareStatus && (
                <p
                  role="status"
                  className="mt-3 text-center text-xs text-[#FFE9A7]"
                >
                  {shareStatus}
                </p>
              )}

              <div className="my-7 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/60 to-transparent" />

              <p className="mb-4 text-center text-sm text-white/60">
                Share a little happiness with someone special.
              </p>

            </div>

            <p className="relative z-10 mt-8 text-xs text-white/40">
              Made with love by Wishmas ❤️
            </p>

            {/* STICKY CREATE YOUR OWN SURPRISE BUTTON */}

            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1, duration: 0.5 }}
              className="fixed inset-x-0 bottom-0 z-40 border-t border-[#D4AF37]/30 bg-[#07172F]/95 px-4 pt-3 pb-[calc(env(safe-area-inset-bottom)+12px)] shadow-[0_-8px_30px_rgba(0,0,0,0.25)] backdrop-blur-xl"
            >
              <Link
                to="/christmas-magic"
                className="mx-auto flex w-full max-w-3xl items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#165B33] to-[#0D4525] px-5 py-3.5 text-sm font-semibold text-white shadow-lg transition hover:from-[#0D4525] hover:to-[#08351B]"
              >
                <Gift size={20} />
                Create Your Own Surprise
                <ArrowRight size={18} />
              </Link>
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

            {/* 3D CHRISTMAS SCENE */}

            <div className="relative order-2 h-[clamp(240px,75vw,420px)] w-full shrink-0 overflow-hidden sm:h-[420px] lg:h-[500px]">

              <SceneErrorBoundary>
                <ChristmasWorld celebrated={giftOpened}>
                  <MagicGift
                    position={[0, 0, 3]}
                    opened={giftOpened}
                    onOpen={openGift}
                    onReveal={revealWish}
                  />
                </ChristmasWorld>
              </SceneErrorBoundary>

            </div>

            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#07172F]/30 via-transparent to-[#07172F]/40" />

            {/* PAGE HEADING */}

            <div className="pointer-events-none relative z-10 order-1 px-4 pb-3 pt-24 text-center">

              <motion.h1
                key={stage}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="font-heading text-3xl font-bold text-[#FFE9A7] drop-shadow-xl md:text-5xl"
              >
                {stage === "world" && "Welcome to Christmas Wonderland!"}
                {stage === "opening" && "A Little Magic Is Coming..."}
              </motion.h1>

              {stage === "world" && (
                <p className="mt-3 text-sm text-white/85">
                  Santa has a special gift for you!
                </p>
              )}

            </div>

            {/* ================= STAGE CONTENT ================= */}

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
                      className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-[#FFE9A7] bg-[#C41E3A] px-5 py-4 font-semibold text-white shadow-2xl sm:px-8"
                    >
                      <Gift size={23} />
                      Unwrap My Gift
                      <Sparkles size={20} />
                    </motion.button>

                  </motion.div>
                )}

                {/* OPENING ANIMATION */}

                {stage === "opening" && (
                  <motion.div
                    key="opening"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="py-8"
                  >

                    <motion.div
                      animate={{
                        scale: [1, 1.2, 1],
                        rotate: [0, 15, -15, 0],
                      }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                      className="mx-auto mb-4 w-fit text-5xl"
                    >
                      ✨
                    </motion.div>

                    <p className="font-heading text-2xl font-bold text-[#FFE9A7]">
                      Unwrapping Christmas Magic...
                    </p>

                    <div className="mx-auto mt-5 h-1 w-40 overflow-hidden rounded-full bg-white/10">

                      <motion.div
                        className="h-full rounded-full bg-gradient-to-r from-[#C41E3A] via-[#FFE9A7] to-[#D4AF37]"
                        initial={{ width: "0%" }}
                        animate={{ width: "100%" }}
                        transition={{ duration: 4, ease: "easeInOut" }}
                      />

                    </div>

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

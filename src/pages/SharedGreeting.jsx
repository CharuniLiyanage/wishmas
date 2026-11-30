import assetPath from "../utils/assetPath";
import { useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { toPng } from "html-to-image";
import confetti from "canvas-confetti";

import {
  Download,
  Heart,
  Sparkles,
  Mail,
  Gift,
  ArrowRight,
  RotateCcw,
  TreePine,
} from "lucide-react";

// ================= CARD TEMPLATES =================

const templates = [
  {
    id: "luxury",
    name: "Luxury Christmas",
    image: assetPath("/images/cards/luxury-christmas.jpg"),
    text: "#FFFFFF",
    accent: "#FFE6A3",
    overlay: "rgba(65, 0, 12, 0.35)",
  },
  {
    id: "emerald",
    name: "Emerald Elegance",
    image: assetPath("/images/cards/emerald-elegance.jpg"),
    text: "#FFFFFF",
    accent: "#FFE9A7",
    overlay: "rgba(0, 35, 20, 0.35)",
  },
  {
    id: "minimal",
    name: "Minimal Christmas",
    image: assetPath("/images/cards/minimal-christmas.jpg"),
    text: "#443522",
    accent: "#946B29",
    overlay: "rgba(255, 250, 235, 0.40)",
  },
  {
    id: "winter",
    name: "Winter Dreams",
    image: assetPath("/images/cards/winter-dreams.jpg"),
    text: "#FFFFFF",
    accent: "#E1EEFF",
    overlay: "rgba(0, 15, 45, 0.40)",
  },
  {
    id: "wonderland",
    name: "Santa's Wonderland",
    image: assetPath("/images/cards/santas-wonderland.jpg"),
    text: "#FFFFFF",
    accent: "#FFE9A7",
    overlay: "rgba(35, 10, 10, 0.40)",
  },
  {
    id: "love",
    name: "Christmas Love",
    image: assetPath("/images/cards/christmas-love.jpg"),
    text: "#71384B",
    accent: "#A33D60",
    overlay: "rgba(255, 235, 240, 0.45)",
  },
  {
    id: "golden",
    name: "Golden Night",
    image: assetPath("/images/cards/golden-night.jpg"),
    text: "#FFFFFF",
    accent: "#F5D88B",
    overlay: "rgba(0, 0, 0, 0.35)",
  },
  {
    id: "cozy",
    name: "Cozy Christmas",
    image: assetPath("/images/cards/cozy-christmas.jpg"),
    text: "#FFFFFF",
    accent: "#FFE5B4",
    overlay: "rgba(35, 15, 0, 0.45)",
  },
];

const defaultMessage =
  "May your Christmas be filled with love, laughter, happiness and magical memories. Wishing you a beautiful holiday season!";

// ================= SNOWFLAKES =================

const snowflakes = Array.from({ length: 40 }, (_, index) => ({
  id: index,
  left: `${(index * 17.37) % 100}%`,
  size: 8 + (index % 5) * 4,
  duration: 7 + (index % 8),
  delay: -(index % 12),
  opacity: 0.25 + (index % 5) * 0.12,
}));

function Snowfall() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {snowflakes.map((flake) => (
        <motion.span
          key={flake.id}
          initial={{ y: "-10vh", rotate: 0 }}
          animate={{
            y: "115vh",
            rotate: 360,
            x: [0, 25, -15, 0],
          }}
          transition={{
            duration: flake.duration,
            delay: flake.delay,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute top-0 text-white"
          style={{
            left: flake.left,
            fontSize: flake.size,
            opacity: flake.opacity,
          }}
        >
          ❄
        </motion.span>
      ))}
    </div>
  );
}

// ================= MAIN COMPONENT =================

export default function SharedGreeting() {
  const [searchParams] = useSearchParams();

  const cardRef = useRef(null);

  const [opened, setOpened] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [status, setStatus] = useState("");

  // Read personalized details from the URL

  const recipient =
    searchParams.get("to")?.trim().slice(0, 40) ||
    "Someone Special";

  const sender =
    searchParams.get("from")?.trim().slice(0, 40) ||
    "Someone Who Cares";

  const message =
    searchParams.get("message")?.trim().slice(0, 300) ||
    defaultMessage;

  const templateId =
    searchParams.get("template") || "luxury";

  const template =
    templates.find((item) => item.id === templateId) ||
    templates[0];

  // ================= CONFETTI =================

  const celebrate = () => {
    const colors = [
      "#C41E3A",
      "#165B33",
      "#D4AF37",
      "#FFE9A7",
      "#FFFFFF",
    ];

    confetti({
      particleCount: 100,
      spread: 90,
      origin: { y: 0.6 },
      colors,
      disableForReducedMotion: true,
    });

    confetti({
      particleCount: 45,
      angle: 60,
      spread: 65,
      origin: { x: 0, y: 0.7 },
      colors,
      disableForReducedMotion: true,
    });

    confetti({
      particleCount: 45,
      angle: 120,
      spread: 65,
      origin: { x: 1, y: 0.7 },
      colors,
      disableForReducedMotion: true,
    });
  };

  // ================= OPEN GREETING =================

  const openGreeting = () => {
    setOpened(true);
    setStatus("");
    celebrate();
  };

  // ================= DOWNLOAD CARD =================

  const downloadCard = async () => {
    if (!cardRef.current || downloading) return;

    setDownloading(true);
    setStatus("");

    try {
      await document.fonts.ready;

      const images =
        cardRef.current.querySelectorAll("img");

      await Promise.all(
        Array.from(images).map((image) => image.decode())
      );

      const dataUrl = await toPng(cardRef.current, {
        pixelRatio: 3,
        cacheBust: true,
      });

      const link = document.createElement("a");

      link.download = "my-wishmas-christmas-card.png";
      link.href = dataUrl;
      link.click();

      setStatus("Your Christmas card has been downloaded!");
    } catch (error) {
      console.error("Download failed:", error);

      setStatus(
        "Unable to download your card. Please try again."
      );
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#062D1B] font-body text-white">

      {/* ================= BACKGROUND ================= */}

      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            `url("${assetPath("images/christmas-hero.png")}")`,
        }}
      />

      <div className="absolute inset-0 bg-[#031B14]/80" />

      <Snowfall />

      {/* ================= CONTENT ================= */}

      <div className="relative z-10 mx-auto flex min-h-[85vh] max-w-5xl flex-col items-center justify-center px-4 py-14 md:py-20">

        <AnimatePresence mode="wait">

          {!opened ? (

            /* ================= CLOSED ENVELOPE ================= */

            <motion.div
              key="envelope"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{
                opacity: 0,
                scale: 1.1,
                y: -50,
              }}
              transition={{ duration: 0.5 }}
              className="w-full max-w-xl text-center"
            >

              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/50 bg-white/10 px-5 py-2 text-xs tracking-widest text-[#FFE9A7] backdrop-blur-md">
                <Sparkles size={15} />
                A SPECIAL CHRISTMAS SURPRISE
              </div>

              <h1 className="font-heading text-4xl font-bold text-[#FFE9A7] md:text-6xl">
                You've Got a Christmas Wish!
              </h1>

              <p className="mt-5 text-sm leading-relaxed text-white/80 md:text-base">
                Someone special has sent you a little
                Christmas magic.
              </p>

              {/* Animated Envelope */}

              <motion.button
                type="button"
                onClick={openGreeting}
                aria-label="Open your Christmas greeting"
                animate={{ y: [0, -10, 0] }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="relative mx-auto my-12 block w-full max-w-[340px]"
              >

                {/* Envelope Body */}

                <div className="relative aspect-[1.5] overflow-hidden rounded-2xl border-2 border-[#D4AF37] bg-gradient-to-br from-[#D62A46] to-[#780D20] shadow-[0_20px_70px_rgba(0,0,0,0.45)]">

                  {/* Left Fold */}

                  <div
                    className="absolute inset-0 bg-[#B81833]"
                    style={{
                      clipPath:
                        "polygon(0 0, 50% 50%, 0 100%)",
                    }}
                  />

                  {/* Right Fold */}

                  <div
                    className="absolute inset-0 bg-[#A9102B]"
                    style={{
                      clipPath:
                        "polygon(100% 0, 50% 50%, 100% 100%)",
                    }}
                  />

                  {/* Bottom Fold */}

                  <div
                    className="absolute inset-0 bg-[#C41E3A]"
                    style={{
                      clipPath:
                        "polygon(0 100%, 50% 43%, 100% 100%)",
                    }}
                  />

                  {/* Top Flap */}

                  <div
                    className="absolute inset-0 bg-gradient-to-b from-[#E8445C] to-[#A9102B]"
                    style={{
                      clipPath:
                        "polygon(0 0, 100% 0, 50% 62%)",
                    }}
                  />

                  {/* Decorative Border */}

                  <div className="absolute inset-3 rounded-xl border border-[#FFE9A7]/30" />

                  {/* Golden Seal */}

                  <div className="absolute left-1/2 top-[53%] flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-4 border-[#FFE9A7] bg-[#D4AF37] shadow-xl">

                    <Heart
                      size={27}
                      fill="#780D20"
                      className="text-[#780D20]"
                    />

                  </div>

                  <span className="absolute bottom-5 left-5 text-2xl text-[#FFE9A7]/70">
                    ❄
                  </span>

                  <span className="absolute bottom-5 right-5 text-2xl text-[#FFE9A7]/70">
                    ❄
                  </span>

                </div>

                <div className="absolute -right-4 -top-5 text-4xl">
                  ✨
                </div>

                <div className="absolute -bottom-4 -left-5 text-4xl">
                  🎄
                </div>

              </motion.button>

              {/* Greeting Details */}

              <p className="font-heading text-2xl font-semibold text-[#FFE9A7]">
                For {recipient}
              </p>

              <p className="mt-2 text-sm text-white/70">
                With love from {sender}
              </p>

              {/* Open Button */}

              <motion.button
                type="button"
                onClick={openGreeting}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="mx-auto mt-8 flex items-center justify-center gap-3 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#FFE9A7] px-9 py-4 text-sm font-semibold text-[#062D1B] shadow-xl"
              >
                <Mail size={20} />
                Open Your Christmas Card
                <ArrowRight size={18} />
              </motion.button>

              <p className="mt-5 text-xs text-white/50">
                A little surprise is waiting inside.
              </p>

            </motion.div>

          ) : (

            /* ================= OPENED GREETING ================= */

            <motion.div
              key="greeting"
              initial={{ opacity: 0, y: 40, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="w-full max-w-2xl text-center"
            >

              <div className="mb-5 text-5xl">
                🎄 ✨ 🎁
              </div>

              <h1 className="font-heading text-4xl font-bold text-[#FFE9A7] md:text-5xl">
                Merry Christmas, {recipient}!
              </h1>

              <p className="mt-4 text-sm text-white/80">
                A beautiful Christmas wish, made especially
                for you by {sender}.
              </p>

              {/* ================= PERSONALIZED CARD ================= */}

              <div className="mx-auto mt-9 w-full max-w-[460px] rounded-3xl border border-[#D4AF37]/40 bg-white/10 p-3 shadow-2xl backdrop-blur-md sm:p-5">

                <div
                  ref={cardRef}
                  className="relative mx-auto aspect-[3/4] w-full max-w-[420px] overflow-hidden rounded-xl shadow-2xl"
                  style={{
                    backgroundColor: "#165B33",
                    color: template.text,
                    containerType: "inline-size",
                  }}
                >

                  {/* Background Image */}

                  <img
                    src={template.image}
                    alt=""
                    className="absolute inset-0 h-full w-full object-cover"
                  />

                  {/* Overlay */}

                  <div
                    className="absolute inset-0"
                    style={{
                      backgroundColor: template.overlay,
                    }}
                  />

                  {/* Border */}

                  <div
                    className="pointer-events-none absolute inset-[4%] rounded-lg border"
                    style={{
                      borderColor: template.accent,
                      opacity: 0.55,
                    }}
                  />

                  {/* Card Text */}

                  <div className="absolute inset-0 flex flex-col items-center justify-center px-[10%] py-[8%] text-center">

                    <p
                      className="font-medium uppercase tracking-[0.25em]"
                      style={{
                        color: template.accent,
                        fontSize: "2.5cqw",
                      }}
                    >
                      Season&apos;s Greetings
                    </p>

                    <div
                      className="my-[4%]"
                      style={{
                        color: template.accent,
                        fontSize: "4cqw",
                      }}
                    >
                      ✦ ❄ ✦
                    </div>

                    <h2
                      className="font-heading font-bold leading-[1.1]"
                      style={{
                        color: template.accent,
                        fontSize: "11cqw",
                      }}
                    >
                      Merry
                      <br />
                      Christmas
                    </h2>

                    <div
                      className="my-[5%] h-px w-[30%]"
                      style={{
                        backgroundColor: template.accent,
                      }}
                    />

                    <p
                      className="w-full break-words font-heading font-semibold"
                      style={{
                        fontSize: "4.8cqw",
                      }}
                    >
                      Dear {recipient},
                    </p>

                    <p
                      className="mt-[4%] w-full whitespace-pre-wrap [overflow-wrap:anywhere]"
                      style={{
                        fontSize:
                          message.length > 200
                            ? "3cqw"
                            : "3.6cqw",
                        lineHeight: 1.65,
                      }}
                    >
                      {message}
                    </p>

                    <div
                      className="mt-[6%]"
                      style={{
                        color: template.accent,
                        fontSize: "4cqw",
                      }}
                    >
                      ♡
                    </div>

                    <p
                      className="mt-[2%] w-full break-words font-heading font-semibold"
                      style={{
                        color: template.accent,
                        fontSize: "4.5cqw",
                      }}
                    >
                      With love,
                      <br />
                      {sender}
                    </p>

                  </div>

                  {/* Branding */}

                  <p
                    className="absolute bottom-[6%] left-0 w-full text-center uppercase tracking-[0.25em]"
                    style={{
                      color: template.accent,
                      fontSize: "1.9cqw",
                    }}
                  >
                    Made with Wishmas
                  </p>

                </div>

              </div>

              {/* ================= ACTION BUTTONS ================= */}

              <div className="mx-auto mt-8 max-w-md space-y-3">

                <motion.button
                  type="button"
                  onClick={downloadCard}
                  disabled={downloading}
                  whileTap={{ scale: 0.97 }}
                  className="flex w-full items-center justify-center gap-3 rounded-xl bg-[#D4AF37] px-5 py-4 text-sm font-semibold text-[#062D1B] shadow-lg transition-colors hover:bg-[#FFE9A7] disabled:opacity-60"
                >
                  <Download size={20} />

                  {downloading
                    ? "Preparing Your Card..."
                    : "Download Your Christmas Card"}
                </motion.button>

                <div className="grid grid-cols-2 gap-3">

                  <button
                    type="button"
                    onClick={celebrate}
                    className="flex items-center justify-center gap-2 rounded-xl border border-[#D4AF37]/50 bg-white/10 px-3 py-3 text-xs font-medium text-[#FFE9A7] transition-colors hover:bg-white/20"
                  >
                    <Sparkles size={17} />
                    Celebrate Again
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setOpened(false);
                      setStatus("");
                    }}
                    className="flex items-center justify-center gap-2 rounded-xl border border-[#D4AF37]/50 bg-white/10 px-3 py-3 text-xs font-medium text-[#FFE9A7] transition-colors hover:bg-white/20"
                  >
                    <RotateCcw size={17} />
                    Reopen Card
                  </button>

                </div>

              </div>

              {status && (
                <p
                  role="status"
                  className="mt-5 text-sm text-[#FFE9A7]"
                >
                  {status}
                </p>
              )}

              {/* ================= CREATE YOUR OWN ================= */}

              <div className="mx-auto mt-12 max-w-xl rounded-3xl border border-[#D4AF37]/30 bg-white/10 p-6 backdrop-blur-md md:p-8">

                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#C41E3A] text-[#FFE9A7]">
                  <Gift size={28} />
                </div>

                <h2 className="font-heading text-2xl font-bold text-[#FFE9A7]">
                  Spread the Christmas Magic
                </h2>

                <p className="mt-3 text-sm leading-relaxed text-white/75">
                  Make someone else's Christmas special.
                  Create your own personalized greeting
                  and share the joy!
                </p>

                <Link
                  to="/card-maker"
                  className="mx-auto mt-6 flex w-fit items-center justify-center gap-2 rounded-full bg-[#C41E3A] px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#A5152E]"
                >
                  <Heart size={18} />
                  Create Your Own Card
                  <ArrowRight size={17} />
                </Link>

                <Link
                  to="/"
                  className="mt-5 inline-flex items-center gap-2 text-xs text-[#FFE9A7] hover:underline"
                >
                  <TreePine size={15} />
                  Explore Wishmas
                </Link>

              </div>

            </motion.div>

          )}

        </AnimatePresence>

        {/* Bottom Branding */}

        <p className="mt-12 flex items-center justify-center gap-2 text-xs text-white/50">
          Made with
          <Heart
            size={13}
            fill="#C41E3A"
            className="text-[#C41E3A]"
          />
          and Christmas magic by Wishmas
        </p>

      </div>

    </div>
  );
}
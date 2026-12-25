
import { motion } from "framer-motion";
import {
  Gift,
  Sparkles,
  ArrowDown,
  ArrowRight,
  Users,
} from "lucide-react";

import Countdown from "../components/Countdown";
import assetPath from "../utils/assetPath";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

const MotionLink = motion.create(Link);

const INITIAL_VISITORS = 10;

const features = [
  {
    title: "Christmas Card Maker",
    description: "Send a little Christmas magic to someone special.",
    emoji: "💌",
    decoration: "🎀",
    button: "Create a Card",
    color: "#C41E3A",
    path: "/card-maker",
  },
  {
    title: "Decorate a Tree",
    description: "Create your own beautiful Christmas masterpiece.",
    emoji: "🎄",
    decoration: "⭐",
    button: "Decorate Now",
    color: "#165B33",
    path: "/decorate-tree",
  },
  {
    title: "Surprise Gifts",
    description: "Unwrap a gift filled with festive surprises.",
    emoji: "🎁",
    decoration: "✨",
    button: "Open a Gift",
    color: "#C41E3A",
    path: "/surprise-gifts",
  },
];

export default function Home() {
  const [visitorCount, setVisitorCount] = useState(INITIAL_VISITORS);

  useEffect(() => {
    let cancelled = false;

    const fetchVisitorCount = async () => {
      try {
        const response = await fetch(
          "https://wishmas.goatcounter.com/counter/TOTAL.json"
        );

        if (!response.ok) return;

        const data = await response.json();

        const total = Number(data.count);

        if (!cancelled && Number.isFinite(total)) {
          setVisitorCount(INITIAL_VISITORS + total);
        }
      } catch (error) {
        console.error("Unable to load visitor count:", error);
      }
    };

    fetchVisitorCount();

    return () => {
      cancelled = true;
    };
  }, []);

  const scrollToActivities = () => {
    document
      .getElementById("activities")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="overflow-hidden bg-[#FFF5E1] font-body">

      {/* ================= HERO SECTION ================= */}

      <section
        className="relative flex min-h-[680px] flex-col items-center justify-center overflow-hidden bg-[#850d20] bg-cover bg-center px-4 py-16 sm:min-h-[750px] lg:min-h-screen lg:py-20"
        style={{
          backgroundImage: `url("${assetPath("images/christmas-hero.png")}")`,
        }}
      >
        <div className="absolute inset-0 bg-black/0" />

        <div
          className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
          aria-hidden="true"
        >
          {Array.from({ length: 45 }, (_, index) => (
            <motion.span
              key={index}
              className="absolute text-white"
              style={{
                left: `${(index * 37) % 100}%`,
                fontSize: `${8 + (index % 5) * 3}px`,
              }}
              initial={{ y: "-10vh", opacity: 0 }}
              animate={{
                y: "110vh",
                opacity: [0, 0.9, 0.7, 0],
              }}
              transition={{
                duration: 7 + (index % 8),
                delay: index * 0.25,
                repeat: Infinity,
                ease: "linear",
              }}
            >
              ❄
            </motion.span>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-30 mb-8 flex w-full justify-center lg:absolute lg:right-6 lg:top-6 lg:mb-0 lg:w-auto xl:right-10"
        >
          <Countdown />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="relative z-20 mx-auto w-full max-w-3xl text-center"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/15 px-5 py-2 text-xs font-medium tracking-widest text-white backdrop-blur-md">
            <Sparkles size={16} className="text-yellow-300" />
            CHRISTMAS 2026
            <Sparkles size={16} className="text-yellow-300" />
          </div>

          <h1
            className="font-heading text-[clamp(3.5rem,8vw,8rem)] font-bold leading-tight text-white"
            style={{ textShadow: "0 5px 20px rgba(0,0,0,0.45)" }}
          >
            Wishmas
          </h1>

          <h2 className="mt-4 font-heading text-2xl font-semibold text-[#FFE9A7] md:text-4xl">
            Make a Wish, Share the Magic.
          </h2>

          <p className="mx-auto mt-5 max-w-lg text-sm leading-relaxed text-white drop-shadow-md md:text-base">
            Step into a magical Christmas wonderland filled
            with joyful surprises, beautiful wishes and
            unforgettable festive moments.
          </p>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={scrollToActivities}
            className="mt-8 inline-flex max-w-full items-center justify-center gap-2 rounded-full border-2 border-[#FFD700] bg-[#165B33] px-4 py-3 text-sm font-semibold text-white shadow-xl transition-colors hover:bg-[#0D4022] sm:gap-3 sm:px-7 sm:py-4 sm:text-base"
          >
            <Gift size={21} />
            Explore Christmas Magic
            <ArrowDown size={18} />
          </motion.button>
        </motion.div>
      </section>

      {/* ================= ACTIVITIES SECTION ================= */}

      <section
        id="activities"
        className="relative scroll-mt-20 overflow-hidden bg-[#FFF5E1] px-5 py-20"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-4 top-12 text-8xl opacity-10"
        >
          🎄
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-4 top-20 text-8xl opacity-10"
        >
          🎁
        </div>

        <div className="relative mx-auto max-w-7xl">

          <div className="mb-14 text-center">
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="text-5xl"
            >
              🎁
            </motion.div>

            <p className="mt-5 font-body text-xs font-semibold uppercase tracking-[0.3em] text-[#C41E3A]">
              Let the festivities begin
            </p>

            <h2 className="mt-4 font-heading text-4xl font-bold text-[#165B33] md:text-5xl">
              Explore the Christmas Magic
            </h2>

            <p className="mx-auto mt-5 max-w-xl font-body text-sm leading-relaxed text-gray-600 md:text-base">
              Four magical ways to celebrate, create memories
              and spread Christmas happiness.
            </p>

            <div className="mt-6 flex items-center justify-center gap-3 text-[#C41E3A]">
              <span className="h-px w-16 bg-[#C41E3A]/40" />
              <span>✦ ❄ ✦</span>
              <span className="h-px w-16 bg-[#C41E3A]/40" />
            </div>
          </div>

          <div className="mb-14 grid overflow-hidden rounded-[28px] border-2 border-[#D4AF37] bg-[#07172F] text-white shadow-xl md:grid-cols-2">
            <div
              className="relative flex min-h-[260px] items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_at_center,#31576B,#07172F_75%)]"
              aria-hidden="true"
            >
              <div
                className="absolute inset-0 bg-cover bg-center opacity-25"
                style={{
                  backgroundImage: `url("${assetPath("images/christmas-hero.png")}")`,
                }}
              />

              {Array.from({ length: 24 }, (_, index) => (
                <span
                  key={index}
                  className="absolute text-[#FFE9A7]/70"
                  style={{
                    left: `${(index * 37) % 100}%`,
                    top: `${(index * 23) % 100}%`,
                  }}
                >
                  ✦
                </span>
              ))}

              <div className="relative text-center">
                <div className="text-7xl drop-shadow-xl sm:text-8xl">
                  🎄
                </div>
                <div className="mt-2 flex items-center justify-center gap-4 text-5xl sm:text-6xl">
                  🎅 🎁 ⛄
                </div>
              </div>
            </div>

            <div className="flex flex-col items-start justify-center p-7 md:p-10">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/50 bg-[#D4AF37]/10 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#FFE9A7]">
                <Sparkles size={15} />
                Featured Experience
              </span>

              <h3 className="mt-5 font-heading text-4xl font-bold text-[#FFE9A7] md:text-5xl">
                Christmas Magic
              </h3>

              <p className="mt-4 text-sm leading-relaxed text-white/85 md:text-base">
                Surprise your loved ones with an animated 3D Christmas world, a magical gift and your own heartfelt Christmas wish.
              </p>

              <p className="mt-5 text-xs leading-relaxed text-[#FFE9A7]">
                3D Animation · Personalized Wishes · Shareable Links
              </p>

              <MotionLink
                to="/christmas-magic"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="mt-7 inline-flex items-center gap-3 rounded-full border border-[#FFE9A7] bg-[#C41E3A] px-6 py-4 text-sm font-semibold text-white hover:bg-[#A5152E]"
              >
                <Gift size={20} className="shrink-0" />
                Create a Christmas Surprise
                <ArrowRight size={18} className="shrink-0" />
              </MotionLink>
            </div>
          </div>

          <h3 className="mb-8 text-center font-heading text-3xl font-bold text-[#165B33]">
            More Christmas Fun
          </h3>

          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, index) => (
              <MotionLink
                key={feature.title}
                to={feature.path}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="group relative flex min-h-[300px] flex-col items-center overflow-hidden rounded-[26px] border-2 border-[#D4AF37] px-6 py-8 text-center text-white shadow-xl"
                style={{
                  background: `radial-gradient(circle at top, ${feature.color}, ${feature.color} 40%, #000000 180%)`,
                }}
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute left-4 top-5 text-3xl text-white/20"
                >
                  ❄
                </div>

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-6 right-5 text-5xl text-white/10"
                >
                  ❄
                </div>

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute right-6 top-5 text-2xl"
                >
                  {feature.decoration}
                </div>

                <div className="pointer-events-none absolute inset-2 rounded-[19px] border border-[#FFD700]/25" />

                <motion.div
                  whileHover={{ rotate: [0, -8, 8, 0] }}
                  className="relative mb-5 flex h-24 w-24 items-center justify-center rounded-full border border-white/20 bg-white/10 text-6xl shadow-inner"
                >
                  <div className="absolute inset-0 rounded-full bg-yellow-300/10 blur-xl" />
                  <span className="relative drop-shadow-lg">
                    {feature.emoji}
                  </span>
                </motion.div>

                <h3 className="relative font-heading text-2xl font-bold text-[#FFF5E1] md:text-3xl">
                  {feature.title}
                </h3>

                <p className="relative mt-4 max-w-xs font-body text-sm leading-relaxed text-white/85">
                  {feature.description}
                </p>

                <div className="relative mt-auto pt-6">
                  <span className="inline-flex items-center gap-2 rounded-full bg-[#FFF5E1] px-5 py-3 font-body text-sm font-semibold text-[#165B33] shadow-md transition-colors group-hover:bg-[#FFE9A7]">
                    {feature.button}
                    <ArrowRight
                      size={17}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </span>
                </div>
              </MotionLink>
            ))}
          </div>
        </div>
      </section>

      {/* ================= CHRISTMAS MESSAGE SECTION ================= */}

      <section className="relative overflow-hidden bg-[#C41E3A] px-5 py-20 text-center text-white">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,#ffffff15,transparent_70%)]" />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          {Array.from({ length: 25 }, (_, index) => (
            <motion.span
              key={index}
              className="absolute text-white/20"
              style={{
                left: `${(index * 37) % 100}%`,
                top: `${(index * 23) % 100}%`,
                fontSize: `${12 + (index % 5) * 8}px`,
              }}
              animate={{
                opacity: [0.15, 0.5, 0.15],
                rotate: [0, 30, 0],
              }}
              transition={{
                duration: 4 + (index % 4),
                repeat: Infinity,
                delay: index * 0.15,
              }}
            >
              ❄
            </motion.span>
          ))}
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-5 hidden text-[130px] opacity-70 lg:block"
        >
          🎄
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 right-5 hidden text-[130px] opacity-70 lg:block"
        >
          ⛄
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative z-10 mx-auto max-w-4xl"
        >
          <div className="mb-6 flex justify-center gap-4 text-4xl md:text-5xl">
            <span>🎄</span>
            <span>🎅</span>
            <span>🎁</span>
          </div>

          <p className="font-body text-xs font-medium uppercase tracking-[0.3em] text-[#FFE9A7]">
            The season of love and joy
          </p>

          <h2 className="mt-6 font-heading text-4xl font-bold leading-tight text-white md:text-6xl">
            May Your Christmas
            <span className="mt-2 block text-[#FFE9A7]">
              Be Magical!
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-xl font-body text-sm leading-loose text-white/90 md:text-base">
            May your days be filled with laughter, your heart
            with love, and your home with the beautiful magic
            of Christmas.
          </p>

          <MotionLink
            to="/christmas-magic"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="mt-8 inline-flex items-center gap-3 rounded-full border-2 border-[#FFE9A7] bg-[#165B33] px-7 py-4 font-body text-sm font-semibold text-white shadow-xl hover:bg-[#104426]"
          >
            <span className="text-xl">💌</span>
            Send Christmas Magic
            <ArrowRight size={18} />
          </MotionLink>

          <div className="mt-10 flex items-center justify-center gap-4 text-[#FFE9A7]">
            <span className="h-px w-16 bg-[#FFE9A7]/60" />
            <span className="text-xl">❄ ✦ ❄</span>
            <span className="h-px w-16 bg-[#FFE9A7]/60" />
          </div>

          <p className="mt-6 font-heading text-3xl font-semibold text-[#FFE9A7] md:text-4xl">
            Merry Christmas!
          </p>
        </motion.div>
      </section>

      {/* ================= VISITOR COUNTER ================= */}

      <section className="relative overflow-hidden bg-[#FFF5E1] px-5 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mx-auto flex max-w-md flex-col items-center rounded-3xl border border-[#D4AF37]/50 bg-white px-8 py-8 text-center shadow-lg"
        >
          <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-[#165B33]/10 text-[#165B33]">
            <Users size={28} />
          </div>

          <p className="font-body text-xs font-semibold uppercase tracking-[0.25em] text-[#C41E3A]">
            Our Christmas Visitors
          </p>

          <motion.p
            key={visitorCount}
            initial={{ opacity: 0.5, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-2 font-heading text-5xl font-bold tabular-nums text-[#165B33]"
          >
            {visitorCount.toLocaleString()}
          </motion.p>

          <p className="mt-2 font-body text-sm text-gray-600">
            Thank you for being part of the Wishmas magic!
          </p>

          <div className="mt-4 text-2xl">
            🎄 ✨ 🎁
          </div>
        </motion.div>
      </section>

    </div>
  );
}


import { Link } from "react-router-dom";
import { motion } from "framer-motion";

import {
  ArrowUp,
  ArrowRight,
  Heart,
  Sparkles,
  Gift,
} from "lucide-react";

const MotionLink = motion.create(Link);

const exploreLinks = [
  { name: "Home", path: "/" },
  {
    name: "Christmas Card Maker",
    path: "/card-maker",
  },
  {
    name: "Decorate a Tree",
    path: "/decorate-tree",
  },
  {
    name: "Surprise Gifts",
    path: "/surprise-gifts",
  },
  {
    name: "About Us",
    path: "/about",
  },
];

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="relative overflow-hidden border-t-2 border-[#D4AF37] bg-[#0B3020] font-body text-white">

      {/* Background Decorations */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-5 top-10 text-7xl text-white/5"
      >
        ❄
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 right-5 text-9xl text-white/5"
      >
        ❄
      </div>

      <div className="relative mx-auto max-w-7xl px-6 pt-12 lg:px-8">

        {/* Main Footer Content */}

        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1.2fr]">

          {/* Brand Section */}

          <div>

            <Link
              to="/"
              className="inline-flex items-center gap-2"
            >
              <span className="text-4xl">🎄</span>

              <span className="font-heading text-4xl font-bold text-[#FFE9A7]">
                Wishmas
              </span>
            </Link>

            <h3 className="mt-4 font-heading text-lg font-semibold text-[#FFE9A7]">
              Make a Wish, Share the Magic.
            </h3>

            <p className="mt-4 max-w-sm text-sm leading-loose text-white/70">
              A little Christmas wonderland where you can
              create beautiful wishes, share happiness,
              discover surprises and make magical memories
              with your loved ones.
            </p>

            <div className="mt-6 flex items-center gap-4 text-3xl">
              <span>🎅</span>
              <span>🎁</span>
              <span>⛄</span>
              <span>🔔</span>
            </div>

          </div>

          {/* Explore Links */}

          <div>

            <h3 className="mb-6 font-heading text-xl font-bold text-[#FFE9A7]">
              Explore
            </h3>

            <ul className="space-y-4">

              {exploreLinks.map((link) => (
                <li key={link.path}>

                  <Link
                    to={link.path}
                    className="group inline-flex items-center gap-2 text-sm text-white/75 transition-colors hover:text-[#FFE9A7]"
                  >

                    <span className="text-xs text-[#D4AF37] transition-transform group-hover:translate-x-1">
                      ✦
                    </span>

                    {link.name}

                  </Link>

                </li>
              ))}

            </ul>

          </div>

          {/* Featured Christmas Magic */}

          <div className="sm:col-span-2 lg:col-span-1">

            <h3 className="mb-5 flex items-center gap-2 font-heading text-xl font-bold text-[#FFE9A7]">

              <Sparkles
                size={21}
                className="text-[#D4AF37]"
              />

              Christmas Magic

            </h3>

            <p className="max-w-sm text-sm leading-loose text-white/75">
              Make someone's Christmas extra special
              with an animated 3D Christmas experience,
              a magical gift and your own heartfelt wish.
            </p>

            <div className="mt-4 flex flex-wrap gap-2">

              <span className="rounded-full border border-[#D4AF37]/25 bg-white/5 px-3 py-1.5 text-xs text-[#FFE9A7]">
                3D Animation
              </span>

              <span className="rounded-full border border-[#D4AF37]/25 bg-white/5 px-3 py-1.5 text-xs text-[#FFE9A7]">
                Personalized Wishes
              </span>

              <span className="rounded-full border border-[#D4AF37]/25 bg-white/5 px-3 py-1.5 text-xs text-[#FFE9A7]">
                Shareable Links
              </span>

            </div>

            <MotionLink
              to="/christmas-magic"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="mt-6 inline-flex items-center justify-center gap-2 rounded-full border border-[#D4AF37] bg-[#C41E3A] px-5 py-3 text-sm font-semibold text-[#FFE9A7] shadow-lg transition-colors hover:bg-[#A5152E]"
            >

              <Gift size={18} />

              Create a Surprise

              <ArrowRight size={16} />

            </MotionLink>

          </div>

        </div>

        {/* Christmas Greeting */}

        <div className="mt-10 border-t border-[#D4AF37]/20 py-8 text-center">

          <div className="flex items-center justify-center gap-4 text-[#D4AF37]">

            <span className="h-px w-12 bg-[#D4AF37]/50" />

            <Sparkles size={20} />

            <span className="h-px w-12 bg-[#D4AF37]/50" />

          </div>

          <h2 className="mt-5 font-heading text-3xl font-bold text-[#FFE9A7] md:text-4xl">
            Merry Christmas!
          </h2>

          <p className="mt-3 flex flex-wrap items-center justify-center gap-2 text-sm text-white/70">

            Made with

            <motion.span
              animate={{ scale: [1, 1.2, 1] }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
              }}
            >

              <Heart
                size={16}
                fill="#C41E3A"
                className="text-[#C41E3A]"
              />

            </motion.span>

            and Christmas magic.

          </p>

        </div>

        
        {/* Bottom Copyright Bar */}

        <div className="flex flex-col items-center justify-between gap-4 border-t border-[#D4AF37]/20 py-6 sm:flex-row">

          <div className="flex flex-col items-center gap-2 sm:items-start">
            <p className="text-center text-xs text-white/60">
              © 2026 Wishmas. All rights reserved.
            </p>

            <p className="text-xs text-white/60">
              Designed & Developed by{" "}
              <a
                href="https://charuniliyanage.github.io/charuni-portfolio/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#FFE9A7] transition-colors hover:text-white"
              >
                Charuni Hansika
              </a>
            </p>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="https://www.linkedin.com/in/charuni-hansika/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit Charuni Hansika on LinkedIn"
              className="text-white/60 transition-colors hover:text-[#FFE9A7]"
            >
              <span className="text-xs font-semibold">LinkedIn ↗</span>
            </a>

            <motion.button
              type="button"
              onClick={scrollToTop}
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/50 px-4 py-2 text-xs font-medium text-[#FFE9A7] transition-colors hover:bg-white/10"
            >
              Back to top
              <ArrowUp size={15} />
            </motion.button>
          </div>

        </div>


      </div>

    </footer>
  );
}

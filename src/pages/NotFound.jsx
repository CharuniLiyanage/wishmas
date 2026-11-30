import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Home, Sparkles, ArrowRight } from "lucide-react";

import assetPath from "../utils/assetPath";

export default function NotFound() {
  return (
    <section
      className="relative flex min-h-[75vh] items-center justify-center overflow-hidden bg-cover bg-center px-5 py-16 text-center font-body text-white"
      style={{
        backgroundImage: `url("${assetPath("images/christmas-hero.png")}")`,
      }}
    >

      {/* Background Overlay */}

      <div className="absolute inset-0 bg-[#031B14]/80" />

      {/* Animated Snowfall */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        {Array.from({ length: 30 }, (_, index) => (
          <motion.span
            key={index}
            className="absolute text-white"
            style={{
              left: `${(index * 37) % 100}%`,
              fontSize: `${10 + (index % 5) * 4}px`,
            }}
            initial={{
              y: "-10vh",
              opacity: 0,
            }}
            animate={{
              y: "100vh",
              opacity: [0, 0.8, 0.5, 0],
            }}
            transition={{
              duration: 7 + (index % 6),
              delay: index * 0.2,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            ❄
          </motion.span>
        ))}
      </div>

      {/* Main Content */}

      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="relative z-10 mx-auto max-w-2xl"
      >

        {/* Animated Santa */}

        <motion.div
          animate={{
            y: [0, -12, 0],
            rotate: [-5, 5, -5],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="mb-5 text-7xl md:text-8xl"
        >
          🎅
        </motion.div>

        {/* Error Code */}

        <h1
          className="font-heading text-8xl font-bold leading-none text-[#FFE9A7] md:text-[10rem]"
          style={{
            textShadow: "0 0 35px rgba(212,175,55,0.35)",
          }}
        >
          404
        </h1>

        <h2 className="mt-5 font-heading text-3xl font-bold md:text-5xl">
          Ho Ho... Oh No!
        </h2>

        <p className="mx-auto mt-5 max-w-lg text-sm leading-loose text-white/80 md:text-base">
          It looks like Santa took a wrong turn!
          The page you're looking for has disappeared
          into the Christmas snow.
        </p>

        <p className="mt-3 text-sm text-[#FFE9A7]">
          But there's still plenty of Christmas magic waiting for you.
        </p>

        {/* Navigation Buttons */}

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">

          <Link
            to="/"
            className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-[#D4AF37] bg-[#165B33] px-6 py-3 text-sm font-semibold shadow-lg transition-all hover:bg-[#104426]"
          >
            <Home size={19} />

            Back to Home
          </Link>

          <Link
            to="/christmas-magic"
            className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-[#D4AF37] bg-[#C41E3A] px-6 py-3 text-sm font-semibold shadow-lg transition-all hover:bg-[#A5152E]"
          >
            <Sparkles size={19} />

            Christmas Magic

            <ArrowRight size={16} />
          </Link>

        </div>

        <div className="mt-10 flex items-center justify-center gap-5 text-3xl">
          <span>🎄</span>
          <span>🎁</span>
          <span>⛄</span>
        </div>

      </motion.div>

    </section>
  );
}
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

import {
  Heart,
  Gift,
  Sparkles,
  Mail,
  TreePine,
  ArrowRight,
} from "lucide-react";

import assetPath from "../utils/assetPath";

const features = [
  {
    title: "Christmas Card Maker",
    description:
      "Create beautiful personalized Christmas cards and share them with your loved ones.",
    icon: Mail,
    path: "/card-maker",
  },
  {
    title: "Decorate a Tree",
    description:
      "Design your own Christmas tree with beautiful festive decorations.",
    icon: TreePine,
    path: "/decorate-tree",
  },
  {
    title: "Surprise Gifts",
    description:
      "Unwrap magical gifts and discover exciting Christmas surprises.",
    icon: Gift,
    path: "/surprise-gifts",
  },
  {
    title: "Christmas Magic",
    description:
      "Send an interactive 3D Christmas experience with your own heartfelt wish.",
    icon: Sparkles,
    path: "/christmas-magic",
  },
];

export default function About() {
  return (
    <div className="bg-[#FFF5E1] font-body">

      {/* HERO SECTION */}

      <section
        className="relative overflow-hidden bg-cover bg-center px-5 py-24 text-center text-white"
        style={{
          backgroundImage: `url("${assetPath("images/christmas-hero.png")}")`,
        }}
      >

        <div className="absolute inset-0 bg-[#07172F]/65" />

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="relative mx-auto max-w-3xl"
        >

          <div className="mb-5 text-6xl">
            🎄
          </div>

          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#FFE9A7]">
            A little Christmas wonderland
          </p>

          <h1 className="mt-5 font-heading text-5xl font-bold md:text-7xl">
            About Wishmas
          </h1>

          <p className="mt-5 font-heading text-xl text-[#FFE9A7] md:text-2xl">
            Make a Wish, Share the Magic.
          </p>

        </motion.div>

      </section>

      {/* OUR STORY */}

      <section className="px-5 py-16">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto max-w-3xl text-center"
        >

          <Heart
            size={38}
            fill="#C41E3A"
            className="mx-auto text-[#C41E3A]"
          />

          <h2 className="mt-5 font-heading text-4xl font-bold text-[#165B33]">
            The Magic Behind Wishmas
          </h2>

          <p className="mt-6 text-sm leading-loose text-gray-600 md:text-base">
            Christmas is a season of love, kindness,
            happiness and beautiful memories. Wishmas
            was created to bring a little more magic
            into this special time of the year.
          </p>

          <p className="mt-4 text-sm leading-loose text-gray-600 md:text-base">
            Whether you want to surprise someone special,
            create a beautiful Christmas card or simply
            enjoy a festive moment, Wishmas brings
            Christmas joy closer to you.
          </p>

          <div className="mt-8 flex items-center justify-center gap-4 text-[#C41E3A]">

            <span className="h-px w-16 bg-[#D4AF37]" />

            <Sparkles size={22} />

            <span className="h-px w-16 bg-[#D4AF37]" />

          </div>

        </motion.div>

      </section>

      {/* FEATURES */}

      <section className="px-5 pb-16">

        <div className="mx-auto max-w-6xl">

          <h2 className="mb-10 text-center font-heading text-3xl font-bold text-[#165B33] md:text-4xl">
            Discover Christmas Joy
          </h2>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

            {features.map((feature, index) => {
              const Icon = feature.icon;
              const featured =
                feature.path === "/christmas-magic";

              return (
                <motion.div
                  key={feature.path}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    delay: index * 0.08,
                  }}
                  className={`rounded-2xl border p-6 shadow-md ${
                    featured
                      ? "border-[#D4AF37] bg-[#165B33] text-white"
                      : "border-[#D4AF37]/30 bg-white text-gray-700"
                  }`}
                >

                  <div
                    className={`mb-5 flex h-12 w-12 items-center justify-center rounded-xl ${
                      featured
                        ? "bg-white/10 text-[#FFE9A7]"
                        : "bg-[#FFF5E1] text-[#C41E3A]"
                    }`}
                  >
                    <Icon size={25} />
                  </div>

                  <h3
                    className={`font-heading text-xl font-bold ${
                      featured
                        ? "text-[#FFE9A7]"
                        : "text-[#165B33]"
                    }`}
                  >
                    {feature.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed opacity-85">
                    {feature.description}
                  </p>

                  <Link
                    to={feature.path}
                    className={`mt-5 inline-flex items-center gap-2 text-sm font-semibold ${
                      featured
                        ? "text-[#FFE9A7]"
                        : "text-[#C41E3A]"
                    }`}
                  >
                    Explore
                    <ArrowRight size={16} />
                  </Link>

                </motion.div>
              );
            })}

          </div>

        </div>

      </section>

      {/* SIMPLE AND FREE */}

      <section className="border-y border-[#D4AF37]/30 bg-white px-5 py-12">

        <div className="mx-auto grid max-w-4xl gap-8 text-center sm:grid-cols-3">

          <div>
            <div className="text-4xl">🎁</div>

            <h3 className="mt-4 font-heading text-xl font-bold text-[#165B33]">
              Free to Enjoy
            </h3>

            <p className="mt-2 text-sm text-gray-600">
              Christmas magic for everyone.
            </p>
          </div>

          <div>
            <div className="text-4xl">✨</div>

            <h3 className="mt-4 font-heading text-xl font-bold text-[#165B33]">
              No Account Needed
            </h3>

            <p className="mt-2 text-sm text-gray-600">
              Simply visit, create and enjoy.
            </p>
          </div>

          <div>
            <div className="text-4xl">❤️</div>

            <h3 className="mt-4 font-heading text-xl font-bold text-[#165B33]">
              Made to Share
            </h3>

            <p className="mt-2 text-sm text-gray-600">
              Spread happiness with your loved ones.
            </p>
          </div>

        </div>

      </section>

      {/* CHRISTMAS MAGIC CTA */}

      <section className="bg-[#C41E3A] px-5 py-16 text-center text-white">

        <div className="mx-auto max-w-3xl">

          <div className="mb-5 text-5xl">
            🎅 🎁 🎄
          </div>

          <h2 className="font-heading text-4xl font-bold text-[#FFE9A7] md:text-5xl">
            Spread a Little Christmas Magic
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-white/90 md:text-base">
            Make someone's Christmas unforgettable
            with a magical surprise and a wish
            straight from your heart.
          </p>

          <Link
            to="/christmas-magic"
            className="mt-8 inline-flex items-center gap-3 rounded-full border-2 border-[#FFE9A7] bg-[#165B33] px-7 py-4 text-sm font-semibold shadow-xl transition-colors hover:bg-[#104426]"
          >
            <Sparkles size={20} />

            Create a Christmas Surprise

            <ArrowRight size={18} />
          </Link>

          <p className="mt-8 font-heading text-2xl text-[#FFE9A7]">
            Merry Christmas 2026!
          </p>

        </div>

      </section>

    </div>
  );
}
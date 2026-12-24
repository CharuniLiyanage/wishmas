
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Heart,
  Gift,
  Sparkles,
  Mail,
  TreePine,
  ArrowRight,
  Star,
  ShieldCheck,
  Share2,
} from "lucide-react";

import assetPath from "../utils/assetPath";

const features = [
  {
    icon: Mail,
    title: "Christmas Card Maker",
    description:
      "Create beautiful personalized Christmas cards and share warm wishes with the people you love.",
    link: "/card-maker",
    color: "bg-[#C41E3A]",
  },
  {
    icon: TreePine,
    title: "Decorate a Tree",
    description:
      "Bring your Christmas tree to life with beautiful decorations and festive creativity.",
    link: "/decorate-tree",
    color: "bg-[#A91B35]",
  },
  {
    icon: Gift,
    title: "Surprise Gifts",
    description:
      "Create magical gift experiences and surprise someone special with a memorable Christmas moment.",
    link: "/surprise-gifts",
    color: "bg-[#B8860B]",
  },
  {
    icon: Sparkles,
    title: "Christmas Magic",
    description:
      "Create a personalized Christmas surprise filled with love, memories, and festive magic.",
    link: "/christmas-magic",
    color: "bg-[#8F142B]",
  },
];

const values = [
  {
    icon: Gift,
    title: "Free to Enjoy",
    description:
      "Enjoy creating Christmas memories without worrying about subscriptions or payments.",
  },
  {
    icon: ShieldCheck,
    title: "No Account Needed",
    description:
      "Start creating your Christmas experiences instantly without creating an account.",
  },
  {
    icon: Share2,
    title: "Made to Share",
    description:
      "Share your creations with family, friends, and everyone who makes your life special.",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

export default function About() {
  return (
    <main className="overflow-hidden bg-[#FFF9F0] text-[#35131B]">
      {/* HERO SECTION */}
      <section className="relative flex min-h-[540px] items-center justify-center overflow-hidden md:min-h-[620px]">
        <img
          src={assetPath("images/christmas-hero.png")}
          alt="Christmas celebration"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />

        <div className="absolute inset-0 bg-gradient-to-b from-[#5C1022]/45 via-[#78152B]/45 to-[#4A0B1B]/5" />

        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
          className="relative z-10 mx-auto max-w-4xl px-6 py-24 text-center"
        >
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="mb-7 text-5xl md:text-6xl"
          >
            🎄
          </motion.div>

          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.35em] text-[#FFE9A7]">
            Discover the magic
          </p>

          <h1 className="mb-6 text-5xl font-extrabold tracking-tight text-white md:text-7xl">
            About <span className="text-[#FFE9A7]">Wishmas</span>
          </h1>

          <p className="mx-auto max-w-2xl text-lg leading-relaxed text-white/90 md:text-xl">
            A little place where Christmas wishes become beautiful memories
            and every moment feels magical.
          </p>

          <p className="mt-8 text-base font-medium tracking-wide text-[#FFE9A7] md:text-lg">
            Make a Wish, Share the Magic.
          </p>

          <div className="mt-10 flex justify-center">
            <Link
              to="/christmas-magic"
              className="group inline-flex items-center gap-3 rounded-full bg-[#FFF5E1] px-8 py-4 font-bold text-[#9D1832] shadow-xl transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-2xl"
            >
              Explore Christmas Magic
              <ArrowRight
                size={19}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
          </div>
        </motion.div>
      </section>

      {/* OUR STORY */}
      <section className="px-6 py-24 md:py-28">
        <div className="mx-auto grid max-w-6xl items-center gap-14 md:grid-cols-2">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
            transition={{ duration: 0.7 }}
          >
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.25em] text-[#B8860B]">
              Our Story
            </p>

            <h2 className="mb-7 text-4xl font-extrabold leading-tight text-[#70152A] md:text-5xl">
              The Magic Behind Wishmas
            </h2>

            <p className="mb-5 text-base leading-8 text-[#74545A]">
              Christmas is more than decorations, gifts, and celebrations.
              It's about love, kindness, togetherness, and the beautiful
              memories we create with the people who matter most.
            </p>

            <p className="mb-5 text-base leading-8 text-[#74545A]">
              Wishmas was created to bring a little extra magic into the
              Christmas season. It gives everyone a place to express their
              creativity, share heartfelt wishes, and surprise the people
              they love.
            </p>

            <p className="text-base leading-8 text-[#74545A]">
              Whether it's a personalized greeting card, a beautifully
              decorated Christmas tree, or a magical surprise, every little
              creation can make someone's Christmas more special.
            </p>

            <div className="mt-8 flex items-center gap-3 text-[#A91B35]">
              <Heart size={21} fill="currentColor" />
              <span className="font-semibold">
                Created with love and Christmas spirit.
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="absolute -inset-4 rounded-[2rem] border-2 border-[#E8C98B]" />

            <div className="relative flex min-h-[380px] flex-col items-center justify-center overflow-hidden rounded-[1.7rem] bg-gradient-to-br from-[#8F142B] via-[#B51F3B] to-[#5F1022] p-10 text-center shadow-2xl md:min-h-[440px]">
              <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full border border-white/10" />
              <div className="absolute -bottom-16 -left-12 h-56 w-56 rounded-full border border-white/10" />

              <Sparkles className="mb-7 text-[#FFE9A7]" size={48} />

              <h3 className="mb-5 text-3xl font-bold text-white md:text-4xl">
                Christmas is a feeling.
              </h3>

              <p className="max-w-sm text-base leading-8 text-white/85">
                A feeling of happiness, kindness, and love that becomes
                even more special when shared.
              </p>

              <div className="mt-9 flex items-center gap-2 text-[#FFE9A7]">
                <Star size={17} fill="currentColor" />
                <Star size={22} fill="currentColor" />
                <Star size={17} fill="currentColor" />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="bg-[#F9EEE4] px-6 py-24 md:py-28">
        <div className="mx-auto max-w-6xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            transition={{ duration: 0.7 }}
            className="mx-auto mb-16 max-w-2xl text-center"
          >
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.25em] text-[#B8860B]">
              Explore Wishmas
            </p>

            <h2 className="mb-5 text-4xl font-extrabold text-[#70152A] md:text-5xl">
              Discover Christmas Joy
            </h2>

            <p className="text-base leading-8 text-[#74545A]">
              Explore creative experiences designed to make your Christmas
              celebrations more memorable.
            </p>
          </motion.div>

          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature, index) => {
              const Icon = feature.icon;

              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 35 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.12,
                  }}
                  className="group flex flex-col rounded-3xl border border-[#EAD9C9] bg-[#FFFCF8] p-7 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-[#D9B77B] hover:shadow-xl"
                >
                  <div
                    className={`mb-7 flex h-14 w-14 items-center justify-center rounded-2xl ${feature.color} text-white shadow-lg transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110`}
                  >
                    <Icon size={27} />
                  </div>

                  <h3 className="mb-3 text-xl font-bold text-[#70152A]">
                    {feature.title}
                  </h3>

                  <p className="mb-7 flex-1 text-sm leading-7 text-[#80646A]">
                    {feature.description}
                  </p>

                  <Link
                    to={feature.link}
                    className="inline-flex items-center gap-2 font-bold text-[#B51F3B] transition-colors hover:text-[#7C1027]"
                  >
                    Explore
                    <ArrowRight
                      size={17}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* OUR VALUES */}
      <section className="px-6 py-24 md:py-28">
        <div className="mx-auto max-w-6xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            transition={{ duration: 0.7 }}
            className="mx-auto mb-16 max-w-2xl text-center"
          >
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.25em] text-[#B8860B]">
              What Makes Us Special
            </p>

            <h2 className="mb-5 text-4xl font-extrabold text-[#70152A] md:text-5xl">
              Made for Everyone
            </h2>

            <p className="text-base leading-8 text-[#74545A]">
              We believe that sharing Christmas happiness should be simple,
              accessible, and full of joy.
            </p>
          </motion.div>

          <div className="grid gap-10 md:grid-cols-3">
            {values.map((value, index) => {
              const Icon = value.icon;

              return (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.15,
                  }}
                  className="text-center"
                >
                  <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-[#E8C98B] bg-[#FFF2DD] text-[#A91B35]">
                    <Icon size={29} />
                  </div>

                  <h3 className="mb-3 text-xl font-bold text-[#70152A]">
                    {value.title}
                  </h3>

                  <p className="mx-auto max-w-sm text-sm leading-7 text-[#80646A]">
                    {value.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#8F142B] via-[#B51F3B] to-[#6A1024] px-6 py-24 text-center md:py-28">
        <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full border border-white/10" />
        <div className="absolute -bottom-28 -right-16 h-80 w-80 rounded-full border border-white/10" />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative z-10 mx-auto max-w-3xl"
        >
          <Sparkles className="mx-auto mb-7 text-[#FFE9A7]" size={42} />

          <h2 className="mb-6 text-4xl font-extrabold text-white md:text-5xl">
            Spread a Little
            <span className="block text-[#FFE9A7]">
              Christmas Magic
            </span>
          </h2>

          <p className="mx-auto mb-9 max-w-xl text-base leading-8 text-white/85 md:text-lg">
            Make someone's Christmas brighter. Create something special,
            share your wishes, and make memories that last beyond the season.
          </p>

          <Link
            to="/christmas-magic"
            className="group inline-flex items-center gap-3 rounded-full bg-[#FFF5E1] px-9 py-4 font-bold text-[#9D1832] shadow-xl transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-2xl"
          >
            Create Your Christmas Magic
            <ArrowRight
              size={19}
              className="transition-transform group-hover:translate-x-1"
            />
          </Link>

          <p className="mt-9 text-sm font-medium tracking-wider text-[#FFE9A7]">
            Made with ❤️ for Christmas 2026
          </p>
        </motion.div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#3D101B] px-6 py-8 text-center">
        <div className="mb-3 flex items-center justify-center gap-2 text-[#FFE9A7]">
          <TreePine size={20} />
          <span className="text-lg font-bold tracking-wide">Wishmas</span>
        </div>

        <p className="text-sm text-white/65">
          Make a Wish, Share the Magic.
        </p>

        <p className="mt-3 text-xs text-white/45">
          Merry Christmas 2026! 🎄
        </p>
      </footer>
    </main>
  );
}

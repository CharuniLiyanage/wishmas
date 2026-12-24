
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import assetPath from "../utils/assetPath";

import {
  Gift,
  Sparkles,
  Trophy,
  RotateCcw,
  Lock,
  Check,
  Star,
  Heart,
  PackageOpen,
  Crown,
  X,
  Share2,
  Copy,
  MessageCircle,
  CheckCheck,
} from "lucide-react";

// ================= GAME ASSETS =================

const ASSET_PATH = assetPath("images/gifts");
const STORAGE_KEY = "wishmas-gift-collection";

const giftBoxes = [
  { id: 1, name: "Ruby Gift", image: "red-gift.png", color: "#C41E3A" },
  { id: 2, name: "Emerald Gift", image: "green-gift.png", color: "#165B33" },
  { id: 3, name: "Golden Gift", image: "gold-gift.png", color: "#D4AF37" },
  { id: 4, name: "Sapphire Gift", image: "blue-gift.png", color: "#2563EB" },
  { id: 5, name: "Amethyst Gift", image: "purple-gift.png", color: "#9333EA" },
  { id: 6, name: "Rose Gift", image: "pink-gift.png", color: "#EC4899" },
];

// ================= REWARDS =================

const rewards = [
  {
    id: "teddy",
    name: "Christmas Teddy",
    image: "teddy.png",
    rarity: "Common",
    probability: 30,
    color: "#64748B",
    wish: "May your Christmas be filled with warm hugs, beautiful memories and endless happiness.",
  },
  {
    id: "chocolate",
    name: "Sweet Chocolate",
    image: "chocolate.png",
    rarity: "Common",
    probability: 30,
    color: "#64748B",
    wish: "May your holidays be as sweet as chocolate and filled with little moments of joy!",
  },
  {
    id: "snow-globe",
    name: "Magical Snow Globe",
    image: "snow-globe.png",
    rarity: "Rare",
    probability: 15,
    color: "#2563EB",
    wish: "May the magic of Christmas fill your heart with wonder, peace and beautiful dreams.",
  },
  {
    id: "reindeer",
    name: "Santa's Reindeer",
    image: "reindeer.png",
    rarity: "Rare",
    probability: 15,
    color: "#2563EB",
    wish: "May your Christmas journey lead you towards happiness, exciting adventures and new opportunities.",
  },
  {
    id: "love-letter",
    name: "Christmas Love Letter",
    image: "love-letter.png",
    rarity: "Special",
    probability: 8,
    color: "#DB2777",
    wish: "You deserve all the love, kindness and happiness in the world. Never forget how special you are!",
  },
  {
    id: "crown",
    name: "Golden Christmas Crown",
    image: "crown.png",
    rarity: "Legendary",
    probability: 2,
    color: "#B8860B",
    wish: "May this Christmas bring you extraordinary blessings, endless success and a future filled with golden opportunities!",
  },
];

// ================= HELPER FUNCTIONS =================

function loadCollection() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));

    if (!saved || typeof saved !== "object") {
      return {};
    }

    return Object.fromEntries(
      rewards.map((reward) => [
        reward.id,
        Math.max(0, Number(saved[reward.id]) || 0),
      ])
    );
  } catch {
    return {};
  }
}

function getRandomReward() {
  const random = Math.random() * 100;
  let cumulative = 0;

  for (const reward of rewards) {
    cumulative += reward.probability;

    if (random < cumulative) {
      return reward;
    }
  }

  return rewards[0];
}

// ================= SNOWFLAKES =================

const snowflakes = Array.from({ length: 35 }, (_, index) => ({
  id: index,
  left: (index * 37.7) % 100,
  size: 8 + (index % 5) * 4,
  duration: 6 + (index % 6),
  delay: -(index % 10),
}));

// ================= MAIN COMPONENT =================

export default function SurpriseGifts() {
  const [selectedGift, setSelectedGift] = useState(null);
  const [opening, setOpening] = useState(false);
  const [reward, setReward] = useState(null);
  const [showReward, setShowReward] = useState(false);
  const [collection, setCollection] = useState(loadCollection);
  const [isNewReward, setIsNewReward] = useState(false);
  const [showReset, setShowReset] = useState(false);
  const [copied, setCopied] = useState(false);

  const timerRef = useRef(null);
  const openingRef = useRef(false);
  const copyTimerRef = useRef(null);

  const collectedCount = rewards.filter(
    (item) => collection[item.id] > 0
  ).length;

  const totalOpened = rewards.reduce(
    (total, item) => total + (collection[item.id] || 0),
    0
  );

  const legendaryCount = collection.crown || 0;
  const collectionProgress = (collectedCount / rewards.length) * 100;
  const allCollected = collectedCount === rewards.length;

  // ================= SAVE COLLECTION =================

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(collection));
    } catch {
      // Game still works without persistent storage.
    }
  }, [collection]);

  useEffect(() => {
    return () => {
      clearTimeout(timerRef.current);
      clearTimeout(copyTimerRef.current);
    };
  }, []);

  // ================= SHARE GAME =================

  const getShareUrl = () => {
    return `${window.location.origin}${import.meta.env.BASE_URL}#/surprise-gifts`;
  };

  const getShareMessage = () => {
    return `🎁✨ Discover the magic of Christmas with Santa's Mystery Gifts!

Open mysterious gift boxes, uncover magical surprises and collect all six festive treasures!

Can you find the legendary Golden Christmas Crown? 👑

Play now and discover your surprise!

🎄 ${getShareUrl()}

With love, Wishmas ❤️`;
  };

  const shareGame = async () => {
    const shareData = {
      title: "Santa's Mystery Gifts | Wishmas",
      text: getShareMessage(),
      url: getShareUrl(),
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("Sharing failed:", error);
        }
      }
    } else {
      window.open(
        `https://wa.me/?text=${encodeURIComponent(getShareMessage())}`,
        "_blank",
        "noopener,noreferrer"
      );
    }
  };

  const shareOnWhatsApp = () => {
    window.open(
      `https://wa.me/?text=${encodeURIComponent(getShareMessage())}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const copyShareLink = async () => {
    try {
      await navigator.clipboard.writeText(getShareUrl());
      setCopied(true);

      clearTimeout(copyTimerRef.current);

      copyTimerRef.current = setTimeout(() => {
        setCopied(false);
      }, 2500);
    } catch {
      window.prompt("Copy your Wishmas share link:", getShareUrl());
    }
  };

  // ================= CONFETTI =================

  const celebrate = (selectedReward) => {
    const legendary = selectedReward.rarity === "Legendary";

    confetti({
      particleCount: legendary ? 250 : 110,
      spread: legendary ? 150 : 90,
      startVelocity: legendary ? 55 : 35,
      origin: { y: 0.6 },
      colors: ["#C41E3A", "#165B33", "#D4AF37", "#FFFFFF", "#FFE9A7"],
      disableForReducedMotion: true,
      zIndex: 200,
    });

    if (legendary) {
      confetti({
        particleCount: 100,
        angle: 60,
        spread: 80,
        origin: { x: 0, y: 0.7 },
        colors: ["#FFD700", "#FFFFFF"],
        disableForReducedMotion: true,
        zIndex: 200,
      });

      confetti({
        particleCount: 100,
        angle: 120,
        spread: 80,
        origin: { x: 1, y: 0.7 },
        colors: ["#FFD700", "#FFFFFF"],
        disableForReducedMotion: true,
        zIndex: 200,
      });
    }
  };

  // ================= OPEN GIFT =================

  const openGift = (gift) => {
    if (openingRef.current || selectedGift) return;

    openingRef.current = true;

    setSelectedGift(gift);
    setOpening(true);

    const randomReward = getRandomReward();

    setIsNewReward(!collection[randomReward.id]);

    timerRef.current = setTimeout(() => {
      setReward(randomReward);

      setCollection((previous) => ({
        ...previous,
        [randomReward.id]: (previous[randomReward.id] || 0) + 1,
      }));

      setOpening(false);
      setShowReward(true);
      openingRef.current = false;

      celebrate(randomReward);
    }, 1800);
  };

  // ================= PLAY AGAIN =================

  const playAgain = () => {
    clearTimeout(timerRef.current);

    openingRef.current = false;

    setSelectedGift(null);
    setOpening(false);
    setReward(null);
    setShowReward(false);
    setIsNewReward(false);
  };

  // ================= RESET COLLECTION =================

  const resetCollection = () => {
    setCollection({});
    setShowReset(false);
    playAgain();
  };

  const scrollToCollection = () => {
    setShowReward(false);

    document.getElementById("gift-collection")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <div className="min-h-screen bg-[#FFF5E1] font-body text-[#165B33]">

      {/* ================= HERO SECTION ================= */}

      <section className="relative overflow-hidden bg-[#104426] px-5 py-16 text-center text-white md:py-24">

        <img
          src={`${ASSET_PATH}/gift-background.jpg`}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-b from-[#031B14]/5 via-[#031B14]/65 to-[#104426]/95" />

        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          {snowflakes.map((flake) => (
            <motion.span
              key={flake.id}
              initial={{ top: "-10%" }}
              animate={{ top: "110%" }}
              transition={{
                duration: flake.duration,
                delay: flake.delay,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute text-white/60"
              style={{
                left: `${flake.left}%`,
                fontSize: flake.size,
              }}
            >
              ❄
            </motion.span>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative mx-auto max-w-3xl"
        >
          <motion.div
            animate={{ y: [0, -8, 0], rotate: [-5, 5, -5] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="mx-auto mb-5 flex h-24 w-24 items-center justify-center rounded-3xl border border-[#D4AF37]/60 bg-white/10 backdrop-blur-md"
          >
            <Gift size={48} className="text-[#FFE9A7]" />
          </motion.div>

          <p className="mb-4 text-xs font-semibold tracking-[0.3em] text-[#FFE9A7]">
            A LITTLE CHRISTMAS MAGIC
          </p>

          <h1 className="font-heading text-4xl font-bold md:text-6xl">
            Santa's Mystery Gifts
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-white/85 md:text-base">
            Every gift holds a little Christmas magic.
            Choose your favorite box, discover a surprise
            and collect all the festive treasures!
          </p>

          <div className="mt-6 flex items-center justify-center gap-2 text-sm text-[#FFE9A7]">
            <Sparkles size={17} />
            Will you discover the legendary gift?
            <Sparkles size={17} />
          </div>

          {/* SHARE BUTTONS */}

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">

            <button
              type="button"
              onClick={shareGame}
              className="inline-flex items-center gap-2 rounded-xl bg-[#D4AF37] px-6 py-3 text-sm font-bold text-[#104426] shadow-lg transition-all hover:-translate-y-1 hover:bg-[#FFE9A7]"
            >
              <Share2 size={18} />
              Share Mystery Gifts
            </button>

            <button
              type="button"
              onClick={shareOnWhatsApp}
              className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-md transition-all hover:-translate-y-1 hover:bg-white/20"
            >
              <MessageCircle size={18} />
              WhatsApp
            </button>

            <button
              type="button"
              onClick={copyShareLink}
              className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-md transition-all hover:-translate-y-1 hover:bg-white/20"
            >
              {copied ? <CheckCheck size={18} /> : <Copy size={18} />}
              {copied ? "Link Copied!" : "Copy Link"}
            </button>

          </div>

        </motion.div>
      </section>

      {/* ================= GAME STATISTICS ================= */}

      <section className="relative z-10 mx-auto -mt-7 max-w-5xl px-4">
        <div className="grid grid-cols-3 gap-2 md:gap-5">

          <div className="rounded-2xl border border-[#D4AF37]/30 bg-white p-3 text-center shadow-xl md:p-6">
            <PackageOpen className="mx-auto mb-2 text-[#C41E3A]" size={25} />
            <p className="text-2xl font-bold md:text-4xl">{totalOpened}</p>
            <p className="mt-1 text-[10px] text-gray-500 md:text-xs">Gifts Opened</p>
          </div>

          <div className="rounded-2xl border border-[#D4AF37]/30 bg-white p-3 text-center shadow-xl md:p-6">
            <Trophy className="mx-auto mb-2 text-[#D4AF37]" size={25} />
            <p className="text-2xl font-bold md:text-4xl">{collectedCount}/{rewards.length}</p>
            <p className="mt-1 text-[10px] text-gray-500 md:text-xs">Gifts Collected</p>
          </div>

          <div className="rounded-2xl border border-[#D4AF37]/30 bg-white p-3 text-center shadow-xl md:p-6">
            <Crown className="mx-auto mb-2 text-[#D4AF37]" size={25} />
            <p className="text-2xl font-bold md:text-4xl">{legendaryCount}</p>
            <p className="mt-1 text-[10px] text-gray-500 md:text-xs">Legendary Gifts</p>
          </div>

        </div>
      </section>

      {/* ================= GIFT GAME ================= */}

      <section className="mx-auto max-w-6xl px-4 py-14 md:py-20">

        <div className="mb-9 text-center">
          <p className="mb-3 text-xs font-semibold tracking-widest text-[#C41E3A]">
            LET THE MAGIC BEGIN
          </p>

          <h2 className="font-heading text-3xl font-bold md:text-4xl">
            Choose Your Mystery Gift
          </h2>

          <p role="status" className="mt-3 text-sm text-gray-500">
            {opening
              ? "Santa is preparing your surprise..."
              : selectedGift
              ? "Your Christmas surprise has been revealed!"
              : "Pick any gift box to reveal a magical surprise."}
          </p>
        </div>

        <div className="relative overflow-hidden rounded-[30px] border-2 border-[#D4AF37]/50 bg-[#104426] p-4 shadow-2xl md:p-10">

          <img
            src={`${ASSET_PATH}/gift-background.jpg`}
            alt=""
            className="absolute inset-0 h-full w-full object-cover"
          />

          <div className="absolute inset-0 bg-[#031B14]/80 backdrop-blur-sm" />

          <div className="relative grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-6">

            {giftBoxes.map((gift, index) => {
              const isSelected = selectedGift?.id === gift.id;
              const isOther = selectedGift && !isSelected;

              return (
                <motion.button
                  key={gift.id}
                  type="button"
                  disabled={Boolean(selectedGift)}
                  aria-label={`Open ${gift.name}`}
                  onClick={() => openGift(gift)}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: isOther ? 0.35 : 1, y: 0 }}
                  transition={{ delay: selectedGift ? 0 : index * 0.08 }}
                  whileHover={selectedGift ? {} : { y: -8 }}
                  whileTap={selectedGift ? {} : { scale: 0.95 }}
                  className={`relative overflow-hidden rounded-2xl border p-3 text-center backdrop-blur-md transition-colors md:p-6 ${
                    isSelected
                      ? "border-[#FFE9A7] bg-[#D4AF37]/20"
                      : "border-white/20 bg-white/10"
                  }`}
                >
                  <div
                    className="pointer-events-none absolute left-1/2 top-1/2 h-32 w-32 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-30 blur-3xl"
                    style={{ backgroundColor: gift.color }}
                  />

                  <div className="relative flex aspect-square items-center justify-center">
                    {isSelected && !opening && reward ? (
                      <motion.img
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        src={`${ASSET_PATH}/rewards/${reward.image}`}
                        alt={reward.name}
                        className="h-full max-h-48 w-full object-contain drop-shadow-2xl"
                      />
                    ) : (
                      <motion.img
                        src={`${ASSET_PATH}/boxes/${gift.image}`}
                        alt={gift.name}
                        draggable={false}
                        animate={
                          isSelected && opening
                            ? {
                                rotate: [0, -15, 15, -12, 12, 0],
                                scale: [1, 1.1, 1.2, 1],
                              }
                            : selectedGift
                            ? {}
                            : { y: [0, -6, 0] }
                        }
                        transition={{
                          duration: isSelected && opening ? 0.45 : 2.5,
                          repeat: !selectedGift || (isSelected && opening) ? Infinity : 0,
                          delay: isSelected && opening ? 0 : index * 0.2,
                        }}
                        className="h-full max-h-48 w-full object-contain drop-shadow-2xl"
                      />
                    )}
                  </div>

                  <p className="relative mt-3 text-xs font-semibold text-white md:text-base">
                    {isSelected && !opening ? "Gift Revealed!" : gift.name}
                  </p>

                  <div className="relative mt-2 flex items-center justify-center gap-1 text-[10px] text-[#FFE9A7] md:text-xs">
                    {isSelected && opening ? (
                      <>
                        <Sparkles size={14} />
                        Opening...
                      </>
                    ) : isSelected ? (
                      <>
                        <Check size={14} />
                        Opened
                      </>
                    ) : (
                      <>
                        <Lock size={12} />
                        Mystery Gift
                      </>
                    )}
                  </div>
                </motion.button>
              );
            })}

          </div>

          <div className="relative mt-7 text-center">
            {opening ? (
              <div className="flex items-center justify-center gap-2 text-sm text-[#FFE9A7]">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                >
                  <Sparkles size={20} />
                </motion.div>
                Unwrapping Christmas magic...
              </div>
            ) : selectedGift ? (
              <button
                onClick={playAgain}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#C41E3A] px-7 py-3 font-semibold text-white hover:bg-[#A5152E]"
              >
                <RotateCcw size={18} />
                Play Again
              </button>
            ) : (
              <p className="text-xs text-[#FFE9A7] md:text-sm">
                Every box has a surprise. Trust your Christmas instincts!
              </p>
            )}
          </div>

        </div>
      </section>

      {/* ================= GIFT COLLECTION ================= */}

      <section id="gift-collection" className="scroll-mt-24 bg-white px-4 py-14 md:py-20">

        <div className="mx-auto max-w-6xl">

          <div className="mb-8 text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#FFF5E1]">
              <Trophy size={32} className="text-[#D4AF37]" />
            </div>

            <h2 className="font-heading text-3xl font-bold md:text-4xl">
              Your Christmas Collection
            </h2>

            <p className="mt-3 text-sm text-gray-500">
              Open mystery gifts and collect all six Christmas treasures.
            </p>
          </div>

          {/* Collection progress */}

          <div className="mb-9 rounded-2xl border border-[#D4AF37]/30 bg-[#FFF5E1] p-5 md:p-7">
            <div className="mb-3 flex items-center justify-between gap-3">
              <p className="text-sm font-semibold">Collection Progress</p>
              <p className="text-sm font-bold text-[#C41E3A]">
                {collectedCount} of {rewards.length}
              </p>
            </div>

            <div className="h-3 overflow-hidden rounded-full bg-[#165B33]/15">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${collectionProgress}%` }}
                transition={{ duration: 0.6 }}
                className="h-full rounded-full bg-gradient-to-r from-[#165B33] to-[#D4AF37]"
              />
            </div>

            <p className="mt-3 text-center text-xs text-gray-500">
              {allCollected
                ? "Congratulations! Your Christmas collection is complete!"
                : `${rewards.length - collectedCount} more treasures to discover!`}
            </p>
          </div>

          {/* Reward collection cards */}

          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-6">
            {rewards.map((item) => {
              const count = collection[item.id] || 0;
              const unlocked = count > 0;

              return (
                <motion.div
                  key={item.id}
                  whileHover={{ y: -4 }}
                  className={`relative overflow-hidden rounded-2xl border-2 p-4 text-center md:p-6 ${
                    unlocked
                      ? "border-[#D4AF37]/40 bg-[#FFF5E1]"
                      : "border-gray-200 bg-gray-50"
                  }`}
                >
                  <div
                    className="absolute left-3 top-3 rounded-full px-2 py-1 text-[9px] font-semibold text-white md:text-[10px]"
                    style={{ backgroundColor: item.color }}
                  >
                    {item.rarity}
                  </div>

                  {unlocked && (
                    <div className="absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-full bg-[#165B33] text-white">
                      <Check size={15} />
                    </div>
                  )}

                  <div className="relative mx-auto mt-6 flex aspect-square max-w-40 items-center justify-center">
                    <img
                      src={`${ASSET_PATH}/rewards/${item.image}`}
                      alt={unlocked ? item.name : "Locked reward"}
                      className={`h-full w-full object-contain transition-all ${
                        unlocked ? "drop-shadow-lg" : "brightness-0 opacity-15"
                      }`}
                    />

                    {!unlocked && (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="rounded-full bg-white/90 p-3 shadow">
                          <Lock size={24} className="text-gray-400" />
                        </div>
                      </div>
                    )}
                  </div>

                  <h3 className="mt-4 font-heading text-base font-bold md:text-xl">
                    {unlocked ? item.name : "Mystery Treasure"}
                  </h3>

                  <p className="mt-2 text-xs text-gray-500">
                    {unlocked ? `Collected ×${count}` : "Not discovered yet"}
                  </p>

                  <p className="mt-2 text-[10px] font-semibold md:text-xs" style={{ color: item.color }}>
                    {item.probability}% Drop Chance
                  </p>
                </motion.div>
              );
            })}
          </div>

          {/* Collection completed */}

          {allCollected && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="mt-8 rounded-3xl border-2 border-[#D4AF37] bg-[#104426] p-8 text-center text-white"
            >
              <div className="text-6xl">🏆</div>

              <h3 className="mt-4 font-heading text-3xl font-bold text-[#FFE9A7]">
                Christmas Master Collector!
              </h3>

              <p className="mt-3 text-sm text-white/80">
                You've discovered every magical Christmas treasure. Santa is proud of you!
              </p>

              <div className="mt-4 text-2xl">⭐⭐⭐⭐⭐</div>
            </motion.div>
          )}

          <div className="mt-7 text-center">
            <button
              onClick={() => setShowReset(true)}
              disabled={totalOpened === 0 || opening}
              className="inline-flex items-center gap-2 text-xs text-gray-400 transition-colors hover:text-[#C41E3A] disabled:opacity-40"
            >
              <RotateCcw size={14} />
              Reset Collection
            </button>
          </div>

        </div>
      </section>

      {/* ================= CHRISTMAS MESSAGE ================= */}

      <section className="bg-[#C41E3A] px-5 py-12 text-center text-white">
        <Heart size={35} className="mx-auto mb-4 text-[#FFE9A7]" />

        <h2 className="font-heading text-3xl font-bold">
          The Greatest Gift Is Love
        </h2>

        <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-white/85">
          Christmas is not just about the gifts we receive,
          but the love, kindness and happiness we share with
          the people around us.
        </p>
      </section>

      {/* ================= REWARD MODAL ================= */}

      <AnimatePresence>
        {showReward && reward && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/75 p-4 backdrop-blur-md"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Christmas reward"
              initial={{ scale: 0.7, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: "spring", stiffness: 200, damping: 18 }}
              className="relative max-h-[90vh] w-full max-w-md overflow-y-auto rounded-3xl border-2 border-[#D4AF37] bg-[#104426] p-6 text-center text-white shadow-2xl md:p-8"
            >
              <button
                aria-label="Close reward"
                onClick={() => setShowReward(false)}
                className="absolute right-4 top-4 z-10 rounded-full bg-white/10 p-2 text-white"
              >
                <X size={19} />
              </button>

              <p className="mb-3 text-xs font-semibold tracking-widest text-[#FFE9A7]">
                {reward.rarity === "Legendary"
                  ? "AN EXTRAORDINARY DISCOVERY!"
                  : "YOUR CHRISTMAS SURPRISE"}
              </p>

              <div className="relative mx-auto flex h-44 w-44 items-center justify-center md:h-52 md:w-52">
                <motion.div
                  animate={{ scale: [0.8, 1.2, 0.8], opacity: [0.3, 0.7, 0.3] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute inset-0 rounded-full bg-[#D4AF37] blur-3xl"
                />

                <motion.img
                  initial={{ scale: 0, rotate: -25 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: "spring", delay: 0.15 }}
                  src={`${ASSET_PATH}/rewards/${reward.image}`}
                  alt={reward.name}
                  className="relative h-full w-full object-contain drop-shadow-2xl"
                />

                <motion.div
                  animate={{ rotate: [0, 20, 0], scale: [1, 1.3, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute -left-2 top-5 text-[#FFE9A7]"
                >
                  <Sparkles size={25} />
                </motion.div>

                <motion.div
                  animate={{ rotate: [0, -20, 0], scale: [1, 1.3, 1] }}
                  transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                  className="absolute -right-2 bottom-6 text-[#FFE9A7]"
                >
                  <Star size={24} />
                </motion.div>
              </div>

              <span
                className="mt-4 inline-flex items-center gap-1 rounded-full px-4 py-1.5 text-xs font-bold text-white"
                style={{ backgroundColor: reward.color }}
              >
                {reward.rarity === "Legendary" && <Crown size={14} />}
                {reward.rarity}
              </span>

              <h2 className="mt-4 font-heading text-3xl font-bold text-[#FFE9A7]">
                {reward.name}
              </h2>

              {isNewReward && (
                <p className="mt-3 text-xs font-semibold text-[#FFE9A7]">
                  ✨ New Treasure Added to Your Collection!
                </p>
              )}

              <div className="mt-5 rounded-2xl border border-[#D4AF37]/30 bg-white/10 p-5">
                <Heart size={20} className="mx-auto mb-3 text-[#FFE9A7]" />

                <p className="text-sm leading-relaxed text-white/90">
                  "{reward.wish}"
                </p>

                <p className="mt-3 text-xs text-[#FFE9A7]">
                  With love, Santa 🎅
                </p>
              </div>

              <div className="mt-6 space-y-3">
                <button
                  onClick={playAgain}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#C41E3A] px-5 py-4 text-sm font-semibold text-white hover:bg-[#A5152E]"
                >
                  <Gift size={19} />
                  Open Another Gift
                </button>

                <button
                  onClick={scrollToCollection}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#D4AF37] px-5 py-3 text-sm font-semibold text-[#104426]"
                >
                  <Trophy size={18} />
                  View My Collection
                </button>

                <button
                  onClick={shareGame}
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/20"
                >
                  <Share2 size={18} />
                  Share Mystery Gifts
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ================= RESET CONFIRMATION ================= */}

      <AnimatePresence>
        {showReset && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[110] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Reset collection"
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              className="w-full max-w-sm rounded-3xl bg-white p-7 text-center shadow-2xl"
            >
              <RotateCcw size={38} className="mx-auto text-[#C41E3A]" />

              <h2 className="mt-4 font-heading text-2xl font-bold">
                Reset Collection?
              </h2>

              <p className="mt-3 text-sm leading-relaxed text-gray-500">
                All your collected gifts and game statistics
                will be permanently removed from this browser.
              </p>

              <div className="mt-6 grid grid-cols-2 gap-3">
                <button
                  onClick={() => setShowReset(false)}
                  className="rounded-xl border border-gray-200 px-4 py-3 text-sm font-medium"
                >
                  Cancel
                </button>

                <button
                  onClick={resetCollection}
                  className="rounded-xl bg-[#C41E3A] px-4 py-3 text-sm font-semibold text-white"
                >
                  Reset
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}

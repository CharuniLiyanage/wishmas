import assetPath from "../utils/assetPath";
import { useCallback, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { toPng } from "html-to-image";
import confetti from "canvas-confetti";

import {
  Gamepad2,
  Timer,
  Trophy,
  Sparkles,
  TreePine,
  ArrowLeft,
  Play,
  RotateCcw,
  Undo2,
  Download,
  Lightbulb,
  Check,
  Gift,
  Clock,
  Target,
  Image as ImageIcon,
} from "lucide-react";

// ================= GAME DATA =================

const GAME_PATH = assetPath("images/game");

const backgrounds = [
  {
    id: "room",
    name: "Cozy Room",
    image: `${GAME_PATH}/backgrounds/cozy-room.jpg`,
  },
  {
    id: "village",
    name: "Snowy Village",
    image: `${GAME_PATH}/backgrounds/snowy-village.jpg`,
  },
  {
    id: "workshop",
    name: "Santa's Workshop",
    image: `${GAME_PATH}/backgrounds/santa-workshop.jpg`,
  },
];

const decorations = [
  {
    id: "red",
    name: "Red Bauble",
    image: "red-bauble.png",
    points: 10,
    size: 9,
  },
  {
    id: "gold",
    name: "Gold Bauble",
    image: "gold-bauble.png",
    points: 10,
    size: 9,
  },
  {
    id: "star",
    name: "Golden Star",
    image: "star.png",
    points: 20,
    size: 13,
  },
  {
    id: "bell",
    name: "Christmas Bell",
    image: "bell.png",
    points: 15,
    size: 11,
  },
  {
    id: "ribbon",
    name: "Red Ribbon",
    image: "ribbon.png",
    points: 15,
    size: 12,
  },
  {
    id: "candy",
    name: "Candy Cane",
    image: "candy-cane.png",
    points: 10,
    size: 11,
  },
  {
    id: "snowflake",
    name: "Snowflake",
    image: "snowflake.png",
    points: 10,
    size: 10,
  },
  {
    id: "gift",
    name: "Christmas Gift",
    image: "gift.png",
    points: 15,
    size: 17,
  },
];

const levels = {
  easy: {
    name: "Easy",
    time: 60,
    target: 10,
    color: "#165B33",
    emoji: "😊",
  },
  medium: {
    name: "Medium",
    time: 45,
    target: 15,
    color: "#B8860B",
    emoji: "😎",
  },
  hard: {
    name: "Hard",
    time: 30,
    target: 20,
    color: "#C41E3A",
    emoji: "🔥",
  },
};

const treeLights = Array.from(
  { length: 36 },
  (_, index) => {
    const y = 23 + (index % 6) * 10;
    const width = 5 + (y - 23) * 0.43;

    return {
      x:
        50 -
        width +
        ((Math.floor(index / 6) + 0.5) / 6) *
          width *
          2,
      y,
      color: [
        "#FFD700",
        "#FF416C",
        "#FFFFFF",
        "#38BDF8",
        "#4ADE80",
      ][index % 5],
    };
  }
);

function getBestScores() {
  try {
    return (
      JSON.parse(
        localStorage.getItem("wishmas-tree-scores")
      ) || {}
    );
  } catch {
    return {};
  }
}

function formatTime(seconds) {
  const minutes = Math.floor(seconds / 60);
  const remaining = seconds % 60;

  return `${String(minutes).padStart(2, "0")}:${String(
    remaining
  ).padStart(2, "0")}`;
}

// ================= MAIN COMPONENT =================

export default function DecorateTree() {
  const boardRef = useRef(null);
  const deadlineRef = useRef(0);

  const [screen, setScreen] = useState("menu");
  const [mode, setMode] = useState("free");
  const [difficulty, setDifficulty] = useState("easy");

  const [background, setBackground] = useState("room");
  const [selectedDecoration, setSelectedDecoration] =
    useState(null);

  const [placedDecorations, setPlacedDecorations] =
    useState([]);

  const [lightsOn, setLightsOn] = useState(false);
  const [timeLeft, setTimeLeft] = useState(60);
  const [bestScores, setBestScores] =
    useState(getBestScores);

  const [downloading, setDownloading] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [newBest, setNewBest] = useState(false);

  const level = levels[difficulty];

  const score = placedDecorations.reduce(
    (total, item) => total + item.points,
    0
  );

  const selectedBackground =
    backgrounds.find((item) => item.id === background) ||
    backgrounds[0];

  const isTimed = mode === "timed";

  const progress = Math.min(
    (placedDecorations.length / level.target) * 100,
    100
  );

  // ================= GAME RESULT =================

  const finishGame = useCallback((won, finalScore) => {
    const previousBest = bestScores[difficulty] || 0;

    if (finalScore > previousBest) {
      const updatedScores = {
        ...bestScores,
        [difficulty]: finalScore,
      };

      setBestScores(updatedScores);
      setNewBest(true);

      try {
        localStorage.setItem(
          "wishmas-tree-scores",
          JSON.stringify(updatedScores)
        );
      } catch {
        // Game continues if browser storage is unavailable.
      }
    }

    setScreen(won ? "victory" : "gameover");

    if (won) {
      confetti({
        particleCount: 150,
        spread: 100,
        origin: { y: 0.6 },
        colors: [
          "#C41E3A",
          "#165B33",
          "#D4AF37",
          "#FFFFFF",
        ],
        disableForReducedMotion: true,
      });
    }
  }, [bestScores, difficulty]);

  // ================= TIMER =================

  useEffect(() => {
    if (screen !== "playing" || mode !== "timed" || timeLeft <= 0) {
      return;
    }

    const remainingMs = deadlineRef.current - Date.now();
    const delay = Math.max(0, remainingMs - (timeLeft - 1) * 1000);
    const timer = setTimeout(() => {
      const remaining = Math.max(0, Math.ceil((deadlineRef.current - Date.now()) / 1000));
      if (remaining === 0) {
        setTimeLeft(0);
        finishGame(false, score);
      } else {
        setTimeLeft(remaining);
      }
    }, Math.max(1, delay));

    return () => clearTimeout(timer);
  }, [screen, mode, timeLeft, finishGame, score]);

  // ================= START GAME =================

  const startGame = (selectedMode = mode) => {
    setMode(selectedMode);
    setPlacedDecorations([]);
    setSelectedDecoration(null);
    setLightsOn(false);
    deadlineRef.current = Date.now() + level.time * 1000;
    setTimeLeft(level.time);
    setFeedback("");
    setNewBest(false);
    setScreen("playing");
  };

  // ================= PLACE DECORATION =================

  const placeDecoration = (
    decorationId,
    clientX,
    clientY
  ) => {
    if (!boardRef.current || screen !== "playing") {
      return;
    }

    if (isTimed && (timeLeft <= 0 || Date.now() >= deadlineRef.current)) return;

    const decoration = decorations.find(
      (item) => item.id === decorationId
    );

    if (!decoration) return;

    const rect =
      boardRef.current.getBoundingClientRect();

    const x =
      ((clientX - rect.left) / rect.width) * 100;

    const y =
      ((clientY - rect.top) / rect.height) * 100;

    if (decoration.id === "gift") {
      if (y < 78 || y > 94 || x < 15 || x > 85) {
        setFeedback("Place gifts underneath the tree!");
        return;
      }
    } else if (decoration.id === "star") {
      if (y < 7 || y > 24 || Math.abs(x - 50) > 12) {
        setFeedback("Place the star at the top!");
        return;
      }

      if (
        placedDecorations.some(
          (item) => item.id === "star"
        )
      ) {
        setFeedback("Your tree already has a star!");
        return;
      }
    } else {
      const allowedWidth =
        5 + (y - 16) * 0.48;

      if (
        y < 16 ||
        y > 80 ||
        Math.abs(x - 50) > allowedWidth
      ) {
        setFeedback("Place your decoration on the tree!");
        return;
      }
    }

    // Prevent overlapping decorations.

    const overlapping = placedDecorations.some(
      (item) =>
        Math.hypot(item.x - x, item.y - y) < 6
    );

    if (overlapping) {
      setFeedback("Choose another spot!");
      return;
    }

    if (placedDecorations.length >= 60) {
      setFeedback("Your tree is full of Christmas magic!");
      return;
    }

    const nextDecorations = [
      ...placedDecorations,
      {
        ...decoration,
        instanceId: crypto.randomUUID(),
        x,
        y,
      },
    ];

    setPlacedDecorations(nextDecorations);

    if (isTimed && nextDecorations.length >= level.target) {
      finishGame(true, score + decoration.points);
    }

    setFeedback(
      isTimed
        ? `+${decoration.points} points!`
        : `${decoration.name} added!`
    );
  };

  // ================= DRAG AND DROP =================

  const handleDrop = (event) => {
    event.preventDefault();

    const decorationId =
      event.dataTransfer.getData("decoration");

    if (decorationId) {
      placeDecoration(
        decorationId,
        event.clientX,
        event.clientY
      );
    }
  };

  // ================= TAP TO PLACE =================

  const handleBoardClick = (event) => {
    if (!selectedDecoration) {
      setFeedback("Choose a decoration first!");
      return;
    }

    placeDecoration(
      selectedDecoration,
      event.clientX,
      event.clientY
    );
  };

  // ================= UNDO =================

  const undoDecoration = () => {
    setPlacedDecorations((previous) =>
      previous.slice(0, -1)
    );

    setFeedback("Last decoration removed.");
  };

  // ================= RESET =================

  const resetTree = () => {
    setPlacedDecorations([]);
    setSelectedDecoration(null);
    setLightsOn(false);
    setFeedback("Your tree is ready for a fresh start!");
  };

  // ================= DOWNLOAD =================

  const downloadTree = async () => {
    if (!boardRef.current || downloading) return;

    setDownloading(true);

    try {
      await document.fonts.ready;

      await Promise.all(
        Array.from(
          boardRef.current.querySelectorAll("img")
        ).map((image) => image.decode())
      );

      const dataUrl = await toPng(boardRef.current, {
        pixelRatio: 3,
        cacheBust: true,
      });

      const link = document.createElement("a");

      link.download = "wishmas-christmas-tree.png";
      link.href = dataUrl;
      link.click();

      setFeedback("Your Christmas tree has been downloaded!");
    } catch (error) {
      console.error(error);
      setFeedback("Download failed. Please try again.");
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FFF5E1] font-body text-[#165B33]">

      {/* ================= PAGE HEADER ================= */}

      <section className="relative overflow-hidden bg-gradient-to-br from-[#104426] via-[#165B33] to-[#082E20] px-5 py-14 text-center text-white md:py-20">

        <div className="pointer-events-none absolute -left-6 top-0 text-[160px] text-white/10">
          ❄
        </div>

        <div className="pointer-events-none absolute -right-6 bottom-0 text-[160px] text-white/10">
          ❄
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative mx-auto max-w-3xl"
        >
          <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-3xl border border-[#D4AF37]/50 bg-white/10">
            <Gamepad2
              size={40}
              className="text-[#FFE9A7]"
            />
          </div>

          <p className="mb-4 text-xs font-semibold tracking-[0.25em] text-[#FFE9A7]">
            WISHMAS MINI GAMES
          </p>

          <h1 className="font-heading text-4xl font-bold md:text-6xl">
            Christmas Tree Challenge
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-white/80 md:text-base">
            Decorate, play and create your own magical
            Christmas masterpiece!
          </p>
        </motion.div>

      </section>

      {/* ================= GAME MENU ================= */}

      {screen === "menu" && (
        <section className="mx-auto max-w-6xl px-4 py-12 md:py-16">

          <div className="mb-9 text-center">
            <h2 className="font-heading text-3xl font-bold">
              Choose Your Game Mode
            </h2>

            <p className="mt-3 text-sm text-gray-500">
              Relax and decorate or race against the clock!
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">

            {/* FREE MODE */}

            <motion.div
              whileHover={{ y: -5 }}
              className="overflow-hidden rounded-3xl border border-[#D4AF37]/40 bg-white shadow-xl"
            >
              <div className="relative h-64 overflow-hidden">

                <img
                  src={backgrounds[0].image}
                  alt="Cozy Christmas room"
                  className="absolute inset-0 h-full w-full object-cover"
                />

                <div className="absolute inset-0 bg-black/20" />

                <img
                  src={`${GAME_PATH}/christmas-tree.png`}
                  alt="Christmas tree"
                  className="absolute bottom-2 left-1/2 h-[90%] -translate-x-1/2 object-contain"
                />

                <span className="absolute left-4 top-4 rounded-full bg-[#165B33] px-4 py-2 text-xs font-medium text-white">
                  Relax & Create
                </span>

              </div>

              <div className="p-7">

                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#165B33] text-white">
                  <TreePine size={25} />
                </div>

                <h3 className="font-heading text-3xl font-bold">
                  Free Decoration
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-gray-500">
                  Create your dream Christmas tree at your
                  own pace. No timer, no pressure, just
                  Christmas magic!
                </p>

                <div className="mt-5 space-y-3 text-sm">
                  {[
                    "Unlimited time",
                    "Creative freedom",
                    "Beautiful backgrounds",
                    "Download your masterpiece",
                  ].map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-2"
                    >
                      <Check size={16} />
                      {item}
                    </div>
                  ))}
                </div>

                <button
                  onClick={() => startGame("free")}
                  className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-[#165B33] px-5 py-4 font-semibold text-white hover:bg-[#104426]"
                >
                  <Play size={19} />
                  Start Decorating
                </button>

              </div>
            </motion.div>

            {/* TIMED MODE */}

            <motion.div
              whileHover={{ y: -5 }}
              className="overflow-hidden rounded-3xl border border-[#D4AF37]/40 bg-white shadow-xl"
            >
              <div className="relative h-64 overflow-hidden">

                <img
                  src={backgrounds[1].image}
                  alt="Snowy Christmas village"
                  className="absolute inset-0 h-full w-full object-cover"
                />

                <div className="absolute inset-0 bg-black/20" />

                <img
                  src={`${GAME_PATH}/christmas-tree.png`}
                  alt="Christmas challenge tree"
                  className="absolute bottom-2 left-1/2 h-[90%] -translate-x-1/2 object-contain"
                />

                <div className="absolute right-5 top-5 rounded-2xl bg-[#C41E3A] p-4 text-center text-white shadow-xl">
                  <Timer className="mx-auto mb-1" />
                  <p className="text-xl font-bold">01:00</p>
                </div>

                <span className="absolute left-4 top-4 rounded-full bg-[#C41E3A] px-4 py-2 text-xs font-medium text-white">
                  Race Against Time
                </span>

              </div>

              <div className="p-7">

                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#C41E3A] text-white">
                  <Timer size={25} />
                </div>

                <h3 className="font-heading text-3xl font-bold">
                  Timed Challenge
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-gray-500">
                  Race against the clock, place decorations
                  and become a Christmas decorating champion!
                </p>

                <p className="mb-3 mt-5 text-sm font-semibold">
                  Select Difficulty
                </p>

                <div className="grid grid-cols-3 gap-2">

                  {Object.entries(levels).map(
                    ([id, item]) => (
                      <button
                        key={id}
                        onClick={() => setDifficulty(id)}
                        aria-pressed={difficulty === id}
                        className={`rounded-xl border-2 p-3 text-center transition-all ${
                          difficulty === id
                            ? "border-[#D4AF37] bg-[#FFF5E1]"
                            : "border-gray-100 bg-gray-50"
                        }`}
                      >
                        <div className="text-2xl">
                          {item.emoji}
                        </div>

                        <p
                          className="mt-1 text-xs font-bold"
                          style={{ color: item.color }}
                        >
                          {item.name}
                        </p>

                        <p className="mt-1 text-[10px] text-gray-500">
                          {item.time}s
                        </p>

                        <p className="text-[10px] text-gray-500">
                          {item.target} items
                        </p>
                      </button>
                    )
                  )}

                </div>

                <button
                  onClick={() => startGame("timed")}
                  className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-[#C41E3A] px-5 py-4 font-semibold text-white hover:bg-[#A5152E]"
                >
                  <Play size={19} />
                  Start Challenge
                </button>

              </div>
            </motion.div>

          </div>

          {/* PERSONAL BEST SCORES */}

          <div className="mt-9 rounded-3xl border border-[#D4AF37]/30 bg-[#104426] p-6 text-white md:p-8">

            <div className="mb-6 flex items-center justify-center gap-3">
              <Trophy
                size={28}
                className="text-[#FFE9A7]"
              />

              <h2 className="font-heading text-2xl font-bold">
                Your Personal Best
              </h2>
            </div>

            <div className="grid grid-cols-3 gap-3">

              {Object.entries(levels).map(
                ([id, item]) => (
                  <div
                    key={id}
                    className="rounded-2xl border border-white/10 bg-white/10 p-4 text-center"
                  >
                    <p className="text-xs text-white/70">
                      {item.name}
                    </p>

                    <p className="mt-2 text-3xl font-bold text-[#FFE9A7]">
                      {bestScores[id] || 0}
                    </p>

                    <p className="text-[10px] text-white/60">
                      POINTS
                    </p>
                  </div>
                )
              )}

            </div>

          </div>

        </section>
      )}

      {/* ================= GAME WORKSPACE ================= */}

      {screen !== "menu" && (
        <section className="mx-auto max-w-7xl px-4 py-8 md:px-8">

          {/* TOP BAR */}

          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">

            <button
              onClick={() => setScreen("menu")}
              className="flex items-center gap-2 rounded-xl border border-[#165B33]/30 bg-white px-4 py-3 text-sm font-medium"
            >
              <ArrowLeft size={17} />
              Game Menu
            </button>

            <div className="rounded-full bg-[#165B33] px-5 py-2 text-xs font-medium text-white">
              {isTimed
                ? `${level.name} Challenge`
                : "Free Decoration"}
            </div>

          </div>

          {/* GAME STATISTICS */}

          <div className="mb-6 grid grid-cols-3 gap-3">

            <div className="rounded-2xl bg-[#165B33] p-4 text-center text-white shadow-lg">
              <Clock
                size={20}
                className="mx-auto mb-2 text-[#FFE9A7]"
              />

              <p className="text-[10px] tracking-widest text-white/70">
                TIME
              </p>

              <p
                className={`mt-1 text-2xl font-bold md:text-3xl ${
                  isTimed && timeLeft <= 10
                    ? "text-red-300"
                    : "text-white"
                }`}
              >
                {isTimed ? formatTime(timeLeft) : "∞"}
              </p>
            </div>

            <div className="rounded-2xl bg-[#C41E3A] p-4 text-center text-white shadow-lg">
              <Trophy
                size={20}
                className="mx-auto mb-2 text-[#FFE9A7]"
              />

              <p className="text-[10px] tracking-widest text-white/70">
                SCORE
              </p>

              <p className="mt-1 text-2xl font-bold md:text-3xl">
                {score}
              </p>
            </div>

            <div className="rounded-2xl bg-[#D4AF37] p-4 text-center text-[#104426] shadow-lg">
              <Target size={20} className="mx-auto mb-2" />

              <p className="text-[10px] tracking-widest">
                DECORATIONS
              </p>

              <p className="mt-1 text-2xl font-bold md:text-3xl">
                {placedDecorations.length}
                {isTimed && `/${level.target}`}
              </p>
            </div>

          </div>

          {isTimed && (
            <div className="mb-6 h-3 overflow-hidden rounded-full bg-[#165B33]/15">
              <motion.div
                animate={{ width: `${progress}%` }}
                className="h-full rounded-full bg-gradient-to-r from-[#165B33] to-[#D4AF37]"
              />
            </div>
          )}

          <div className="grid items-start gap-6 lg:grid-cols-[1.2fr_1fr]">

            {/* ================= GAME BOARD ================= */}

            <div className="rounded-3xl border border-[#D4AF37]/30 bg-white p-3 shadow-xl md:p-5">

              <div
                ref={boardRef}
                onDragOver={(event) =>
                  event.preventDefault()
                }
                onDrop={handleDrop}
                onClick={handleBoardClick}
                className={`relative mx-auto aspect-[3/4] w-full max-w-[540px] select-none overflow-hidden rounded-2xl ${
                  selectedDecoration
                    ? "cursor-crosshair"
                    : "cursor-default"
                }`}
              >

                {/* BACKGROUND */}

                <img
                  src={selectedBackground.image}
                  alt=""
                  draggable={false}
                  className="pointer-events-none absolute inset-0 h-full w-full object-cover"
                />

                {/* TREE */}

                <img
                  src={`${GAME_PATH}/christmas-tree.png`}
                  alt="Christmas tree"
                  draggable={false}
                  className="pointer-events-none absolute bottom-[10%] left-[10%] h-[80%] w-[80%] object-fill"
                />

                {/* CHRISTMAS LIGHTS */}

                {lightsOn &&
                  treeLights.map((light, index) => (
                    <motion.div
                      key={index}
                      animate={{
                        opacity: [0.4, 1, 0.4],
                        scale: [0.8, 1.2, 0.8],
                      }}
                      transition={{
                        duration: 1.2,
                        delay: index * 0.07,
                        repeat: Infinity,
                      }}
                      className="pointer-events-none absolute aspect-square w-[1.8%] rounded-full"
                      style={{
                        left: `${light.x}%`,
                        top: `${light.y}%`,
                        backgroundColor: light.color,
                        boxShadow: `0 0 12px 3px ${light.color}`,
                      }}
                    />
                  ))}

                {/* PLACED DECORATIONS */}

                {placedDecorations.map((item) => (
                  <motion.img
                    key={item.instanceId}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    src={`${GAME_PATH}/decorations/${item.image}`}
                    alt={item.name}
                    draggable={false}
                    className="pointer-events-none absolute aspect-square object-contain drop-shadow-md"
                    style={{
                      left: `${item.x}%`,
                      top: `${item.y}%`,
                      width: `${item.size}%`,
                      x: "-50%",
                      y: "-50%",
                    }}
                  />
                ))}

                {/* BRANDING */}

                <div className="pointer-events-none absolute bottom-3 left-0 w-full text-center text-[10px] font-semibold tracking-widest text-white drop-shadow-lg">
                  MADE WITH WISHMAS
                </div>

              </div>

              {/* GAME FEEDBACK */}

              <div
                role="status"
                className="mt-4 min-h-12 rounded-xl bg-[#FFF5E1] p-3 text-center text-xs font-medium"
              >
                {feedback ||
                  "Choose a decoration and place it on your tree!"}
              </div>

            </div>

            {/* ================= GAME CONTROLS ================= */}

            <div className="space-y-5">

              {/* DECORATION INVENTORY */}

              <div className="rounded-3xl border border-[#D4AF37]/30 bg-white p-5 shadow-lg">

                <div className="mb-2 flex items-center gap-3">
                  <Gift className="text-[#C41E3A]" />

                  <h2 className="font-heading text-2xl font-bold">
                    Decorations
                  </h2>
                </div>

                <p className="mb-5 text-xs leading-relaxed text-gray-500">
                  Drag a decoration onto the tree or select
                  one and tap your desired position.
                </p>

                <div className="grid grid-cols-4 gap-2 sm:gap-3">

                  {decorations.map((item) => (
                    <motion.button
                      key={item.id}
                      type="button"
                      draggable={screen === "playing"}
                      disabled={screen !== "playing"}
                      aria-pressed={
                        selectedDecoration === item.id
                      }
                      onDragStart={(event) => {
                        event.dataTransfer.setData(
                          "decoration",
                          item.id
                        );

                        setSelectedDecoration(item.id);
                      }}
                      onClick={() => {
                        setSelectedDecoration(item.id);
                        setFeedback(
                          `Place your ${item.name.toLowerCase()} on the tree!`
                        );
                      }}
                      whileHover={{ y: -3 }}
                      whileTap={{ scale: 0.95 }}
                      className={`relative rounded-xl border-2 p-2 text-center transition-all ${
                        selectedDecoration === item.id
                          ? "border-[#D4AF37] bg-[#FFF5E1]"
                          : "border-gray-100 bg-gray-50"
                      }`}
                    >

                      <img
                        src={`${GAME_PATH}/decorations/${item.image}`}
                        alt={item.name}
                        draggable={false}
                        className="pointer-events-none mx-auto aspect-square w-full max-w-16 object-contain"
                      />

                      <p className="mt-2 text-[10px] font-medium leading-tight">
                        {item.name}
                      </p>

                      {isTimed && (
                        <p className="mt-1 text-[10px] font-bold text-[#C41E3A]">
                          +{item.points}
                        </p>
                      )}

                      {selectedDecoration === item.id && (
                        <div className="absolute right-1 top-1 rounded-full bg-[#D4AF37] p-0.5 text-white">
                          <Check size={11} />
                        </div>
                      )}

                    </motion.button>
                  ))}

                </div>

              </div>

              {/* BACKGROUND SELECTION */}

              <div className="rounded-3xl border border-[#D4AF37]/30 bg-white p-5 shadow-lg">

                <div className="mb-5 flex items-center gap-3">
                  <ImageIcon className="text-[#C41E3A]" />

                  <h2 className="font-heading text-xl font-bold">
                    Choose Background
                  </h2>
                </div>

                <div className="grid grid-cols-3 gap-3">

                  {backgrounds.map((item) => (
                    <button
                      key={item.id}
                      onClick={() =>
                        setBackground(item.id)
                      }
                      disabled={screen !== "playing"}
                      aria-pressed={background === item.id}
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className={`aspect-[4/3] w-full rounded-xl border-2 object-cover ${
                          background === item.id
                            ? "border-[#D4AF37]"
                            : "border-transparent"
                        }`}
                      />

                      <p className="mt-2 text-[10px] font-medium">
                        {item.name}
                      </p>
                    </button>
                  ))}

                </div>

              </div>

              {/* GAME ACTIONS */}

              <div className="space-y-3 rounded-3xl border border-[#D4AF37]/30 bg-white p-5 shadow-lg">

                <button
                  onClick={() =>
                    setLightsOn((previous) => !previous)
                  }
                  disabled={screen !== "playing"}
                  className={`flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-medium ${
                    lightsOn
                      ? "bg-[#D4AF37] text-[#104426]"
                      : "bg-[#165B33] text-white"
                  }`}
                >
                  <Lightbulb size={19} />

                  {lightsOn
                    ? "Turn Lights Off"
                    : "Turn Lights On"}
                </button>

                <div className="grid grid-cols-2 gap-3">

                  <button
                    onClick={undoDecoration}
                    disabled={
                      !placedDecorations.length ||
                      screen !== "playing"
                    }
                    className="flex items-center justify-center gap-2 rounded-xl border border-[#165B33]/30 px-3 py-3 text-sm disabled:opacity-40"
                  >
                    <Undo2 size={17} />
                    Undo
                  </button>

                  <button
                    onClick={resetTree}
                    disabled={screen !== "playing"}
                    className="flex items-center justify-center gap-2 rounded-xl border border-[#C41E3A]/30 px-3 py-3 text-sm text-[#C41E3A] disabled:opacity-40"
                  >
                    <RotateCcw size={17} />
                    Reset
                  </button>

                </div>

                <button
                  onClick={downloadTree}
                  disabled={
                    downloading ||
                    (isTimed && screen === "playing")
                  }
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#C41E3A] px-4 py-4 text-sm font-semibold text-white disabled:opacity-50"
                >
                  <Download size={19} />

                  {downloading
                    ? "Preparing Image..."
                    : "Download My Tree"}
                </button>

              </div>

            </div>

          </div>

        </section>
      )}

      {/* ================= GAME RESULT MODAL ================= */}

      <AnimatePresence>

        {(screen === "victory" ||
          screen === "gameover") && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/75 p-4 backdrop-blur-sm"
          >

            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Game result"
              initial={{ scale: 0.8, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              className="w-full max-w-md rounded-3xl border-2 border-[#D4AF37] bg-[#104426] p-7 text-center text-white shadow-2xl md:p-9"
            >

              <motion.div
                animate={{
                  rotate: [-8, 8, -8],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                }}
                className="text-7xl"
              >
                {screen === "victory" ? "🏆" : "⏰"}
              </motion.div>

              <h2 className="mt-5 font-heading text-3xl font-bold text-[#FFE9A7]">

                {screen === "victory"
                  ? "Christmas Champion!"
                  : "Time's Up!"}

              </h2>

              <p className="mt-3 text-sm leading-relaxed text-white/80">

                {screen === "victory"
                  ? "Amazing! You completed the Christmas decorating challenge!"
                  : "Great effort! Try again and beat the Christmas challenge."}

              </p>

              <div className="mt-6 text-3xl">

                {screen === "victory"
                  ? "⭐⭐⭐"
                  : "⭐"}

              </div>

              <div className="mt-6 rounded-2xl border border-[#D4AF37]/40 bg-white/10 p-5">

                <p className="text-xs tracking-widest text-[#FFE9A7]">
                  FINAL SCORE
                </p>

                <p className="mt-2 text-5xl font-bold text-[#FFE9A7]">
                  {score}
                </p>

                <p className="mt-3 text-xs text-white/70">
                  {placedDecorations.length} / {level.target}
                  {" decorations"}
                </p>

                {newBest && (
                  <p className="mt-4 font-semibold text-[#FFE9A7]">
                    🏅 New Personal Best!
                  </p>
                )}

              </div>

              <div className="mt-6 space-y-3">

                <button
                  onClick={() => startGame(mode)}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#C41E3A] px-4 py-4 text-sm font-semibold"
                >
                  <Play size={18} />
                  Play Again
                </button>

                <button
                  onClick={downloadTree}
                  disabled={downloading}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#D4AF37] px-4 py-3 text-sm font-semibold text-[#104426] disabled:opacity-50"
                >
                  <Download size={18} />
                  {downloading
                    ? "Preparing..."
                    : "Download My Tree"}
                </button>

                <button
                  onClick={() => {
                    setMode("free");
                    setScreen("playing");
                  }}
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#D4AF37]/50 px-4 py-3 text-sm text-[#FFE9A7]"
                >
                  <Sparkles size={17} />
                  Continue Decorating
                </button>

                <button
                  onClick={() => setScreen("menu")}
                  className="pt-2 text-sm text-white/70 hover:text-white"
                >
                  Back to Game Menu
                </button>

              </div>

            </motion.div>

          </motion.div>
        )}

      </AnimatePresence>

    </div>
  );
}
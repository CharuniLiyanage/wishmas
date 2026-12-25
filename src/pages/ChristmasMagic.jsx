import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";

import {
  Gift,
  Sparkles,
  Link2,
  Copy,
  Check,
  Play,
  Share2,
  MessageCircle,
  RotateCcw,
  Heart,
  X,
} from "lucide-react";

import ChristmasWorld from "../components/christmas-magic/scenes/ChristmasWorld";
import assetPath from "../utils/assetPath";

const DEFAULT_WISH =
  "May your Christmas be filled with love, happiness, beautiful memories and magical moments. Wishing you and your family a Merry Christmas!";

const wishTemplates = [
  {
    name: "Classic",
    emoji: "🎄",
    message: DEFAULT_WISH,
  },
  {
    name: "Love",
    emoji: "❤️",
    message:
      "May your heart be filled with love, your home with laughter and your life with endless happiness. Merry Christmas!",
  },
  {
    name: "Friendship",
    emoji: "🤗",
    message:
      "Wishing you a Christmas filled with beautiful friendships, unforgettable memories and countless reasons to smile!",
  },
  {
    name: "Family",
    emoji: "🏡",
    message:
      "May this Christmas bring warmth, peace and happiness to your home. Wishing you and your loved ones a wonderful holiday season!",
  },
  {
    name: "Blessings",
    emoji: "✨",
    message:
      "May the magic of Christmas bring you new hope, endless blessings, good health and success in everything you do.",
  },
  {
    name: "Cute",
    emoji: "🎅",
    message:
      "Sending you a little Christmas magic, a big warm hug and a whole sleigh full of happiness. Merry Christmas!",
  },
];

// ================= PERSONALIZED SIGN-OFFS =================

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

export default function ChristmasMagic() {
  const [sender, setSender] = useState("");
  const [message, setMessage] = useState(DEFAULT_WISH);
  const [selectedTemplate, setSelectedTemplate] =
    useState("Classic");

  const [music, setMusic] = useState(true);
  const [shareLink, setShareLink] = useState("");
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState("");

  const dialogRef = useRef(null);

  const selectedStyle =
    selectedTemplate.toLowerCase() || "classic";

  const senderLabel =
    senderLabels[selectedStyle] || senderLabels.classic;

  const senderEmoji =
    senderEmojis[selectedStyle] || senderEmojis.classic;

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!shareLink || !dialog) return;

    dialog.showModal();

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
    };
  }, [shareLink]);

  const invalidateLink = () => {
    setShareLink("");
    setCopied(false);
    setStatus("");
  };

  // ================= TEMPLATE SELECTION =================

  const selectTemplate = (template) => {
    setSelectedTemplate(template.name);
    setMessage(template.message);
    invalidateLink();
  };

  // ================= BUILD SHARE LINK =================

  const buildLink = () => {
    const params = new URLSearchParams({
      from: sender.trim(),
      message: message.trim() || DEFAULT_WISH,
      style: selectedStyle,
      music: music ? "on" : "off",
    });

    return `${window.location.origin}${import.meta.env.BASE_URL}#/surprise?${params.toString()}`;
  };

  const generateLink = () => {
    setShareLink(buildLink());
    setCopied(false);
    setStatus("Your Christmas surprise link is ready!");
  };

  // ================= PREVIEW =================

  const previewSurprise = () => {
    window.open(
      buildLink(),
      "_blank",
      "noopener,noreferrer"
    );
  };

  // ================= COPY LINK =================

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareLink);

      setCopied(true);
      setStatus("Link copied successfully!");
    } catch {
      setStatus("Please select and copy the link manually.");
    }
  };

  // ================= WHATSAPP SHARE =================

  const shareWhatsApp = () => {
    const text =
      `🎄 I have a magical Christmas surprise for you!\n\n` +
      `🎁 Open your surprise here:\n${shareLink}\n\n` +
      `Merry Christmas! ❤️`;

    window.open(
      `https://wa.me/?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  // ================= NATIVE SHARE =================

  const shareSurprise = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: "A Christmas Surprise for You!",
          text: "Someone sent you a little Christmas magic! 🎁",
          url: shareLink,
        });
      } catch (error) {
        if (error.name !== "AbortError") {
          setStatus("Unable to share. Please copy the link.");
        }
      }
    } else {
      await copyLink();
    }
  };

  // ================= RESET =================

  const resetForm = () => {
    setSender("");
    setMessage(DEFAULT_WISH);
    setSelectedTemplate("Classic");
    setMusic(true);

    invalidateLink();
  };

  return (
    <div className="min-h-screen bg-[#FFF5E1] font-body text-[#165B33]">

      {/* HERO SECTION */}

      <section className="relative overflow-hidden bg-[#104426] px-5 py-16 text-center text-white md:py-24">

        <img
          src={assetPath("images/christmas-hero.png")}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-[#031B14]/15" />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative mx-auto max-w-3xl"
        >

          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="mx-auto mb-5 flex h-24 w-24 items-center justify-center rounded-3xl border border-[#D4AF37] bg-white/10 backdrop-blur-md"
          >
            <Gift size={48} className="text-[#FFE9A7]" />
          </motion.div>

          <p className="mb-4 text-xs font-semibold tracking-[0.3em] text-[#FFE9A7]">
            THE MAGIC OF GIVING
          </p>

          <h1 className="font-heading text-4xl font-bold md:text-6xl">
            Christmas Magic
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-white/85 md:text-base">
            Create a magical 3D Christmas surprise,
            add your heartfelt wishes and share a little
            happiness with everyone you love.
          </p>

          <div className="mt-6 flex items-center justify-center gap-2 text-sm text-[#FFE9A7]">
            <Sparkles size={17} />
            One link. Unlimited smiles.
            <Sparkles size={17} />
          </div>

        </motion.div>

      </section>

      {/* CREATOR SECTION */}

      <section className="mx-auto max-w-7xl px-4 py-12 md:py-16">

        <div className="grid items-start gap-7 lg:grid-cols-2">

          {/* CUSTOMIZATION PANEL */}

          <div className="rounded-3xl border border-[#D4AF37]/30 bg-white p-5 shadow-xl md:p-8">

            <h2 className="font-heading text-3xl font-bold">
              Create Your Surprise
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              Make this Christmas a little more magical.
            </p>

            {/* SENDER NAME */}

            <div className="mt-7">

              <label
                htmlFor="sender"
                className="mb-2 block text-sm font-semibold"
              >
                Your Name
                <span className="ml-2 font-normal text-gray-400">
                  (Optional)
                </span>
              </label>

              <input
                id="sender"
                type="text"
                maxLength={40}
                value={sender}
                onChange={(event) => {
                  setSender(event.target.value);
                  invalidateLink();
                }}
                placeholder="Enter your name"
                className="w-full rounded-xl border border-gray-200 bg-[#FFF5E1]/50 px-4 py-3 text-sm outline-none focus:border-[#D4AF37]"
              />

            </div>

            {/* WISH TEMPLATES */}

            <div className="mt-6">

              <p className="mb-3 text-sm font-semibold">
                Choose a Christmas Wish
              </p>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">

                {wishTemplates.map((template) => (
                  <button
                    key={template.name}
                    type="button"
                    onClick={() => selectTemplate(template)}
                    aria-pressed={selectedTemplate === template.name}
                    className={`rounded-xl border-2 p-3 text-center transition-all ${
                      selectedTemplate === template.name
                        ? "border-[#D4AF37] bg-[#165B33] text-white"
                        : "border-gray-100 bg-[#FFF5E1] hover:border-[#D4AF37]"
                    }`}
                  >
                    <span className="block text-2xl">
                      {template.emoji}
                    </span>

                    <span className="mt-1 block text-xs font-medium">
                      {template.name}
                    </span>
                  </button>
                ))}

              </div>

              <p className="mt-3 text-xs text-gray-500">
                Selected style:{" "}
                <span className="font-semibold text-[#165B33]">
                  {selectedTemplate}
                </span>
              </p>

            </div>

            {/* CUSTOM MESSAGE */}

            <div className="mt-6">

              <label
                htmlFor="message"
                className="mb-2 block text-sm font-semibold"
              >
                Your Christmas Message
              </label>

              <textarea
                id="message"
                rows={6}
                maxLength={300}
                value={message}
                onChange={(event) => {
                  setMessage(event.target.value);
                  invalidateLink();
                }}
                placeholder="Write your heartfelt Christmas wish..."
                className="w-full resize-none rounded-xl border border-gray-200 bg-[#FFF5E1]/50 p-4 text-sm leading-relaxed outline-none focus:border-[#D4AF37]"
              />

              <p className="mt-1 text-right text-xs text-gray-400">
                {message.length}/300
              </p>

            </div>

            {/* MUSIC OPTION */}

            <div className="mt-5 flex items-center justify-between gap-4 rounded-xl bg-[#FFF5E1] p-4">

              <div>
                <p className="text-sm font-semibold">
                  Christmas Music
                </p>

                <p className="mt-1 text-xs text-gray-500">
                  Include music in your surprise.
                </p>
              </div>

              <button
                type="button"
                role="switch"
                aria-label="Christmas music"
                aria-checked={music}
                onClick={() => {
                  setMusic(!music);
                  invalidateLink();
                }}
                className={`relative h-7 w-12 shrink-0 rounded-full transition-colors ${
                  music ? "bg-[#165B33]" : "bg-gray-300"
                }`}
              >
                <span
                  className={`absolute top-1 h-5 w-5 rounded-full bg-white transition-all ${
                    music ? "left-6" : "left-1"
                  }`}
                />
              </button>

            </div>

            {/* ACTION BUTTONS */}

            <div className="mt-7 space-y-3">

              <motion.button
                type="button"
                whileTap={{ scale: 0.98 }}
                onClick={generateLink}
                disabled={!message.trim()}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#C41E3A] px-5 py-4 text-sm font-semibold text-white hover:bg-[#A5152E] disabled:opacity-50"
              >
                <Link2 size={20} />
                Generate Magic Link
              </motion.button>

              <button
                type="button"
                onClick={previewSurprise}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#165B33] px-5 py-3 text-sm font-semibold text-white"
              >
                <Play size={18} />
                Preview Full Surprise
              </button>

              <button
                type="button"
                onClick={resetForm}
                className="flex w-full items-center justify-center gap-2 py-2 text-xs text-gray-500"
              >
                <RotateCcw size={15} />
                Reset
              </button>

            </div>

          </div>

          {/* PREVIEW PANEL */}

          <div className="space-y-6">

            <div className="overflow-hidden rounded-3xl border border-[#D4AF37]/40 bg-[#07172F] shadow-xl">

              <div className="border-b border-white/10 p-5 text-center">

                <p className="text-xs tracking-widest text-[#FFE9A7]">
                  LIVE 3D PREVIEW
                </p>

                <h2 className="mt-2 font-heading text-2xl font-bold text-white">
                  Your Christmas World
                </h2>

              </div>

              <div className="h-[350px] md:h-[430px]">

                <ChristmasWorld />

              </div>

              <div className="border-t border-white/10 p-6 text-center">

                <h3 className="font-heading text-3xl font-bold text-[#FFE9A7]">
                  Merry Christmas!
                </h3>

                <p className="mt-4 break-words text-sm leading-relaxed text-white/90">
                  {message.trim() || DEFAULT_WISH}
                </p>

                {sender.trim() && (
                  <p className="mt-5 break-words text-sm font-medium text-[#FFE9A7]">
                    {senderLabel} {sender.trim()} {senderEmoji}
                  </p>
                )}

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* SHARE LINK POPUP */}

      <dialog
        ref={dialogRef}
        aria-labelledby="magic-popup-title"
        onCancel={(event) => {
          event.preventDefault();
          invalidateLink();
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            invalidateLink();
          }
        }}
        className="fixed inset-0 m-auto max-h-[90dvh] w-[calc(100%_-_2rem)] max-w-md overflow-y-auto rounded-3xl border border-[#D4AF37] bg-[#07172F] p-0 text-white shadow-2xl backdrop:bg-black/65 backdrop:backdrop-blur-sm"
      >

        {shareLink && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="relative p-5 text-center sm:p-7"
          >

            <button
              type="button"
              onClick={invalidateLink}
              aria-label="Close popup"
              className="absolute right-3 top-3 rounded-full p-2 text-[#FFE9A7] hover:bg-white/10"
            >
              <X size={22} />
            </button>

            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full border border-[#D4AF37] bg-white/10">
              <Gift size={32} className="text-[#FFE9A7]" />
            </div>

            <h2
              id="magic-popup-title"
              className="font-heading text-2xl font-bold text-[#FFE9A7] sm:text-3xl"
            >
              Your Christmas Magic Is Ready!
            </h2>

            <p className="mt-3 text-sm text-white/75">
              Share a little Christmas magic with someone special.
            </p>

            <input
              aria-label="Generated surprise link"
              readOnly
              value={shareLink}
              onFocus={(event) => event.target.select()}
              className="mt-5 w-full min-w-0 rounded-xl border border-[#D4AF37]/50 bg-white/10 p-3 text-xs text-[#FFE9A7]"
            />

            <div className="mt-4 grid gap-3">

              <button
                type="button"
                onClick={copyLink}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#C41E3A] px-4 py-3 text-sm font-semibold"
              >
                {copied ? <Check size={20} /> : <Copy size={20} />}
                {copied ? "Link Copied!" : "Copy Magic Link"}
              </button>

              <button
                type="button"
                onClick={shareWhatsApp}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#165B33] px-4 py-3 text-sm font-semibold"
              >
                <MessageCircle size={18} />
                Share via WhatsApp
              </button>

              <button
                type="button"
                onClick={shareSurprise}
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#D4AF37]/50 px-4 py-3 text-sm text-[#FFE9A7]"
              >
                <Share2 size={18} />
                Share Surprise
              </button>

              <button
                type="button"
                onClick={previewSurprise}
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#D4AF37]/50 px-4 py-3 text-sm text-[#FFE9A7]"
              >
                <Play size={18} />
                Preview My Surprise
              </button>

            </div>

            <p
              role="status"
              className="mt-4 break-words text-xs text-[#FFE9A7]"
            >
              {status}
            </p>

            <p className="mt-3 text-xs text-white/60">
              A little magic. A lot of love. ❤️
            </p>

          </motion.div>
        )}

      </dialog>

      {/* HOW IT WORKS */}

      <section className="bg-white px-5 py-14">

        <div className="mx-auto max-w-6xl text-center">

          <h2 className="font-heading text-3xl font-bold">
            Spread the Christmas Magic
          </h2>

          <p className="mt-3 text-sm text-gray-500">
            Three simple steps to make someone's day.
          </p>

          <div className="mt-9 grid gap-5 md:grid-cols-3">

            {[
              {
                emoji: "✍️",
                title: "Write Your Wish",
                description:
                  "Choose a Christmas wish or write your own heartfelt message.",
              },
              {
                emoji: "🔗",
                title: "Share Your Link",
                description:
                  "Send your magical link to friends, family or your social media.",
              },
              {
                emoji: "🎁",
                title: "Surprise Everyone",
                description:
                  "Let them discover an animated 3D Christmas world and your special wish.",
              },
            ].map((step, index) => (
              <div
                key={step.title}
                className="rounded-2xl border border-[#D4AF37]/30 bg-[#FFF5E1] p-7"
              >

                <p className="text-4xl">{step.emoji}</p>

                <p className="mt-4 text-xs font-semibold text-[#C41E3A]">
                  STEP 0{index + 1}
                </p>

                <h3 className="mt-2 font-heading text-xl font-bold">
                  {step.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-gray-600">
                  {step.description}
                </p>

              </div>
            ))}

          </div>

        </div>

      </section>

      {/* BOTTOM MESSAGE */}

      <section className="bg-[#C41E3A] px-5 py-12 text-center text-white">

        <Heart
          size={35}
          className="mx-auto mb-4 text-[#FFE9A7]"
        />

        <h2 className="font-heading text-3xl font-bold">
          One Link. A Thousand Smiles.
        </h2>

        <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-white/85">
          The best Christmas gifts are not always wrapped
          in paper. Sometimes, a little love and a heartfelt
          wish are all we need.
        </p>

      </section>

    </div>
  );
}
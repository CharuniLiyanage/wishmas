
import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { toPng } from "html-to-image";
import assetPath from "../utils/assetPath";

import {
  Download,
  Share2,
  Copy,
  RotateCcw,
  Check,
  Sparkles,
  Mail,
  MessageCircle,
  Palette,
  Eye,
  Heart,
  Image,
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

const inputClass =
  "w-full rounded-xl border border-gray-200 bg-[#FFFCF7] px-4 py-3 text-sm text-gray-800 outline-none transition-all focus:border-[#165B33] focus:ring-2 focus:ring-[#165B33]/10";

// ================= MAIN COMPONENT =================

export default function CardMaker() {
  const cardRef = useRef(null);
  const formRef = useRef(null);

  const [recipient, setRecipient] = useState("");
  const [sender, setSender] = useState("");
  const [message, setMessage] = useState(defaultMessage);

  const [selectedTemplate, setSelectedTemplate] =
    useState("luxury");

  const [downloading, setDownloading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [shareLink, setShareLink] = useState("");
  const [status, setStatus] = useState("");

  const template =
    templates.find((item) => item.id === selectedTemplate) ||
    templates[0];

  const updateField = (setter, value) => {
    setter(value);
    setShareLink("");
    setCopied(false);
    setStatus("");
  };

  // ================= SELECT TEMPLATE =================

  const selectTemplate = (templateId) => {
    updateField(setSelectedTemplate, templateId);

    // Automatically navigate to personalization fields
    requestAnimationFrame(() => {
      formRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    });
  };

  // ================= SHARE LINK =================

  const generateShareLink = () => {
    const params = new URLSearchParams({
      to: recipient.trim() || "Someone Special",
      from: sender.trim() || "Someone Who Cares",
      message: message.trim() || defaultMessage,
      template: selectedTemplate,
    });

    const url =
      `${window.location.origin}${import.meta.env.BASE_URL}#/greeting?${params.toString()}`;

    setShareLink(url);

    return url;
  };

  // ================= DOWNLOAD CARD =================

  const downloadCard = async () => {
    if (!cardRef.current || downloading) return;

    setDownloading(true);
    setStatus("");

    try {
      await document.fonts.ready;

      const dataUrl = await toPng(cardRef.current, {
        pixelRatio: 3,
        cacheBust: true,
      });

      const link = document.createElement("a");

      link.download =
        `wishmas-${selectedTemplate}-card.png`;

      link.href = dataUrl;
      link.click();

      setStatus("Your Christmas card has been downloaded!");
    } catch (error) {
      console.error("Card download failed:", error);

      setStatus(
        "Unable to download the card. Please try again."
      );
    } finally {
      setDownloading(false);
    }
  };

  // ================= COPY LINK =================

  const copyLink = async () => {
    const url = generateShareLink();

    try {
      await navigator.clipboard.writeText(url);

      setCopied(true);
      setStatus("Greeting link copied successfully!");

      setTimeout(() => setCopied(false), 2000);
    } catch {
      setStatus("Please copy the greeting link manually.");
    }
  };

  // ================= WHATSAPP SHARE =================

  const shareWhatsApp = () => {
    const url = generateShareLink();

    const text =
      `🎄 A special Christmas greeting just for you!\n\n${url}`;

    window.open(
      `https://wa.me/?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  // ================= NATIVE SHARE =================

  const shareCard = async () => {
    const url = generateShareLink();

    if (navigator.share) {
      try {
        await navigator.share({
          title: "A Christmas Wish from Wishmas",
          text: "A little Christmas magic just for you! 🎄",
          url,
        });
      } catch (error) {
        if (error.name !== "AbortError") {
          setStatus("Please use the Copy Link option.");
        }
      }
    } else {
      setStatus("Your greeting link is ready to share.");
    }
  };

  // ================= RESET =================

  const resetCard = () => {
    setRecipient("");
    setSender("");
    setMessage(defaultMessage);
    setSelectedTemplate("luxury");
    setShareLink("");
    setCopied(false);
    setStatus("");
  };

  return (
    <div className="min-h-screen bg-[#FFF5E1] font-body">

      {/* ================= PAGE HERO ================= */}

      <section className="relative overflow-hidden bg-gradient-to-br from-[#A9102B] via-[#C41E3A] to-[#780D20] px-5 py-16 text-center text-white md:py-20">

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-5 top-5 text-[160px] text-white/10"
        >
          ❄
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-5 bottom-0 text-[180px] text-white/10"
        >
          ❄
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative mx-auto max-w-3xl"
        >
          <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-3xl border border-[#FFE9A7]/40 bg-white/10 backdrop-blur-md">
            <Mail size={38} className="text-[#FFE9A7]" />
          </div>

          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#FFE9A7]/40 bg-white/10 px-5 py-2 text-[10px] font-semibold tracking-[0.2em] text-[#FFE9A7]">
            <Sparkles size={14} />
            A LITTLE CHRISTMAS MAGIC
          </div>

          <h1 className="font-heading text-4xl font-bold md:text-6xl">
            Christmas Card Maker
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-white/85 md:text-base">
            Design beautiful, personalized Christmas cards
            and make someone&apos;s holiday extra special.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3 text-xs text-[#FFE9A7]">
            <span className="rounded-full bg-white/10 px-4 py-2">
              8 Premium Designs
            </span>

            <span className="rounded-full bg-white/10 px-4 py-2">
              Free Downloads
            </span>

            <span className="rounded-full bg-white/10 px-4 py-2">
              Instant Sharing
            </span>
          </div>
        </motion.div>
      </section>

      {/* ================= MAIN WORKSPACE ================= */}

      <section className="mx-auto grid max-w-7xl items-start gap-8 px-4 py-10 lg:grid-cols-[1fr_1fr] lg:px-8 lg:py-14">

        {/* ================= LEFT PANEL ================= */}

        <div className="space-y-6">

          {/* TEMPLATE SELECTION */}

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-3xl border border-[#D4AF37]/25 bg-white p-5 shadow-lg md:p-7"
          >
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#165B33] text-white">
                <Palette size={23} />
              </div>

              <div>
                <p className="text-[10px] font-semibold uppercase tracking-widest text-[#C41E3A]">
                  Step 01
                </p>

                <h2 className="font-heading text-2xl font-bold text-[#165B33]">
                  Choose Your Design
                </h2>
              </div>
            </div>

            <p className="mb-5 text-xs leading-relaxed text-gray-500">
              Pick a beautiful Christmas card template
              that matches your festive style.
            </p>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-4">
              {templates.map((item) => (
                <motion.button
                  key={item.id}
                  type="button"
                  whileHover={{ y: -4 }}
                  whileTap={{ scale: 0.97 }}
                  aria-pressed={selectedTemplate === item.id}
                  onClick={() => selectTemplate(item.id)}
                  className="group text-left"
                >
                  <div
                    className={`relative aspect-[3/4] overflow-hidden rounded-xl border-2 transition-all ${
                      selectedTemplate === item.id
                        ? "border-[#D4AF37] ring-2 ring-[#D4AF37]/30"
                        : "border-transparent hover:border-[#165B33]/40"
                    }`}
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/35 to-transparent" />

                    {selectedTemplate === item.id && (
                      <div className="absolute right-2 top-2 flex h-6 w-6 items-center justify-center rounded-full bg-[#D4AF37] text-white shadow-md">
                        <Check size={15} />
                      </div>
                    )}
                  </div>

                  <p
                    className={`mt-2 text-center text-[11px] font-medium leading-relaxed ${
                      selectedTemplate === item.id
                        ? "text-[#165B33]"
                        : "text-gray-500"
                    }`}
                  >
                    {item.name}
                  </p>
                </motion.button>
              ))}
            </div>
          </motion.div>

          {/* PERSONALIZATION FORM */}

          <motion.div
            ref={formRef}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="scroll-mt-24 rounded-3xl border border-[#D4AF37]/25 bg-white p-5 shadow-lg md:p-7"
          >
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#C41E3A] text-white">
                <Heart size={23} />
              </div>

              <div>
                <p className="text-[10px] font-semibold uppercase tracking-widest text-[#C41E3A]">
                  Step 02
                </p>

                <h2 className="font-heading text-2xl font-bold text-[#165B33]">
                  Make It Personal
                </h2>
              </div>
            </div>

            <div className="space-y-5">
              <div className="grid gap-4 sm:grid-cols-2">

                {/* RECIPIENT */}

                <div>
                  <label
                    htmlFor="recipient"
                    className="mb-2 block text-sm font-medium text-[#165B33]"
                  >
                    Recipient&apos;s Name
                  </label>

                  <input
                    id="recipient"
                    type="text"
                    value={recipient}
                    maxLength={40}
                    placeholder="Someone Special"
                    onChange={(event) =>
                      updateField(
                        setRecipient,
                        event.target.value
                      )
                    }
                    className={inputClass}
                  />
                </div>

                {/* SENDER */}

                <div>
                  <label
                    htmlFor="sender"
                    className="mb-2 block text-sm font-medium text-[#165B33]"
                  >
                    Your Name
                  </label>

                  <input
                    id="sender"
                    type="text"
                    value={sender}
                    maxLength={40}
                    placeholder="Your Name"
                    onChange={(event) =>
                      updateField(
                        setSender,
                        event.target.value
                      )
                    }
                    className={inputClass}
                  />
                </div>
              </div>

              {/* MESSAGE */}

              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block text-sm font-medium text-[#165B33]"
                >
                  Christmas Message
                </label>

                <textarea
                  id="message"
                  rows={5}
                  maxLength={300}
                  value={message}
                  placeholder="Write a beautiful Christmas wish..."
                  onChange={(event) =>
                    updateField(
                      setMessage,
                      event.target.value
                    )
                  }
                  className={`${inputClass} resize-none leading-relaxed`}
                />

                <p className="mt-2 text-right text-xs text-gray-400">
                  {message.length}/300 characters
                </p>
              </div>

              {/* RESET */}

              <button
                type="button"
                onClick={resetCard}
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#165B33]/30 px-4 py-3 text-sm font-medium text-[#165B33] transition-colors hover:bg-[#165B33]/5"
              >
                <RotateCcw size={16} />
                Reset Card
              </button>
            </div>
          </motion.div>
        </div>

        {/* ================= RIGHT PANEL ================= */}

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="rounded-3xl border border-[#D4AF37]/25 bg-white p-5 shadow-lg md:p-7 lg:sticky lg:top-28"
        >
          {/* PREVIEW HEADER */}

          <div className="mb-6 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#165B33] text-white">
                <Eye size={23} />
              </div>

              <div>
                <p className="text-[10px] font-semibold uppercase tracking-widest text-[#C41E3A]">
                  Step 03
                </p>

                <h2 className="font-heading text-2xl font-bold text-[#165B33]">
                  Live Preview
                </h2>
              </div>
            </div>

            <div className="flex items-center gap-1.5 rounded-full bg-green-50 px-3 py-2 text-[10px] font-medium text-[#165B33]">
              <span className="h-2 w-2 animate-pulse rounded-full bg-green-500" />
              LIVE
            </div>
          </div>

          {/* CARD PREVIEW AREA */}

          <div className="rounded-2xl bg-[#F3EFE7] p-3 sm:p-6">
            <div
              ref={cardRef}
              className="relative mx-auto aspect-[3/4] w-full max-w-[420px] overflow-hidden rounded-xl shadow-2xl"
              style={{
                backgroundColor: "#165B33",
                color: template.text,
                containerType: "inline-size",
              }}
            >
              <img
                src={template.image}
                alt=""
                className="absolute inset-0 h-full w-full object-cover"
              />

              <div
                className="absolute inset-0"
                style={{
                  backgroundColor: template.overlay,
                }}
              />

              <div
                className="pointer-events-none absolute inset-[4%] rounded-lg border"
                style={{
                  borderColor: template.accent,
                  opacity: 0.55,
                }}
              />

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
                  Dear {recipient.trim() || "Someone Special"},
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
                  {message.trim() || defaultMessage}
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
                  {sender.trim() || "Your Name"}
                </p>
              </div>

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

          {/* SELECTED TEMPLATE INFORMATION */}

          <div className="mt-4 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs text-gray-500">
              <Image size={15} />
              {template.name}
            </div>

            <span className="rounded-full bg-[#FFF5E1] px-3 py-1.5 text-[10px] font-medium text-[#946B29]">
              Premium Design
            </span>
          </div>

          {/* ================= ACTION BUTTONS ================= */}

          <div className="mt-6 space-y-3">
            <motion.button
              type="button"
              onClick={downloadCard}
              disabled={downloading}
              whileTap={{ scale: 0.98 }}
              className="flex w-full items-center justify-center gap-3 rounded-xl bg-[#165B33] px-5 py-4 text-sm font-semibold text-white shadow-lg transition-colors hover:bg-[#104426] disabled:opacity-60"
            >
              <Download size={20} />

              {downloading
                ? "Preparing Your Card..."
                : "Download Card as PNG"}
            </motion.button>

            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={shareCard}
                className="flex items-center justify-center gap-2 rounded-xl bg-[#C41E3A] px-3 py-3 text-sm font-medium text-white transition-colors hover:bg-[#A5152E]"
              >
                <Share2 size={17} />
                Share Card
              </button>

              <button
                type="button"
                onClick={copyLink}
                className="flex items-center justify-center gap-2 rounded-xl border border-[#165B33] px-3 py-3 text-sm font-medium text-[#165B33] transition-colors hover:bg-[#165B33]/5"
              >
                {copied ? (
                  <Check size={17} />
                ) : (
                  <Copy size={17} />
                )}

                {copied ? "Copied!" : "Copy Link"}
              </button>
            </div>

            <button
              type="button"
              onClick={shareWhatsApp}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#128C7E] px-4 py-3 text-sm font-medium text-white transition-colors hover:bg-[#08776B]"
            >
              <MessageCircle size={19} />
              Share on WhatsApp
            </button>
          </div>

          {/* GENERATED LINK */}

          {shareLink && (
            <div className="mt-5 rounded-xl border border-[#165B33]/20 bg-[#FFF5E1] p-4">
              <label
                htmlFor="share-link"
                className="mb-2 block text-xs font-semibold text-[#165B33]"
              >
                Your Greeting Link
              </label>

              <input
                id="share-link"
                readOnly
                value={shareLink}
                onFocus={(event) => event.target.select()}
                className="w-full rounded-lg border border-gray-200 bg-white px-3 py-3 text-xs text-gray-700 outline-none"
              />

              <p className="mt-2 text-xs leading-relaxed text-gray-500">
                Anyone with this link can view your greeting.
                Avoid including private information.
              </p>
            </div>
          )}

          {/* STATUS */}

          {status && (
            <p
              role="status"
              className="mt-4 rounded-xl bg-[#165B33]/5 p-3 text-center text-xs text-[#165B33]"
            >
              {status}
            </p>
          )}

          <p className="mt-5 flex items-center justify-center gap-2 text-[11px] text-gray-400">
            <Heart size={12} className="text-[#C41E3A]" />
            Made with love and Christmas magic
          </p>

          {/* CREATE YOUR OWN CARD */}

          <div className="mt-8 border-t border-[#D4AF37]/20 pt-6 text-center">

            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#C41E3A]/10 text-[#C41E3A]">
              <Sparkles size={24} />
            </div>

            <h3 className="font-heading text-lg font-bold text-[#165B33]">
              Create Another Christmas Card
            </h3>

            <p className="mx-auto mt-2 max-w-sm text-xs leading-relaxed text-gray-500">
              Start fresh and create another beautiful personalized
              Christmas greeting for someone special.
            </p>

            <button
              type="button"
              onClick={resetCard}
              className="mt-5 inline-flex items-center justify-center gap-2 rounded-xl bg-[#C41E3A] px-6 py-3 text-sm font-semibold text-white shadow-md transition-all hover:-translate-y-1 hover:bg-[#A5152E]"
            >
              <Heart size={17} />
              Create Your Own Card
            </button>

          </div>
        </motion.div>
      </section>
    </div>
  );
}

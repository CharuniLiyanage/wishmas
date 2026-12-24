
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { TreePine, Sparkles } from "lucide-react";

function calculateTimeLeft(forceChristmas = false) {
  const now = new Date();
  const year = now.getFullYear();

  const isChristmas =
    forceChristmas ||
    (now.getMonth() === 11 && now.getDate() === 25);

  let christmasYear = year;

  if (!isChristmas && now > new Date(year, 11, 25, 23, 59, 59, 999)) {
    christmasYear = year + 1;
  }

  const christmasDate = new Date(
    christmasYear,
    11,
    25,
    0,
    0,
    0
  );

  const difference = Math.max(
    0,
    christmasDate.getTime() - now.getTime()
  );

  return {
    days: Math.floor(difference / 86400000),
    hours: Math.floor((difference / 3600000) % 24),
    minutes: Math.floor((difference / 60000) % 60),
    seconds: Math.floor((difference / 1000) % 60),
    isChristmas,
    christmasYear,
  };
}

export default function Countdown() {
  const location = useLocation();

  const params = new URLSearchParams(location.search);
  const forceChristmas =
    params.get("christmasTest") === "true";

  const [timeLeft, setTimeLeft] = useState(
    () => calculateTimeLeft(forceChristmas)
  );

  useEffect(() => {
    const updateCountdown = () => {
      setTimeLeft(calculateTimeLeft(forceChristmas));
    };

    updateCountdown();

    const timer = setInterval(updateCountdown, 1000);

    return () => clearInterval(timer);
  }, [forceChristmas]);

  const items = [
    { label: "Days", value: timeLeft.days },
    { label: "Hours", value: timeLeft.hours },
    { label: "Minutes", value: timeLeft.minutes },
    { label: "Seconds", value: timeLeft.seconds },
  ];

  return (
    <div className="w-full max-w-[340px] rounded-2xl border border-[#FFD700]/60 bg-[#0B4028]/90 p-4 text-center shadow-2xl backdrop-blur-md">

      <div className="mb-3 flex items-center justify-center gap-2">
        <TreePine size={18} className="text-[#FFD700]" />

        <h2 className="font-heading text-lg font-semibold text-white">
          {timeLeft.isChristmas
            ? "Christmas Celebration"
            : `Christmas Countdown ${timeLeft.christmasYear}`}
        </h2>
      </div>

      {timeLeft.isChristmas ? (
        <div className="py-3">
          <div className="mb-3 flex items-center justify-center gap-3 text-3xl">
            <span className="animate-bounce">🎅</span>
            <span className="animate-pulse">🎄</span>
            <span className="animate-bounce">🎁</span>
          </div>

          <h3 className="animate-pulse font-heading text-2xl font-bold text-[#FFE9A7]">
            Merry Christmas!
          </h3>

          <div className="mt-2 flex items-center justify-center gap-2 text-[#FFD700]">
            <Sparkles size={13} />
            <p className="text-xs font-medium text-white/90">
              Today is Christmas Day!
            </p>
            <Sparkles size={13} />
          </div>

          <p className="mt-3 text-xs text-[#FFE9A7]">
            May your day be filled with love and magic! ❤️
          </p>

          {forceChristmas && (
            <p className="mt-3 text-[9px] uppercase tracking-widest text-white/50">
              Preview Test Mode
            </p>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-4 gap-2">
          {items.map((item) => (
            <div
              key={item.label}
              className="rounded-xl border border-white/15 bg-white/10 px-1 py-3"
            >
              <span className="block font-heading text-2xl font-bold tabular-nums text-[#FFE9A7]">
                {String(item.value).padStart(2, "0")}
              </span>

              <span className="mt-1 block font-body text-[9px] uppercase tracking-wide text-white/90">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      )}

      <p className="mt-3 font-body text-[10px] tracking-wider text-white/70">
        DECEMBER 25, {timeLeft.christmasYear}
      </p>
    </div>
  );
}

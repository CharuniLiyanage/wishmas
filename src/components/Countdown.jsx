import { useEffect, useState } from "react";
import { TreePine } from "lucide-react";

const CHRISTMAS_DATE = new Date(2026, 11, 25, 0, 0, 0);

function calculateTimeLeft() {
  const difference = Math.max(
    0,
    CHRISTMAS_DATE.getTime() - Date.now()
  );

  return {
    days: Math.floor(difference / 86400000),
    hours: Math.floor((difference / 3600000) % 24),
    minutes: Math.floor((difference / 60000) % 60),
    seconds: Math.floor((difference / 1000) % 60),
    isChristmas: difference === 0,
  };
}

export default function Countdown() {
  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const items = [
    { label: "Days", value: timeLeft.days },
    { label: "Hours", value: timeLeft.hours },
    { label: "Minutes", value: timeLeft.minutes },
    { label: "Seconds", value: timeLeft.seconds },
  ];

  return (
    <div className="w-full max-w-[340px] rounded-2xl border border-[#FFD700]/60 bg-[#0B4028]/90 p-4 text-center shadow-2xl backdrop-blur-md">

      {/* Countdown Heading */}
      <div className="mb-3 flex items-center justify-center gap-2">

        <TreePine size={18} className="text-[#FFD700]" />

        <h2 className="font-heading text-lg font-semibold text-white">
          Christmas Countdown
        </h2>

      </div>

      {timeLeft.isChristmas ? (

        <div className="py-3">

          <h3 className="font-heading text-2xl font-bold text-[#FFE9A7]">
            Merry Christmas!
          </h3>

          <p className="mt-2 text-xs text-white/80">
            The magic has arrived!
          </p>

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
        DECEMBER 25, 2026
      </p>

    </div>
  );
}

import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import MusicPlayer from "./MusicPlayer";

import {
  Menu,
  X,
  ChevronDown,
  Mail,
  TreePine,
  Gift,
  Sparkles,
} from "lucide-react";

const activities = [
  {
    name: "Christmas Card Maker",
    path: "/card-maker",
    icon: Mail,
  },
  {
    name: "Decorate a Tree",
    path: "/decorate-tree",
    icon: TreePine,
  },
  {
    name: "Surprise Gifts",
    path: "/surprise-gifts",
    icon: Gift,
  },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activitiesOpen, setActivitiesOpen] = useState(false);

  const closeMenus = () => {
    setMobileOpen(false);
    setActivitiesOpen(false);
  };

  const navLinkClass = ({ isActive }) =>
    `font-body text-sm font-medium transition-colors ${
      isActive
        ? "text-[#FFE9A7]"
        : "text-white hover:text-[#FFE9A7]"
    }`;

  const activityLinkClass = ({ isActive }) =>
    `flex items-center gap-3 rounded-xl px-4 py-3 text-sm transition-colors ${
      isActive
        ? "bg-white/15 text-[#FFE9A7]"
        : "text-white hover:bg-white/10 hover:text-[#FFE9A7]"
    }`;

  const magicLinkClass = ({ isActive }) =>
    `inline-flex items-center justify-center gap-2 rounded-full border border-[#D4AF37] px-5 py-2.5 text-sm font-semibold text-[#FFE9A7] transition-all duration-300 ${
      isActive
        ? "bg-[#A5152E] shadow-[0_0_18px_rgba(212,175,55,0.3)]"
        : "bg-[#C41E3A] hover:bg-[#A5152E] hover:shadow-[0_0_18px_rgba(212,175,55,0.3)]"
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-[#D4AF37]/50 bg-[#104426] text-white shadow-lg">

      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-8">

        {/* Logo */}

        <Link
          to="/"
          onClick={closeMenus}
          className="flex items-center gap-2"
        >
          <span className="text-3xl">🎄</span>

          <span className="font-heading text-2xl font-bold text-[#FFE9A7] sm:text-3xl">
            Wishmas
          </span>
        </Link>

        {/* Desktop Navigation */}

        <div className="hidden items-center gap-6 lg:flex xl:gap-8">

          <NavLink
            to="/"
            end
            onClick={closeMenus}
            className={navLinkClass}
          >
            Home
          </NavLink>

          {/* Featured Christmas Magic */}

          <NavLink
            to="/christmas-magic"
            onClick={closeMenus}
            className={magicLinkClass}
          >
            <motion.span
              animate={{
                rotate: [0, 12, -12, 0],
                scale: [1, 1.15, 1],
              }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
                repeatDelay: 2,
              }}
            >
              <Sparkles size={18} />
            </motion.span>

            Christmas Magic
          </NavLink>

          {/* Activities Dropdown */}

          <div className="relative">

            <button
              type="button"
              onClick={() =>
                setActivitiesOpen((previous) => !previous)
              }
              onKeyDown={(event) => {
                if (event.key === "Escape") {
                  setActivitiesOpen(false);
                }
              }}
              aria-expanded={activitiesOpen}
              className="relative z-20 flex items-center gap-2 text-sm font-medium transition-colors hover:text-[#FFE9A7]"
            >
              Activities

              <ChevronDown
                size={16}
                className={`transition-transform ${
                  activitiesOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            <AnimatePresence>
              {activitiesOpen && (
                <>
                  <div
                    className="fixed inset-0 z-10"
                    onClick={() => setActivitiesOpen(false)}
                    aria-hidden="true"
                  />

                  <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    className="absolute left-1/2 top-10 z-20 w-72 -translate-x-1/2 overflow-hidden rounded-2xl border border-[#D4AF37]/50 bg-[#104426] p-2 shadow-2xl"
                  >
                    {activities.map((activity) => {
                      const Icon = activity.icon;

                      return (
                        <NavLink
                          key={activity.path}
                          to={activity.path}
                          onClick={closeMenus}
                          className={activityLinkClass}
                        >
                          <Icon
                            size={18}
                            className="text-[#FFE9A7]"
                          />

                          {activity.name}
                        </NavLink>
                      );
                    })}
                  </motion.div>
                </>
              )}
            </AnimatePresence>

          </div>

          {/* About */}

          <NavLink
            to="/about"
            onClick={closeMenus}
            className={navLinkClass}
          >
            About
          </NavLink>

        </div>

        {/* Right Side Controls */}

        <div className="flex items-center gap-3">

          {/* Christmas Background Music */}

          <MusicPlayer />

          {/* Mobile Menu Button */}

          <button
            type="button"
            onClick={() => {
              setMobileOpen((previous) => !previous);
              setActivitiesOpen(false);
            }}
            aria-label={
              mobileOpen ? "Close menu" : "Open menu"
            }
            aria-expanded={mobileOpen}
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 transition-colors hover:bg-white/20 lg:hidden"
          >
            {mobileOpen ? (
              <X size={24} />
            ) : (
              <Menu size={24} />
            )}
          </button>

        </div>

      </nav>

      {/* Mobile Navigation */}

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-white/10 lg:hidden"
          >
            <div className="max-h-[70vh] space-y-2 overflow-y-auto px-5 py-5">

              <NavLink
                to="/"
                end
                onClick={closeMenus}
                className={activityLinkClass}
              >
                Home
              </NavLink>

              {/* Featured Christmas Magic */}

              <div className="px-1 py-2">

                <NavLink
                  to="/christmas-magic"
                  onClick={closeMenus}
                  className={(props) =>
                    `${magicLinkClass(props)} w-full`
                  }
                >
                  <Sparkles size={20} />

                  Christmas Magic
                </NavLink>

              </div>

              {/* Christmas Activities */}

              <p className="px-4 pt-3 text-xs font-semibold uppercase tracking-widest text-[#FFE9A7]">
                Christmas Activities
              </p>

              {activities.map((activity) => {
                const Icon = activity.icon;

                return (
                  <NavLink
                    key={activity.path}
                    to={activity.path}
                    onClick={closeMenus}
                    className={activityLinkClass}
                  >
                    <Icon
                      size={19}
                      className="text-[#FFE9A7]"
                    />

                    {activity.name}
                  </NavLink>
                );
              })}

              <div className="my-3 h-px bg-white/10" />

              <NavLink
                to="/about"
                onClick={closeMenus}
                className={activityLinkClass}
              >
                About
              </NavLink>

            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </header>
  );
}

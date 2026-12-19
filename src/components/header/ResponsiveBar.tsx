
"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { menuList } from "@/src/utilits/NavItems";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

interface ResponsiveBarProps {
  menuOpen: boolean;
  setMenuOpen: (open: boolean) => void;
}

const menuVariants = {
  closed: {
    opacity: 0,
    y: -20,
    transition: { duration: 0.25 },
  },
  open: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.35,
      staggerChildren: 0.06,
      delayChildren: 0.08,
    },
  },
};

const itemVariants = {
  closed: { opacity: 0, y: 12 },
  open: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.3 },
  },
};

const ResponsiveBar = ({ menuOpen, setMenuOpen }: ResponsiveBarProps) => {
  const [openMenu, setOpenMenu] = useState<number | null>(null);
  const [openCategory, setOpenCategory] = useState<number | null>(null);

  const handleLinkClick = () => {
    setMenuOpen(false);
    setOpenMenu(null);
    setOpenCategory(null);
  };

  return (
    <AnimatePresence>
      {menuOpen && (
        <motion.div
          initial="closed"
          animate="open"
          exit="closed"
          variants={menuVariants}
          className="
            absolute left-0 top-full z-50
            max-h-[calc(100dvh-90px)] w-full
            overflow-y-auto overscroll-contain
            border-t border-gray-100
            bg-white shadow-[0_20px_45px_rgba(0,0,0,0.10)]
          "
        >
          <div className="Container mx-auto px-5 pb-8 pt-5 sm:px-8">

            {/* Intro */}
            <motion.div
              variants={itemVariants}
              className="mb-6 flex items-center justify-between border-b border-gray-100 pb-4"
            >
              <div>
                <div className="mb-1.5 flex items-center gap-1.5 text-[#1C3533]">
                  <Sparkles size={12} />
                  <span className="text-[9px] font-semibold uppercase tracking-[0.22em]">
                    Discover our collection
                  </span>
                </div>

                <h2 className="text-xl font-semibold tracking-tight text-[#222]">
                  Explore <span className="text-[#1C3533]">Fashions.</span>
                </h2>
              </div>

              <span className="text-[9px] font-medium uppercase tracking-widest text-gray-400">
                Menu / 01
              </span>
            </motion.div>

            {/* Main Menu */}
            <motion.ul
              variants={menuVariants}
              className="flex flex-col"
            >
              {menuList.map((item, index) => {
                const isOpen = openMenu === index;

                return (
                  <motion.li
                    key={index}
                    variants={itemVariants}
                    className="border-b border-gray-100"
                  >
                    {/* Main Menu Button */}
                    <div className="flex min-h-[58px] items-center gap-3">
                      <span className="w-5 shrink-0 text-[9px] font-medium tabular-nums text-[#1C3533]/50">
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <Link
                        href={item.link}
                        onClick={handleLinkClick}
                        className="flex-1 py-4 text-[13px] font-semibold uppercase tracking-[0.13em] text-[#252525] transition-colors hover:text-[#1C3533]"
                      >
                        {item.title}
                      </Link>

                      {item.subMenu && (
                        <button
                          type="button"
                          aria-label={`Toggle ${item.title} submenu`}
                          aria-expanded={isOpen}
                          onClick={() => {
                            setOpenMenu(isOpen ? null : index);
                            setOpenCategory(null);
                          }}
                          className="flex size-9 items-center justify-center rounded-full border border-gray-200 text-[#1C3533] transition-all duration-300 hover:border-[#1C3533] hover:bg-[#1C3533] hover:text-white"
                        >
                          <motion.span
                            animate={{ rotate: isOpen ? 180 : 0 }}
                            transition={{ duration: 0.25 }}
                          >
                            <ArrowDown size={15} />
                          </motion.span>
                        </button>
                      )}
                    </div>

                    {/* Category Dropdown */}
                    <AnimatePresence initial={false}>
                      {isOpen && item.subMenu && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{
                            duration: 0.3,
                            ease: "easeInOut",
                          }}
                          className="overflow-hidden"
                        >
                          <div className="mb-4 ml-8 border-l border-[#1C3533]/15 pl-4">
                            {item.subMenu.map((cat, cIndex) => {
                              const isCategoryOpen = openCategory === cIndex;

                              return (
                                <div
                                  key={cat.id}
                                  className="border-b border-gray-100/80 last:border-0"
                                >
                                  {/* Category */}
                                  <button
                                    type="button"
                                    onClick={() =>
                                      setOpenCategory(
                                        isCategoryOpen ? null : cIndex
                                      )
                                    }
                                    aria-expanded={isCategoryOpen}
                                    className="flex min-h-11 w-full items-center justify-between gap-3 py-2 text-left"
                                  >
                                    <span className="flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-gray-700 transition-colors hover:text-[#1C3533]">
                                      <span className="text-[8px] font-medium text-[#1C3533]/50">
                                        {String(cIndex + 1).padStart(2, "0")}
                                      </span>
                                      {cat.category}
                                    </span>

                                    {cat.subCategories && (
                                      <motion.span
                                        animate={{
                                          rotate: isCategoryOpen ? 90 : 0,
                                        }}
                                        transition={{ duration: 0.2 }}
                                        className="text-[#1C3533]"
                                      >
                                        <ArrowRight size={13} />
                                      </motion.span>
                                    )}
                                  </button>

                                  {/* Subcategories */}
                                  <AnimatePresence initial={false}>
                                    {isCategoryOpen && cat.subCategories && (
                                      <motion.ul
                                        initial={{
                                          height: 0,
                                          opacity: 0,
                                          y: -5,
                                        }}
                                        animate={{
                                          height: "auto",
                                          opacity: 1,
                                          y: 0,
                                        }}
                                        exit={{
                                          height: 0,
                                          opacity: 0,
                                          y: -5,
                                        }}
                                        transition={{ duration: 0.25 }}
                                        className="overflow-hidden"
                                      >
                                        <li className="flex flex-col gap-2.5 pb-3 pl-5 pt-1">
                                          {cat.subCategories.map((sub) => (
                                            <Link
                                              key={sub.id}
                                              href="/shop"
                                              onClick={handleLinkClick}
                                              className="group flex items-center gap-2 text-[11px] text-gray-500 transition-all duration-200 hover:translate-x-1 hover:text-[#1C3533]"
                                            >
                                              <span className="size-1 rounded-full bg-[#1C3533]/40 transition-colors group-hover:bg-[#1C3533]" />

                                              <span>{sub.subCategory}</span>

                                              <ArrowUpRight
                                                size={11}
                                                className="opacity-0 transition-opacity group-hover:opacity-100"
                                              />
                                            </Link>
                                          ))}
                                        </li>
                                      </motion.ul>
                                    )}
                                  </AnimatePresence>
                                </div>
                              );
                            })}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.li>
                );
              })}
            </motion.ul>

            {/* Bottom Section */}
            <motion.div
              variants={itemVariants}
              className="mt-6 flex items-center justify-between rounded-sm bg-[#1C3533] px-4 py-4 text-white"
            >
              <div>
                <p className="text-[8px] font-medium uppercase tracking-[0.2em] text-white/60">
                  Find your style
                </p>

                <p className="mt-1 text-sm font-semibold tracking-wide">
                  Discover the collection
                </p>
              </div>

              <Link
                href="/shop"
                onClick={handleLinkClick}
                className="flex size-9 items-center justify-center rounded-full border border-white/30 transition-all duration-300 hover:bg-white hover:text-[#1C3533]"
                aria-label="Shop all collections"
              >
                <ArrowUpRight size={17} />
              </Link>
            </motion.div>

            <motion.p
              variants={itemVariants}
              className="mt-4 text-center text-[8px] font-medium uppercase tracking-[0.2em] text-gray-400"
            >
              Curated for your everyday style
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ResponsiveBar;

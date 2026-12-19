
"use client";

import { TCategory } from "@/src/types";
import Link from "next/link";
import React from "react";
import { motion, Variants } from "framer-motion";
import { ArrowUpRight, ArrowRight, Sparkles } from "lucide-react";

interface CategoryProps {
  categories: TCategory[];
}

const containerVariants: Variants = {
  hidden: { opacity: 0, y: 6 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.3,
      staggerChildren: 0.045,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 7 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.3 },
  },
};

const MegaMenu: React.FC<CategoryProps> = ({ categories }) => {
  return (
    <div
      className="
        invisible opacity-0 translate-y-2
        group-hover/menu:visible
        group-hover/menu:opacity-100
        group-hover/menu:translate-y-0
        absolute left-0 top-full z-50
        w-[min(850px,calc(100vw-24px))]
        bg-white text-[#252525]
        border-t border-gray-100
        shadow-[0_15px_40px_rgba(0,0,0,0.10)]
        transition-all duration-300 ease-out
      "
    >
      {/* Top Accent */}
      <div className="h-[2px] w-full origin-left scale-x-0 bg-gradient-to-r from-[#1C3533] to-transparent transition-transform duration-500 group-hover/menu:scale-x-100" />

      <div className="px-5 py-3.5 sm:px-7 sm:py-4 lg:px-8">

        {/* Header */}
        <div className="mb-3 flex items-center justify-between border-b border-gray-100 pb-3">
          <div>
            <div className="mb-1 flex items-center gap-1.5 text-[#1C3533]">
              <Sparkles size={11} />

              <span className="text-[8px] font-semibold uppercase tracking-[0.2em]">
                Discover our collection
              </span>
            </div>

            <h3 className="text-lg font-semibold tracking-tight text-[#222]">
              Explore Categories
              <span className="text-[#1C3533]">.</span>
            </h3>
          </div>

          <Link
            href="/shop"
            className="group/all flex items-center gap-1.5 text-[9px] font-semibold uppercase tracking-[0.12em] text-[#555] transition-colors hover:text-[#1C3533]"
          >
            Shop All

            <ArrowUpRight
              size={13}
              className="transition-transform duration-300 group-hover/all:-translate-y-0.5 group-hover/all:translate-x-0.5"
            />
          </Link>
        </div>

        {/* Responsive Categories */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-2 gap-x-5 gap-y-4 sm:grid-cols-3 lg:grid-cols-4"
        >
          {categories.map((cat, index) => (
            <motion.div
              key={cat.id}
              variants={itemVariants}
              className="group/category min-w-0"
            >
              {/* Category Number */}
              <div className="mb-1.5 flex items-center justify-between">
                <span className="text-[8px] font-medium tracking-wider text-[#1C3533]">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <span className="h-px w-5 bg-gray-200 transition-all duration-300 group-hover/category:w-9 group-hover/category:bg-[#1C3533]" />
              </div>

              {/* Category Title */}
              <h4 className="mb-2 text-[10px] font-bold uppercase tracking-[0.12em] text-[#252525] transition-colors duration-300 group-hover/category:text-[#1C3533]">
                {cat.category}
              </h4>

              {/* Subcategories */}
              <ul className="space-y-1.5">
                {cat.subCategories.map((sub) => (
                  <li key={sub.id}>
                    <Link
                      href="/shop"
                      className="group/link flex items-center gap-1.5 text-[11px] text-gray-500 transition-all duration-200 hover:translate-x-1 hover:text-[#1C3533]"
                    >
                      <span className="size-1 shrink-0 rounded-full bg-[#1C3533]/40 transition-all duration-200 group-hover/link:bg-[#1C3533]" />

                      <span className="truncate">
                        {sub.subCategory}
                      </span>

                      <ArrowRight
                        size={10}
                        className="ml-auto shrink-0 -translate-x-1 opacity-0 transition-all duration-200 group-hover/link:translate-x-0 group-hover/link:opacity-100"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>

        {/* Footer */}
        <div className="mt-4 flex items-center justify-between border-t border-gray-100 pt-2.5">
          <p className="text-[8px] font-medium uppercase tracking-[0.16em] text-gray-400">
            Curated for your everyday style
          </p>

          <Link
            href="/shop"
            className="group/footer flex items-center gap-1 text-[9px] font-semibold uppercase tracking-wider text-[#1C3533] transition-colors hover:text-[#A18A69]"
          >
            Explore More

            <ArrowRight
              size={11}
              className="transition-transform duration-300 group-hover/footer:translate-x-1"
            />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default MegaMenu;

"use client";

import { useState } from "react";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Search, X, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

const suggestions = ["New Arrivals", "Shirts", "Pants", "T-Shirts", "Jackets"];

interface SearchBarProps {
  isHome: boolean;
  scrolled: boolean;
}

const SearchBar = ({ isHome, scrolled }: SearchBarProps) => {
  const [search, setSearch] = useState("");

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!search.trim()) return;

    window.location.href = `/shop?search=${encodeURIComponent(search.trim())}`;
  };

  return (
    <Sheet>
      <SheetTrigger asChild>
        <button
          aria-label="Open search"
          className={`${
            isHome
              ? scrolled
                ? " text-[#252525]"
                : "text-white"
              : "flex size-9 items-center justify-center rounded-full transition-all duration-300 hover:bg-[#1C3533]/5"
          }`}
        >
          <Search
            size={19}
            strokeWidth={1.6}
            className="transition-colors cursor-pointer"
          />
        </button>
      </SheetTrigger>

      <SheetContent
        side="right"
        className="z-50 w-full border-l-0 bg-white p-0 sm:max-w-[460px] [&>button]:hidden"
      >
        <motion.div
          initial={{ opacity: 0, x: 18 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="relative h-full"
        >
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08, duration: 0.3 }}
            className="flex items-center justify-between border-b border-gray-100 px-6 py-5"
          >
            <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-[#252525]">
              Search
            </h2>

            <SheetClose asChild>
              <button
                aria-label="Close search"
                className="flex size-8 items-center justify-center rounded-full text-gray-500 transition-all hover:bg-[#1C3533] hover:text-white"
              >
                <X size={18} strokeWidth={1.6} />
              </button>
            </SheetClose>
          </motion.div>

          {/* Search Form */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.35 }}
            className="px-6 pt-9"
          >
            <form
              onSubmit={handleSearch}
              className="group flex items-center gap-3 border-b border-gray-300 pb-4 transition-colors duration-300 focus-within:border-[#1C3533]"
            >
              <Search size={21} strokeWidth={1.6} className="text-[#1C3533]" />

              <input
                autoFocus
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="What are you looking for?"
                className="w-full bg-transparent text-sm text-[#252525] outline-none placeholder:text-gray-400"
              />

              <button
                type="submit"
                aria-label="Search products"
                className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#1C3533] text-white transition-transform duration-300 hover:scale-105"
              >
                <ArrowUpRight size={16} />
              </button>
            </form>
          </motion.div>

          {/* Popular Searches */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.4 }}
            className="px-6 pt-9"
          >
            <div className="mb-5 flex items-center justify-between">
              <h3 className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#252525]">
                Popular Searches
              </h3>

              <span className="text-[9px] uppercase tracking-wider text-gray-400">
                Explore
              </span>
            </div>

            <div className="flex flex-wrap gap-2">
              {suggestions.map((item, index) => (
                <motion.button
                  key={item}
                  type="button"
                  initial={{ opacity: 0, scale: 0.92, y: 5 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{
                    delay: 0.3 + index * 0.06,
                    duration: 0.25,
                  }}
                  onClick={() => setSearch(item)}
                  className="group flex items-center gap-1.5 rounded-full border border-gray-200 px-4 py-2 text-[10px] font-medium uppercase tracking-wider text-gray-500 transition-all duration-300 hover:border-[#1C3533] hover:bg-[#1C3533] hover:text-white"
                >
                  {item}

                  <ArrowUpRight
                    size={11}
                    className="opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:opacity-100"
                  />
                </motion.button>
              ))}
            </div>
          </motion.div>

          {/* Bottom Text */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.4 }}
            className="absolute bottom-7 left-0 w-full px-6"
          >
            <div className="h-px bg-gray-100" />

            <p className="pt-4 text-center text-[9px] uppercase tracking-[0.2em] text-gray-400">
              Find your everyday essentials
            </p>
          </motion.div>
        </motion.div>
      </SheetContent>
    </Sheet>
  );
};

export default SearchBar;

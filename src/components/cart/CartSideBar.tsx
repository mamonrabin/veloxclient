
"use client";

import { useState } from "react";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import { FaXmark } from "react-icons/fa6";
import { LuShoppingBag } from "react-icons/lu";
import { motion } from "framer-motion";

import CartSideBarProducts from "./CartSideBarProducts";

interface CartSideBarProps {
  isHome: boolean;
  scrolled: boolean;
}

const CartSideBar = ({ isHome, scrolled }: CartSideBarProps) => {
  const [openSidebar, setOpenSidebar] = useState(false);

  return (
    <Sheet open={openSidebar} onOpenChange={setOpenSidebar}>
      <SheetTrigger asChild>
        <button
          type="button"
          aria-label="Open cart"
          className="group relative flex items-center justify-center"
        >
          <LuShoppingBag
            size={20}
            strokeWidth={1.7}
            className="transition-transform duration-300 group-hover:scale-110"
          />

          <span
            className={`absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full text-[10px] font-semibold transition-all duration-300 group-hover:scale-110 ${
              isHome
                ? scrolled
                  ? "bg-[#1C3533] text-white"
                  : "bg-white text-[#1C3533]"
                : "bg-[#1C3533] text-white"
            }`}
          >
            3
          </span>
        </button>
      </SheetTrigger>

      <SheetContent
        side="right"
        className="z-50 w-full border-l border-gray-100 bg-white p-0 sm:max-w-[440px] [&>button]:hidden"
      >
        <motion.div
          initial={{ opacity: 0, x: 15 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="flex h-full flex-col"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
            <div>
              <h2 className="text-sm font-semibold uppercase tracking-[0.15em] text-[#1C3533]">
                Shopping Cart
              </h2>
              <p className="mt-1 text-[11px] text-gray-400">
                Your selected items
              </p>
            </div>

            <SheetClose asChild>
              <button
                type="button"
                aria-label="Close cart"
                className="flex size-9 items-center justify-center rounded-full bg-gray-50 text-gray-500 transition-all duration-300 hover:rotate-90 hover:bg-[#1C3533] hover:text-white"
              >
                <FaXmark size={17} />
              </button>
            </SheetClose>
          </div>

          {/* Cart Content */}
          <div className="min-h-0 flex-1 overflow-y-auto">
            <CartSideBarProducts
              closeSidebar={() => setOpenSidebar(false)}
            />
          </div>
        </motion.div>
      </SheetContent>
    </Sheet>
  );
};

export default CartSideBar;

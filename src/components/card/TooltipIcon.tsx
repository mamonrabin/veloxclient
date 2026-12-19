
"use client";

import { Heart, ShoppingCart } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import * as TooltipPrimitive from "@radix-ui/react-tooltip";
import { motion } from "framer-motion";
import QuickView from "./QuickView";

const actionButtonClass =
  "flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-gray-700 transition-colors duration-300 hover:bg-secondary hover:text-white md:h-[30px] md:w-[30px]";

const TooltipIcon = () => {
  return (
    <TooltipProvider delayDuration={150}>
      <motion.div
        initial={{ opacity: 0, x: 8 }}
        animate={{ opacity: 1, x: 0 }}
        className="flex flex-col items-center justify-center gap-0.5 rounded-full border border-gray-100 bg-white/95 p-1 shadow-md backdrop-blur-md"
      >
        {/* Wishlist */}
        <Tooltip>
          <TooltipTrigger asChild>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              type="button"
              aria-label="Add to wishlist"
              className={actionButtonClass}
            >
              <Heart size={14} strokeWidth={1.8} />
            </motion.button>
          </TooltipTrigger>
          <TooltipContent
            side="left"
            sideOffset={6}
            className="hidden rounded-md border-0 bg-gray-900 px-2 py-1 text-[9px] uppercase text-white sm:block"
          >
            Add Wishlist
            <TooltipPrimitive.Arrow className="fill-gray-900" />
          </TooltipContent>
        </Tooltip>

        {/* Quick View */}
        <div className="flex h-7 w-7 shrink-0 items-center justify-center md:h-[30px] md:w-[30px] [&_button]:!flex [&_button]:!h-7 [&_button]:!w-7 [&_button]:!shrink-0 [&_button]:!items-center [&_button]:!justify-center [&_button]:!rounded-full [&_button]:!p-0 [&_button]:!text-gray-700 [&_button]:hover:!bg-secondary [&_button]:hover:!text-white md:[&_button]:!h-[30px] md:[&_button]:!w-[30px] [&_svg]:!h-[14px] [&_svg]:!w-[14px]">
          <QuickView />
        </div>

        {/* Add to Cart */}
        <Tooltip>
          <TooltipTrigger asChild>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              type="button"
              aria-label="Add to cart"
              className={actionButtonClass}
            >
              <ShoppingCart size={14} strokeWidth={1.8} />
            </motion.button>
          </TooltipTrigger>
          <TooltipContent
            side="left"
            sideOffset={6}
            className="hidden rounded-md border-0 bg-gray-900 px-2 py-1 text-[9px] uppercase text-white sm:block"
          >
            Add to Cart
            <TooltipPrimitive.Arrow className="fill-gray-900" />
          </TooltipContent>
        </Tooltip>
      </motion.div>
    </TooltipProvider>
  );
};

export default TooltipIcon;

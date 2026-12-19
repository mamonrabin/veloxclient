
"use client";

import React from "react";
import {
  Dialog,
  DialogContent,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import * as TooltipPrimitive from "@radix-ui/react-tooltip";

import QuickImageGallery from "./QuickImageGallery";
import { Search, ShieldCheck, Truck } from "lucide-react";
import ColorOrSizeFunction from "./ColorOrSizeFunction";
import AddBtn from "../cart/AddBtn";

const QuickView = () => {
  return (
    <div className="w-full">
      <Dialog>
        <Tooltip>
          <TooltipTrigger asChild>
            <DialogTrigger asChild>
              <button
                type="button"
                aria-label="Quick view"
                className="flex h-7 w-7 items-center justify-center rounded-full text-gray-700 transition-all duration-300 hover:bg-secondary hover:text-white md:h-[30px] md:w-[30px]"
              >
                <Search size={14} strokeWidth={1.8} />
              </button>
            </DialogTrigger>
          </TooltipTrigger>

          <TooltipContent
            side="left"
            className="rounded-md border-0 bg-gray-900 px-2.5 py-1.5 text-[10px] font-medium uppercase tracking-wider text-white shadow-lg"
          >
            Quick View
            <TooltipPrimitive.Arrow className="fill-gray-900" />
          </TooltipContent>
        </Tooltip>

        <DialogContent
          className="
            w-[calc(100%-24px)] sm:max-w-xl lg:max-w-5xl
            max-h-[90vh]
            overflow-hidden
            rounded-[1px]
            p-0
          "
        >
          <div className="grid max-h-[90vh] grid-cols-1 gap-0 overflow-y-auto lg:grid-cols-2 lg:overflow-hidden">

            {/* LEFT: Sticky Product Gallery */}
            <div className="relative min-w-0 lg:sticky lg:top-0 lg:h-full lg:self-start">
              <QuickImageGallery />
            </div>

            {/* RIGHT: Independently Scrollable Product Information */}
            <div className="min-w-0 p-5 sm:p-7 lg:max-h-[90vh] lg:overflow-y-auto lg:border-l lg:border-gray-100 lg:p-8">

              <div className="mb-5">
                <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.25em] text-secondary">
                  Zarganz Collection
                </p>

                <h2 className="text-xl font-semibold capitalize leading-snug tracking-tight text-gray-900 sm:text-2xl">
                  Zara Women Leather Bag
                </h2>

                <div className="mt-4 flex flex-wrap items-center gap-3 border-b border-gray-200 pb-4">
                  <p className="text-xl font-semibold tracking-tight text-gray-900">
                    TK.1200.00
                  </p>

                  <p className="text-sm text-gray-400 line-through">
                    TK.1250.00
                  </p>

                  <span className="rounded-full bg-red-50 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-red-500">
                    Save 4%
                  </span>
                </div>
              </div>

              {/* Product Details */}
              <div className="space-y-3 rounded-lg bg-gray-50 p-4">
                <div className="flex items-center justify-between gap-3 text-sm">
                  <span className="text-gray-500">Product Code</span>
                  <span className="font-medium tracking-wide text-gray-800">
                    ZARGANZ2045
                  </span>
                </div>

                <div className="flex items-center justify-between gap-3 text-sm">
                  <span className="text-gray-500">Availability</span>
                  <span className="flex items-center gap-1.5 font-medium text-green-600">
                    <span className="h-1.5 w-1.5 rounded-full bg-green-500" />
                    In Stock
                  </span>
                </div>
              </div>

              {/* Description */}
              <p className="mt-5 text-sm leading-7 text-gray-500">
                Model is 59 wearing Size XS. A subtle, complex, and easy-to-use
                template for modern eCommerce styling with a sleek design and
                user-friendly layout.
              </p>

              {/* Color / Size */}
              <div className="mt-5">
                <ColorOrSizeFunction />
              </div>

              {/* Add to Cart */}
              <div className="mt-6 border-t border-gray-200 pt-5">
                <AddBtn
                  counterBtn={true}
                  addcartBtn={true}
                  counterStyle="py-2 w-40"
                />
              </div>

              {/* Extra Information */}
              <div className="mt-6 grid grid-cols-2 gap-3 border-t border-gray-100 pt-5">
                <div className="flex items-center gap-2">
                  <Truck
                    size={17}
                    strokeWidth={1.6}
                    className="shrink-0 text-secondary"
                  />
                  <span className="text-[11px] text-gray-500">
                    Fast Delivery
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <ShieldCheck
                    size={17}
                    strokeWidth={1.6}
                    className="shrink-0 text-secondary"
                  />
                  <span className="text-[11px] text-gray-500">
                    Secure Shopping
                  </span>
                </div>
              </div>

            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default QuickView;

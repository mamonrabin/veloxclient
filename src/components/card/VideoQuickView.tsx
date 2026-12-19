
"use client";

import React from "react";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { BadgeCheck, Package, ShoppingBag, Tag } from "lucide-react";

import ColorOrSizeFunction from "./ColorOrSizeFunction";
import AddBtn from "../cart/AddBtn";

const VideoQuickView = () => {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <button className="w-full rounded-lg bg-white px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#293837] transition-all duration-300 hover:bg-[#FF6B6B] hover:text-white">
          <span className="flex items-center justify-center gap-2">
            <ShoppingBag size={15} />
            View Product
          </span>
        </button>
      </DialogTrigger>

      <DialogContent className="!w-[95vw] !max-w-6xl max-h-[90vh] overflow-y-auto rounded-2xl border-0 bg-white p-0 shadow-2xl">
        <div className="grid grid-cols-1 md:grid-cols-2 md:gap-0">

          {/* LEFT: Video */}
          <div className="relative min-h-[260px] overflow-hidden bg-[#293837] sm:min-h-[360px] md:min-h-[550px]">
            <video
              className="absolute inset-0 h-full w-full object-cover"
              src="/video/pv1.mp4"
              controls
              autoPlay
              loop
              muted
              playsInline
            />

            <div className="absolute left-4 top-4 rounded-full border border-white/20 bg-black/30 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-widest text-white backdrop-blur-md">
              Product Preview
            </div>
          </div>

          {/* RIGHT: Product Info */}
          <div className="flex flex-col p-5 sm:p-7">

            {/* Heading */}
            <div>
              <div className="mb-3 flex items-center gap-2">
                <span className="h-1 w-7 rounded-full bg-[#FF6B6B]" />
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400">
                  Featured Collection
                </p>
              </div>

              <h2 className="text-xl font-bold capitalize leading-snug text-[#293837] sm:text-2xl">
                Zara Women Leather Bag
              </h2>

              <p className="mt-2 text-xs text-gray-400">
                Product Code: ZARGANZ2045
              </p>
            </div>

            {/* Price */}
            <div className="mt-5 flex flex-wrap items-center gap-3 border-y border-gray-100 py-4">
              <span className="text-2xl font-bold text-[#293837]">
                ৳1,200.00
              </span>

              <span className="text-sm text-gray-400 line-through">
                ৳1,250.00
              </span>

              <span className="rounded-md bg-red-50 px-2 py-1 text-[10px] font-bold text-red-500">
                SAVE 4%
              </span>
            </div>

            {/* Availability */}
            <div className="mt-4 flex items-center gap-2">
              <BadgeCheck size={17} className="text-green-600" />
              <span className="text-sm text-gray-500">Availability:</span>
              <span className="text-sm font-semibold text-green-600">
                In Stock
              </span>
            </div>

            {/* Description */}
            <p className="mt-4 text-sm leading-7 text-gray-500">
              Model is 59 wearing Size XS. A subtle, stylish and easy-to-use
              design for a modern look. Carefully selected details make this
              product a great addition to your collection.
            </p>

            {/* Color / Size */}
            <div className="mt-5 border-t border-gray-100 pt-5">
              <ColorOrSizeFunction />
            </div>

            {/* Add to Cart */}
            <div className="mt-auto border-t border-gray-100 pt-5">
              <div className="mb-3 flex items-center gap-2 text-xs text-gray-400">
                <Package size={15} />
                <span>Easy ordering · Secure checkout</span>
              </div>

              <AddBtn
                counterBtn={true}
                addcartBtn={true}
                counterStyle="py-2.5 w-40"
              />
            </div>

          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default VideoQuickView;

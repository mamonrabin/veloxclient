
"use client";

import React from "react";
import CardSlider from "./CardSlider";
import TooltipIcon from "./TooltipIcon";
import Link from "next/link";
import { TProducts } from "@/src/types";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

interface ProductCardProps {
  product: TProducts;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { title, price, mrpPrice, thumbelImage, images, id } = product;

  const discount =
    mrpPrice && Number(mrpPrice) > Number(price)
      ? Math.round(
          ((Number(mrpPrice) - Number(price)) / Number(mrpPrice)) * 100
        )
      : 0;

  return (
    <motion.div
      initial="rest"
      whileHover="hover"
      animate="rest"
      className="group relative overflow-hidden rounded-lg border border-gray-200/80 bg-white transition-all duration-500 hover:border-secondary/40 hover:shadow-[0_12px_35px_rgba(0,0,0,0.07)]"
    >
      {/* Product image */}
      <div className="relative overflow-hidden bg-gray-50">
        <Link
          href={`/product/${id}`}
          className="block"
          aria-label={`View ${title}`}
        >
          <CardSlider thumbelImage={thumbelImage} images={images} />
        </Link>

        {/* Discount badge */}
        {discount > 0 && (
          <div className="absolute left-2 top-2 z-20 rounded-sm bg-secondary px-2 py-1 text-[9px] font-bold uppercase tracking-wider text-white md:left-3 md:top-3">
            -{discount}% OFF
          </div>
        )}

        {/* Quick action */}
        <motion.div
          variants={{
            rest: { opacity: 0, x: 12 },
            hover: { opacity: 1, x: 0 },
          }}
          transition={{ duration: 0.3 }}
          className="absolute right-2 top-2 z-30 md:right-3 md:top-3"
        >
          <TooltipIcon />
        </motion.div>

        {/* View product indicator */}
        <Link
          href={`/product/${id}`}
          className="absolute bottom-3 right-3 z-20 hidden h-9 w-9 translate-y-2 items-center justify-center rounded-full bg-white text-gray-800 opacity-0 shadow-md transition-all duration-300 hover:bg-secondary hover:text-white group-hover:translate-y-0 group-hover:opacity-100 md:flex"
          aria-label="View product"
        >
          <ArrowUpRight size={17} />
        </Link>
      </div>

      {/* Product details */}
      <div className="px-2 pb-3 pt-3 text-center md:px-3 md:pb-4">
        <Link href={`/product/${id}`}>
          <h2 className="line-clamp-1 text-xs font-semibold tracking-wide text-gray-800 transition-colors duration-300 group-hover:text-secondary md:text-sm">
            {title}
          </h2>
        </Link>

        <div className="mt-2 flex flex-wrap items-center justify-center gap-2">
          <span className="text-sm font-bold text-gray-900 md:text-base">
            TK. {price}.00
          </span>

          {mrpPrice && Number(mrpPrice) > Number(price) && (
            <span className="text-[11px] text-gray-400 line-through md:text-xs">
              TK. {mrpPrice}.00
            </span>
          )}
        </div>

        <div className="mx-auto mt-3 h-[2px] w-7 rounded-full bg-secondary/30 transition-all duration-500 group-hover:w-12 group-hover:bg-secondary" />
      </div>
    </motion.div>
  );
};

export default ProductCard;


"use client";

import { productList } from "@/src/api/productsApi";
import ProductCard from "../card/ProductCard";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

const NewArrivals = () => {
  const products = productList.slice(0, 8);

  return (
    <section className="Container mt-12 sm:mt-14 md:mt-20">
      {/* Section Header */}
      <div className="mb-5 flex items-end justify-between border-b border-gray-200 pb-4 sm:mb-6 md:pb-5">
        <div>
          <motion.div
            initial={{ opacity: 0, x: -12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="mb-2 flex items-center gap-2"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#FF6B6B]/10 text-[#FF6B6B]">
              <Sparkles size={15} />
            </span>

            <span className="text-[9px] font-bold uppercase tracking-[0.22em] text-[#FF6B6B] sm:text-[10px]">
              Just landed · New season
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="text-2xl font-bold tracking-tight text-[#293837] sm:text-3xl md:text-4xl"
          >
            New Arrivals<span className="text-[#FF6B6B]">.</span>
          </motion.h2>

          <p className="mt-1.5 max-w-md text-[11px] text-gray-500 sm:text-sm">
            Discover the latest styles and fresh picks, carefully selected for you.
          </p>
        </div>

        {/* Desktop View All */}
        <Link
          href="/shop"
          className="group mb-1 hidden shrink-0 items-center gap-2 text-sm font-semibold text-gray-500 transition-colors hover:text-[#FF6B6B] sm:inline-flex"
        >
          Explore all
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-gray-200 transition-all duration-300 group-hover:border-[#FF6B6B] group-hover:bg-[#FF6B6B] group-hover:text-white">
            <ArrowRight
              size={15}
              className="transition-transform duration-300 group-hover:-rotate-45"
            />
          </span>
        </Link>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-2 gap-x-2 gap-y-5 sm:gap-x-3 sm:gap-y-6 md:grid-cols-3 md:gap-x-4 md:gap-y-8 lg:grid-cols-4">
        {products.map((product, index) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{
              duration: 0.45,
              delay: (index % 4) * 0.07,
              ease: "easeOut",
            }}
            className="min-w-0"
          >
            <ProductCard product={product} />
          </motion.div>
        ))}
      </div>

      {/* Bottom Explore Link */}
      <div className="mt-7 flex justify-center md:mt-9">
        <Link
          href="/shop"
          className="group inline-flex items-center gap-3 rounded-full border border-gray-200 px-5 py-2.5 text-[10px] font-bold uppercase tracking-[0.12em] text-[#293837] transition-all duration-300 hover:border-[#FF6B6B] hover:bg-[#FF6B6B] hover:text-white sm:px-6 sm:text-xs"
        >
          Discover more products
          <ArrowRight
            size={15}
            className="transition-transform duration-300 group-hover:translate-x-1"
          />
        </Link>
      </div>
    </section>
  );
};

export default NewArrivals;

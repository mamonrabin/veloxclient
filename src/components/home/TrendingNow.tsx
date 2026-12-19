
import React from "react";
import { productList } from "@/src/api/productsApi";
import ProductCard from "../card/ProductCard";

import { IoIosArrowForward, IoMdTrendingUp } from "react-icons/io";
import Link from "next/link";

const TrendingNow = () => {
  const products = productList.slice(0, 8);

  return (
    <section className="Container mt-10 md:mt-14">

      {/* Section Header */}
      <div className="flex items-end justify-between gap-3 border-b border-gray-200 pb-4">
        <div>
          <div className="mb-2 flex items-center gap-2">
            <span className="h-[2px] w-7 bg-[#FF6B6B]" />

            <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#FF6B6B]">
              What&apos;s Popular
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <h2 className="text-xl font-semibold tracking-tight text-gray-900 sm:text-2xl md:text-3xl">
              Trending Now
            </h2>

            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FFF0F0] text-[#FF6B6B]">
              <IoMdTrendingUp size={19} />
            </span>
          </div>

          <p className="mt-1.5 text-xs text-gray-500 sm:text-sm">
            The latest styles making a statement.
          </p>
        </div>

        {/* Desktop View All */}
        <Link
          href="/shop"
          className="group hidden shrink-0 items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-gray-600 transition-colors hover:text-[#FF6B6B] sm:flex"
        >
          View All
          <IoIosArrowForward
            size={16}
            className="transition-transform duration-300 group-hover:translate-x-1"
          />
        </Link>
      </div>

      {/* Product Grid */}
      <div className="mt-5 grid grid-cols-2 gap-x-2 gap-y-5 sm:mt-7 sm:gap-x-4 sm:gap-y-7 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-5 lg:gap-y-8">
        {products.map((product) => (
          <div
            key={product.id}
            className="min-w-0"
          >
            <ProductCard product={product} />
          </div>
        ))}
      </div>

      {/* Mobile View All */}
      <Link
        href="/shop"
        className="group mt-6 flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-gray-700 transition-colors hover:text-[#FF6B6B] sm:hidden"
      >
        Explore All Products
        <IoIosArrowForward
          size={15}
          className="transition-transform duration-300 group-hover:translate-x-1"
        />
      </Link>
    </section>
  );
};

export default TrendingNow;

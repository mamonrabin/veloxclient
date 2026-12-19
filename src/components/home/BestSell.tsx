
"use client";

import React, { useRef } from "react";
import { productList } from "@/src/api/productsApi";

import { Swiper, SwiperClass, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";

import { SlArrowLeft, SlArrowRight } from "react-icons/sl";
import { IoIosArrowForward } from "react-icons/io";
import { LuFlower, LuSparkles } from "react-icons/lu";

import ProductCard from "../card/ProductCard";
import { useWindowSize } from "@/src/hooks/useWindowSize";
import Link from "next/link";

const BestSell = () => {
  const windowWidth = useWindowSize();
  const swiperRef = useRef<SwiperClass | null>(null);

  const products = productList.slice(0, 8);

  const showCustomArrows =
    (windowWidth >= 1024 && products.length > 4) ||
    (windowWidth >= 768 && windowWidth < 1024 && products.length > 3) ||
    (windowWidth < 768 && products.length > 2);

  return (
    <section className="Container mt-10 md:mt-14">
      {/* Section Header */}
      <div className="flex items-end justify-between gap-3 border-b border-gray-200 pb-4">
        <div>
          <div className="mb-2 flex items-center gap-2">
            <span className="h-[2px] w-7 bg-[#FFA41B]" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#E89A16]">
              Our Favorites
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <h2 className="text-xl font-semibold tracking-tight text-gray-900 sm:text-2xl md:text-3xl">
              Best Sellers
            </h2>

            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FFF5E5] text-[#E99B19]">
              <LuFlower size={17} />
            </span>
          </div>

          <p className="mt-1.5 text-xs text-gray-500 sm:text-sm">
            Discover the pieces everyone is loving.
          </p>
        </div>

        {/* Desktop View All */}
        <Link
          href="/shop"
          className="group hidden shrink-0 items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-gray-600 transition-colors hover:text-[#E99B19] sm:flex"
        >
          View All
          <IoIosArrowForward className="transition-transform duration-300 group-hover:translate-x-1" size={16} />
        </Link>
      </div>

      {/* Product Slider */}
      <div className="relative mt-5 md:mt-7">
        {/* Custom Navigation */}
        {showCustomArrows && (
          <>
            <button
              type="button"
              aria-label="Previous products"
              onClick={() => swiperRef.current?.slidePrev()}
              className="absolute left-1 top-1/2 z-20 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-700 shadow-sm transition-all duration-300 hover:border-[#FFA41B] hover:bg-[#FFA41B] hover:text-white sm:-left-3 sm:h-10 sm:w-10"
            >
              <SlArrowLeft size={13} />
            </button>

            <button
              type="button"
              aria-label="Next products"
              onClick={() => swiperRef.current?.slideNext()}
              className="absolute right-1 top-1/2 z-20 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-700 shadow-sm transition-all duration-300 hover:border-[#FFA41B] hover:bg-[#FFA41B] hover:text-white sm:-right-3 sm:h-10 sm:w-10"
            >
              <SlArrowRight size={13} />
            </button>
          </>
        )}

        <Swiper
          modules={[Autoplay]}
          slidesPerView={2}
          spaceBetween={10}
          loop={products.length > 4}
          speed={700}
          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          grabCursor
          watchOverflow
          breakpoints={{
            480: {
              slidesPerView: 2,
              spaceBetween: 14,
            },
            640: {
              slidesPerView: 2,
              spaceBetween: 18,
            },
            768: {
              slidesPerView: 3,
              spaceBetween: 18,
            },
            1024: {
              slidesPerView: 4,
              spaceBetween: 20,
            },
          }}
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
          }}
          className="best-seller-slider !pb-1"
        >
          {products.map((product) => (
            <SwiperSlide key={product.id} className="h-auto">
              <ProductCard product={product} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Mobile View All */}
      <Link
        href="/shop"
        className="group mt-5 flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-gray-700 transition-colors hover:text-[#E99B19] sm:hidden"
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

export default BestSell;

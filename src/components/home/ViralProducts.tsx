
"use client";

import React, { useRef } from "react";
import { Swiper, SwiperClass, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";

import { SlArrowLeft, SlArrowRight } from "react-icons/sl";
import { IoIosArrowForward } from "react-icons/io";
import { TbChartBarPopular } from "react-icons/tb";
import { LuPlay } from "react-icons/lu";

import VideoCard from "../card/VideoCard";
import { videotList } from "@/src/api/VideoApi";
import { useWindowSize } from "@/src/hooks/useWindowSize";
import Link from "next/link";

const ViralProducts = () => {
  const windowWidth = useWindowSize();
  const swiperRef = useRef<SwiperClass | null>(null);

  const videos = videotList.slice(0, 6);

  const showCustomArrows =
    (windowWidth >= 1024 && videos.length > 4) ||
    (windowWidth >= 768 && windowWidth < 1024 && videos.length > 3) ||
    (windowWidth < 768 && videos.length > 2);

  return (
    <section className="Container mt-10 md:mt-14">

      {/* Section Header */}
      <div className="flex items-end justify-between gap-3 border-b border-gray-200 pb-4">
        <div>
          <div className="mb-2 flex items-center gap-2">
            <span className="h-[2px] w-7 bg-[#293837]" />

            <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#526C68]">
              Watch & Discover
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <h2 className="text-xl font-semibold tracking-tight text-gray-900 sm:text-2xl md:text-3xl">
              Viral Products
            </h2>

            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#EDF2F0] text-[#293837]">
              <TbChartBarPopular size={19} />
            </span>
          </div>

          <p className="mt-1.5 text-xs text-gray-500 sm:text-sm">
            Explore the products everyone is talking about.
          </p>
        </div>

        {/* Desktop View All */}
        <Link
          href="/shop"
          className="group hidden shrink-0 items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-gray-600 transition-colors hover:text-[#293837] sm:flex"
        >
          View All
          <IoIosArrowForward
            size={16}
            className="transition-transform duration-300 group-hover:translate-x-1"
          />
        </Link>
      </div>

      {/* Video Slider */}
      <div className="relative mt-5 md:mt-7">

        {/* Custom Navigation */}
        {showCustomArrows && (
          <>
            <button
              type="button"
              aria-label="Previous videos"
              onClick={() => swiperRef.current?.slidePrev()}
              className="absolute left-1 top-1/2 z-20 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-700 shadow-sm transition-all duration-300 hover:border-[#293837] hover:bg-[#293837] hover:text-white sm:-left-3 sm:h-10 sm:w-10"
            >
              <SlArrowLeft size={13} />
            </button>

            <button
              type="button"
              aria-label="Next videos"
              onClick={() => swiperRef.current?.slideNext()}
              className="absolute right-1 top-1/2 z-20 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-700 shadow-sm transition-all duration-300 hover:border-[#293837] hover:bg-[#293837] hover:text-white sm:-right-3 sm:h-10 sm:w-10"
            >
              <SlArrowRight size={13} />
            </button>
          </>
        )}

        <Swiper
          modules={[Autoplay]}
          slidesPerView={2}
          spaceBetween={10}
          loop={videos.length > 4}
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
          className="viral-products-slider !pb-1"
        >
          {videos.map((video) => (
            <SwiperSlide key={video.id} className="h-auto cursor-grab">
              <VideoCard video={video} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Mobile View All */}
      <Link
        href="/shop"
        className="group mt-5 flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-gray-700 transition-colors hover:text-[#293837] sm:hidden"
      >
        Explore All Videos
        <IoIosArrowForward
          size={15}
          className="transition-transform duration-300 group-hover:translate-x-1"
        />
      </Link>
    </section>
  );
};

export default ViralProducts;

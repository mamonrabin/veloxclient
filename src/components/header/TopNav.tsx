
"use client";

import React, { useRef } from "react";
import { offerList } from "@/src/api/topOffer";
import { archivoa } from "@/src/app/font";

import { Swiper, SwiperClass, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";

import { ChevronLeft, ChevronRight, Sparkles } from "lucide-react";

import { useWindowSize } from "@/src/hooks/useWindowSize";

const TopNav = () => {
  const windowWidth = useWindowSize();
  const swiperRef = useRef<SwiperClass | null>(null);

  if (!offerList?.length) return null;

  const showArrows = offerList.length > 1;

  return (
    <div
      className={`relative z-50 overflow-hidden bg-[#172C2B] text-white ${archivoa.className}`}
    >
      {/* Subtle background decoration */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#172C2B] via-[#24413E] to-[#172C2B]" />

      
<div className="relative mx-auto flex h-10 max-w-[1440px] items-center justify-center px-3 sm:h-11">

  <div className="flex items-center gap-2">

    {showArrows && windowWidth >= 768 && (
      <button
        type="button"
        onClick={() => swiperRef.current?.slidePrev()}
        aria-label="Previous offer"
        className="flex size-6 items-center justify-center rounded-full text-white/60 transition hover:bg-white/10 hover:text-white"
      >
        <ChevronLeft size={14} />
      </button>
    )}

    <Sparkles size={12} className="shrink-0 text-[#D9B77A]" />

    <Swiper
      direction="vertical"
      slidesPerView={1}
      loop={offerList.length > 1}
      modules={[Autoplay]}
      autoplay={
        offerList.length > 1
          ? {
              delay: 3000,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }
          : false
      }
      speed={650}
      onSwiper={(swiper) => {
        swiperRef.current = swiper;
      }}
      className="h-10 w-[220px] sm:w-[360px] md:w-[460px]"
    >
      {offerList.map((offer) => (
        <SwiperSlide
          key={offer.id}
          className="!flex items-center justify-center"
        >
          <p className="truncate text-center text-[9px] font-semibold uppercase tracking-[0.13em] text-white/90 sm:text-[10px]">
            {offer.text}
          </p>
        </SwiperSlide>
      ))}
    </Swiper>

    <Sparkles size={12} className="shrink-0 text-[#D9B77A]" />

    {showArrows && windowWidth >= 768 && (
      <button
        type="button"
        onClick={() => swiperRef.current?.slideNext()}
        aria-label="Next offer"
        className="flex size-6 items-center justify-center rounded-full text-white/60 transition hover:bg-white/10 hover:text-white"
      >
        <ChevronRight size={14} />
      </button>
    )}

  </div>
</div>


      {/* Bottom Accent */}
      <div className="absolute bottom-0 left-1/2 h-px w-1/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-[#D9B77A]/50 to-transparent" />
    </div>
  );
};

export default TopNav;

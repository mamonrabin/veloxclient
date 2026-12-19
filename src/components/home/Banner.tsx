
"use client";

import React, { useRef, useState } from "react";
import { Swiper, SwiperClass, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

import {
  motion,
  AnimatePresence,
  easeOut,
  easeInOut,
} from "framer-motion";

import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { archivoa } from "@/src/app/font";
import { bannerList } from "@/src/api/bannerApi";
import Link from "next/link";

const Banner = () => {
  const swiperRef = useRef<SwiperClass | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 35 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: easeOut,
      },
    },
  };

  return (
    <section className="relative mt-[-98px] overflow-hidden bg-[#111]">
      <Swiper
        modules={[Autoplay, Pagination]}
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        }}
        loop={bannerList.length > 1}
        slidesPerView={1}
        speed={1100}
        pagination={{
          clickable: true,
          el: ".banner-pagination",
          renderBullet: (index, className) =>
            `<span class="${className}"></span>`,
        }}
        className="banner-swiper h-[650px] sm:h-[680px] lg:h-[760px] xl:h-[800px]"
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
        }}
        onSlideChange={(swiper) => {
          setActiveIndex(swiper.realIndex);
        }}
      >
        {bannerList.map((banner, index) => (
          <SwiperSlide key={banner.id}>
            <div className="relative h-full w-full overflow-hidden bg-[#181818]">

              {/* Background Image */}
              <motion.div
                initial={{ scale: 1.12 }}
                animate={{
                  scale: activeIndex === index ? 1 : 1.08,
                }}
                transition={{
                  duration: 6,
                  ease: easeInOut,
                }}
                className="absolute inset-0"
              >
                <div
                  className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                  style={{
                    backgroundImage: `url(${banner.image.src})`,
                  }}
                />
              </motion.div>

              {/* Image Overlay */}
              <div className="absolute inset-0 bg-black/30" />

              <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/35 to-transparent" />

              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/10" />

              {/* Content */}
              <div className="Container relative z-10 h-full flex items-end pb-28 md:pb-32 lg:pb-36">

                <AnimatePresence mode="wait">
                  {activeIndex === index && (
                    <motion.div
                      key={banner.id}
                      variants={containerVariants}
                      initial="hidden"
                      animate="visible"
                      exit={{
                        opacity: 0,
                        y: -20,
                        transition: { duration: 0.3 },
                      }}
                      className="max-w-3xl text-white"
                    >
                      {/* Top Label */}
                      <motion.div
                        variants={itemVariants}
                        className="flex items-center gap-3 mb-5"
                      >
                        <span className="w-9 h-[1px] bg-white" />

                        <span className="text-[10px] md:text-xs tracking-[0.35em] uppercase font-medium text-white/80">
                          Contemporary Collection
                        </span>
                      </motion.div>

                      {/* Main Heading */}
                      <motion.h2
                        variants={itemVariants}
                        className={`${archivoa.className} line-clamp-2 text-4xl sm:text-5xl md:text-6xl lg:text-[76px] xl:text-[88px] leading-[1.08] font-medium capitalize tracking-tight`}
                      >
                        {banner.title}
                      </motion.h2>

                      {/* Description */}
                      <motion.p
                        variants={itemVariants}
                        className="text-sm md:text-base text-white/75 leading-7 mt-5 max-w-xl"
                      >
                        {banner.description}
                      </motion.p>

                      {/* CTA */}
                      <motion.div
                        variants={itemVariants}
                        className="mt-8"
                      >
                        <Link
                          href="/shop"
                          className="group inline-flex items-center gap-5 bg-white text-black pl-6 pr-2 py-2 rounded-full hover:bg-secondary hover:text-white transition-all duration-500"
                        >
                          <span className="text-xs font-semibold tracking-[0.15em] uppercase">
                            Explore Collection
                          </span>

                          <span className="size-10 rounded-full bg-black text-white flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all duration-500">
                            <ArrowUpRight
                              size={19}
                              className="group-hover:rotate-45 transition-transform duration-300"
                            />
                          </span>
                        </Link>
                      </motion.div>

                      {/* Bottom Caption */}
                      <motion.div
                        variants={itemVariants}
                        className="mt-12 flex items-center gap-3 text-[10px] tracking-[0.25em] uppercase text-white/50"
                      >
                        <span>Discover Your Style</span>
                        <span className="w-10 h-[1px] bg-white/40" />
                        <span>New Arrivals</span>
                      </motion.div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Vertical Side Text */}
              <div className="hidden lg:block absolute right-10 top-1/2 -translate-y-1/2 z-10">
                <p
                  className="text-[10px] text-white/50 tracking-[0.35em] uppercase"
                  style={{ writingMode: "vertical-rl" }}
                >
                  Style Is A Statement
                </p>
              </div>
            </div>
          </SwiperSlide>
        ))}

        {/* Slider Controls */}
        <div className="absolute bottom-7 md:bottom-10 left-0 right-0 z-20 Container">
          <div className="flex items-center justify-between">

            {/* Pagination */}
            <div className="flex items-center gap-4">
              <span className="text-white text-sm font-medium tabular-nums">
                {String(activeIndex + 1).padStart(2, "0")}
              </span>

              <div className="banner-pagination flex items-center gap-2" />

              <span className="text-white/40 text-sm tabular-nums">
                {String(bannerList.length).padStart(2, "0")}
              </span>
            </div>

            {/* Navigation */}
            {bannerList.length > 1 && (
              <div className="flex items-center gap-2">
                <button
                  onClick={() => swiperRef.current?.slidePrev()}
                  aria-label="Previous slide"
                  className="size-10 md:size-11 rounded-full border border-white/30 text-white flex items-center justify-center hover:bg-white hover:text-black transition-all duration-300"
                >
                  <ChevronLeft size={19} />
                </button>

                <button
                  onClick={() => swiperRef.current?.slideNext()}
                  aria-label="Next slide"
                  className="size-10 md:size-11 rounded-full border border-white/30 text-white flex items-center justify-center hover:bg-white hover:text-black transition-all duration-300"
                >
                  <ChevronRight size={19} />
                </button>
              </div>
            )}
          </div>
        </div>
      </Swiper>

      {/* Custom Pagination Styling */}
      <style jsx global>{`
        .banner-pagination .swiper-pagination-bullet {
          width: 22px;
          height: 2px;
          border-radius: 0;
          background: rgba(255, 255, 255, 0.45);
          opacity: 1;
          margin: 0 !important;
          transition: all 0.4s ease;
        }

        .banner-pagination .swiper-pagination-bullet-active {
          width: 48px;
          background: white;
        }
      `}</style>
    </section>
  );
};

export default Banner;

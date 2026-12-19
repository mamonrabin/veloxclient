"use client";
import Image from "next/image";
import React, { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";

import "swiper/css";
import "swiper/css/pagination";

interface CardSliderProps {
  thumbelImage: string | import("next/image").StaticImageData;
  images?: string[] | import("next/image").StaticImageData[];
}

const CardSlider = ({ thumbelImage, images = [] }: CardSliderProps) => {
  const swiperRef = useRef<SwiperType>(null);
  const allImages = [thumbelImage, ...images];

  return (
    <div
      className="relative w-full cursor-pointer"
      onMouseEnter={() => swiperRef.current?.autoplay?.start()}
      onMouseLeave={() => swiperRef.current?.autoplay?.stop()}
    >
      <Swiper
        modules={[Pagination, Autoplay]}
        autoplay={{
          delay: 800,
          disableOnInteraction: false,
        }}
        slidesPerView={1}
        loop={true}
        pagination={{ clickable: true }}
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
          // ⛔ Stop autoplay initially
          swiper.autoplay.stop();
        }}
      >
        {allImages?.slice(0, 3).map((image, index) => (
          <SwiperSlide key={index}>
            <Image
              className="w-full hover:scale-105 duration-300"
              src={image}
              alt={`image-${index}`}
              width={600}
              height={400}
            />
          </SwiperSlide>
        ))}

        <div className="swiper-pagination absolute bottom-15 translate-x-[-50%] flex z-20"></div>
      </Swiper>

      <style>
        {`
          .swiper-pagination-bullet {
            width: 16px;
            height: 2px;
            background: #ffffff33;
            opacity: 1;
            border-radius: 0%;
            transition: all 0.3s ease;
          }
          
          .swiper-pagination-bullet-active {
            background: #fff;
            width: 16px;
            height: 2px;
          }
        `}
      </style>
    </div>
  );
};

export default CardSlider;


"use client";

import React from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

import thumbelImage from "@/src/assets/products/p1.webp";
import thumbe01 from "@/src/assets/products/p10.webp";
import thumbe02 from "@/src/assets/products/p11.webp";
import thumbe03 from "@/src/assets/products/p15.webp";
import thumbe04 from "@/src/assets/products/p2.webp";

const allImages = [
  thumbelImage,
  thumbe01,
  thumbe02,
  thumbe03,
  thumbe04,
];

const QuickImageGallery = () => {
  return (
    <div className="w-full min-w-0">
      <div className="group relative w-full overflow-hidden bg-[#f7f7f5]">
        <Swiper
          modules={[Pagination]}
          slidesPerView={1}
          spaceBetween={0}
          pagination={{
            clickable: true,
            dynamicBullets: false,
          }}
          loop={allImages.length > 1}
          speed={500}
          grabCursor
          watchOverflow
          className="quick-view-gallery"
        >
          {allImages.map((img, index) => (
            <SwiperSlide key={index}>
              <div className="relative aspect-square w-full overflow-hidden bg-[#f7f7f5] p-3 sm:p-5 md:p-6 lg:p-7">
                <div className="relative h-full w-full overflow-hidden">
                  <Image
                    src={img}
                    alt={`Product image ${index + 1}`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 600px"
                    className="object-contain transition-transform duration-700 ease-out sm:group-hover:scale-[1.03]"
                    priority={index === 0}
                  />
                </div>

                {/* Image Counter */}
                <div className="absolute bottom-4 left-4 z-10 rounded-full border border-white/70 bg-white/85 px-3 py-1.5 text-[10px] font-medium tracking-wider text-gray-600 shadow-sm backdrop-blur-md sm:bottom-5 sm:left-5">
                  {String(index + 1).padStart(2, "0")} /{" "}
                  {String(allImages.length).padStart(2, "0")}
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Swiper Pagination */}
      <style jsx global>{`
        .quick-view-gallery {
          width: 100%;
          overflow: hidden;
        }

        .quick-view-gallery .swiper-pagination {
          bottom: 17px !important;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 5px;
        }

        .quick-view-gallery .swiper-pagination-bullet {
          width: 6px;
          height: 6px;
          margin: 0 !important;
          border-radius: 20px;
          background: #999;
          opacity: 0.4;
          transition: all 0.3s ease;
        }

        .quick-view-gallery .swiper-pagination-bullet-active {
          width: 20px;
          background: #262629;
          opacity: 1;
        }

        @media (max-width: 640px) {
          .quick-view-gallery .swiper-pagination {
            bottom: 12px !important;
          }
        }
      `}</style>
    </div>
  );
};

export default QuickImageGallery;

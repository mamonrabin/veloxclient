"use client"

import { productList } from "@/src/api/productsApi";
import ProductCard from "../card/ProductCard";
import { useWindowSize } from "@/src/hooks/useWindowSize";
import { useRef } from "react";
import { SlArrowLeft, SlArrowRight } from "react-icons/sl";
import { Swiper, SwiperClass, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
const ReletiveProducts = () => {
  const windowWidth = useWindowSize();
  const swiperRef = useRef<SwiperClass | null>(null);

  const showCustomArrows =
    (windowWidth >= 1024 && productList?.length > 4) ||
    (windowWidth < 1024 && productList?.length > 3);
  return (
    <div className="mt-16">
      <h2 className="text-center text-xl font-medium uppercase">
        You may also like
      </h2>

      <div className="relative mt-6">
        {/* Custom Arrows */}
        {showCustomArrows && (
          <>
            <div className="absolute  md:top-[42%] md:left-8 right-8 z-10 -translate-y-1/2">
              <button
                onClick={() => swiperRef.current?.slidePrev()}
                className="cursor-pointer md:w-10 w-7 md:h-10 h-7 md:rounded-full rounded  md:hover:bg-white hover:bg-primary md:hover:text-secondary hover:text-white duration-300 md:text-white/40 text-secondary/40  border md:border-white/40 border-secondary/40 flex items-center justify-center"
              >
                <SlArrowLeft size={16} />
              </button>
            </div>

            <div className="absolute  md:top-[42%] md:right-8 right-0 z-10 -translate-y-1/2">
              <button
                onClick={() => swiperRef.current?.slideNext()}
                className="cursor-pointer md:w-10 w-7 md:h-10 h-7 md:rounded-full rounded  md:hover:bg-white hover:bg-primary md:hover:text-secondary hover:text-white duration-300 md:text-white/40 text-secondary/40  border md:border-white/40 border-secondary/40 flex items-center justify-center"
              >
                <SlArrowRight size={16} />
              </button>
            </div>
          </>
        )}

        {/* Swiper */}
        <Swiper
          slidesPerView={2}
          loop={true}
          breakpoints={{
            640: { slidesPerView: 2 },
            768: { slidesPerView: 3 },
            1024: { slidesPerView: 4 },
          }}
          modules={[Navigation, Pagination]}
          autoplay={{ delay: 1500, disableOnInteraction: false }}
          speed={900}
          onSwiper={(swiper) => (swiperRef.current = swiper)}
        >
          {productList.map((product) => (
            <SwiperSlide key={product.id} className="cursor-grab md:mt-0 mt-6">
              <ProductCard product={product} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default ReletiveProducts;

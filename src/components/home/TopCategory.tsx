
"use client";

import { categoresiList } from "@/src/api/categoryApi";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

const TopCategory = () => {
  return (
    <section className="Container mt-14 md:mt-20">
      {/* Section Heading */}
      <div className="flex items-end justify-between border-b border-gray-200 pb-4">
        <div>
          <span className="text-[10px] md:text-xs font-semibold tracking-[0.25em] uppercase text-[#203B38]">
            Explore collections
          </span>
          <h2 className="text-2xl md:text-3xl font-bold mt-1 tracking-tight">
            Top Categories
          </h2>
        </div>

        <div className="flex items-center gap-4">
          <Link
            href="/shop"
            className="group flex items-center gap-1 text-xs md:text-sm font-semibold text-gray-600 hover:text-[#203B38] transition-colors"
          >
            View all
            <ArrowUpRight
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </Link>

          {/* Navigation */}
          <div className="hidden sm:flex items-center gap-2">
            <button className="category-prev flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 hover:bg-primary hover:text-white hover:border-primary transition-all">
              <ChevronLeft size={18} />
            </button>
            <button className="category-next flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 hover:bg-primary hover:text-white hover:border-primary transition-all">
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>

      {/* Category Slider */}
      <div className="mt-6">
        <Swiper
          modules={[Navigation, Autoplay]}
          navigation={{
            prevEl: ".category-prev",
            nextEl: ".category-next",
          }}
          autoplay={{
            delay: 3500,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          speed={700}
          loop={categoresiList.length > 5}
          spaceBetween={12}
          breakpoints={{
            0: {
              slidesPerView: 2,
              spaceBetween: 12,
            },
            480: {
              slidesPerView: 2,
              spaceBetween: 16,
            },
            640: {
              slidesPerView: 3,
              spaceBetween: 16,
            },
            1024: {
              slidesPerView: 4,
              spaceBetween: 20,
            },
            1280: {
              slidesPerView: 5,
              spaceBetween: 20,
            },
          }}
          className="!pb-2"
        >
          {categoresiList.map((category, index) => (
            <SwiperSlide key={category.id}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: (index % 5) * 0.08,
                  ease: "easeOut",
                }}
              >
                <Link
                  href="/shop"
                  className="group relative block overflow-hidden rounded-xl bg-gray-100"
                >
                  <div className="relative aspect-[4/5] overflow-hidden">
                    <Image
                      src={category.image}
                      alt={category.category}
                      fill
                      sizes="(max-width: 480px) 50vw, (max-width: 768px) 33vw, (max-width: 1280px) 25vw, 20vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                    />

                    {/* Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/5 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-100" />

                    {/* Number */}
                    <span className="absolute top-3 left-3 text-[10px] font-medium tracking-widest text-white/80">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    {/* Arrow */}
                    <div className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-md transition-all duration-300 group-hover:rotate-45 group-hover:bg-white group-hover:text-[#203B38]">
                      <ArrowUpRight size={16} />
                    </div>

                    {/* Category Title */}
                    <div className="absolute inset-x-0 bottom-0 p-3 md:p-5">
                      <div className="translate-y-2 transition-transform duration-500 group-hover:translate-y-0">
                        <span className="mb-1 block text-[9px] md:text-[10px] font-medium uppercase tracking-[0.2em] text-white/70">
                          Discover
                        </span>

                        <h3 className="text-sm md:text-lg font-bold uppercase tracking-wide text-white">
                          {category.category}
                        </h3>

                        <div className="mt-2 h-[2px] w-7 bg-white transition-all duration-500 group-hover:w-14" />
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default TopCategory;

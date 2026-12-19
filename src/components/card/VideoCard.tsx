
import Image from "next/image";
import React from "react";
import { Play, VolumeX } from "lucide-react";
import VideoQuickView from "./VideoQuickView";
import { TVideo } from "@/src/types";

interface VideoCardProps {
  video: TVideo;
}

const VideoCard: React.FC<VideoCardProps> = ({ video }) => {
  return (
    <div className="group relative isolate w-full overflow-hidden rounded-xl bg-[#293837] shadow-sm transition-all duration-500 hover:-translate-y-1 hover:shadow-xl sm:rounded-2xl">
      {/* Video */}
      <div className="relative aspect-[3/4] w-full overflow-hidden">
        <video
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          src={video.video}
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/80" />

        {/* Top Labels */}
        <div className="absolute left-2 top-2 flex items-center gap-2 sm:left-3 sm:top-3">
          <span className="flex items-center gap-1.5 rounded-full bg-white/95 px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider text-[#293837] shadow-sm sm:px-3 sm:py-1.5 sm:text-[10px]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#FF6B6B]" />
            Trending
          </span>
        </div>

        {/* Muted Icon */}
        <div className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full border border-white/30 bg-black/20 text-white backdrop-blur-md sm:right-3 sm:top-3 sm:h-8 sm:w-8">
          <VolumeX size={13} />
        </div>

        {/* Center Play Icon */}
        <div className="absolute left-1/2 top-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/50 bg-white/20 text-white opacity-0 backdrop-blur-md transition-all duration-300 group-hover:scale-110 group-hover:opacity-100 sm:h-11 sm:w-11">
          <Play size={15} fill="currentColor" />
        </div>

        {/* Bottom Content */}
        <div className="absolute inset-x-0 bottom-0 p-2.5 sm:p-3 md:p-4">
          <div className="mb-2 flex min-w-0 items-center gap-2 sm:mb-3 sm:gap-3">
            {/* Product Thumbnail */}
            <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-lg border border-white/50 bg-white p-0.5 shadow-lg sm:h-11 sm:w-11 md:h-12 md:w-12">
              <Image
                src={video.thumbelImage}
                alt={video.title}
                fill
                sizes="(max-width: 640px) 36px, 48px"
                className="rounded-md object-cover"
              />
            </div>

            {/* Product Info */}
            <div className="min-w-0 flex-1 text-white">
              <h2 className="line-clamp-1 text-xs font-semibold capitalize sm:text-sm">
                {video.title}
              </h2>
              <p className="mt-0.5 line-clamp-1 text-[10px] font-medium text-white/75 sm:mt-1 sm:text-xs">
                Discover this look
              </p>
            </div>

            {/* Price */}
            <div className="shrink-0 rounded-lg border border-white/20 bg-white/15 px-2 py-1.5 text-white backdrop-blur-md sm:px-2.5 sm:py-2">
              <p className="text-[8px] uppercase tracking-wider text-white/70 sm:text-[9px]">
                Price
              </p>
              <p className="text-[10px] font-bold sm:text-xs">
                ৳{video.price}
              </p>
            </div>
          </div>

          {/* Quick View */}
          <div className="relative z-10 [&_button]:w-full [&_button]:py-2 [&_button]:text-[10px] sm:[&_button]:py-2.5 sm:[&_button]:text-xs">
            <VideoQuickView />
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoCard;

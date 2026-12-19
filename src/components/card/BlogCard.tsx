
import { ArrowUpRight, Clock3 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";

import { TBlog } from "@/src/types";

interface BlogCardProps {
  blog: TBlog;
}

const BlogCard: React.FC<BlogCardProps> = ({ blog }) => {
  return (
    <article className="group relative">
      {/* Image */}
      <Link
        href={`/blog/${blog.id}`}
        className="relative block aspect-[1.15/1] overflow-hidden rounded-2xl bg-[#E9EFEC]"
      >
        <Image
          src={blog.image}
          alt={blog.title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-[#203B39]/30 to-transparent opacity-60" />

        {/* Category */}
        <span className="absolute left-5 top-5 rounded-full bg-white/95 px-4 py-2 text-[10px] font-bold uppercase tracking-[1.5px] text-[#203B39] shadow-lg shadow-black/5 backdrop-blur">
          {blog.category}
        </span>

        {/* Floating arrow */}
        <span className="absolute bottom-5 right-5 flex h-12 w-12 items-center justify-center rounded-full bg-[#203B39] text-white shadow-xl transition-all duration-300 group-hover:rotate-45 group-hover:bg-white group-hover:text-[#203B39]">
          <ArrowUpRight size={22} />
        </span>
      </Link>

      {/* Content Panel */}
      <div className="relative -mt-9 mx-3 rounded-xl border border-gray-100 bg-white p-5 shadow-[0_8px_35px_rgba(32,59,57,0.07)] transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-[0_14px_40px_rgba(32,59,57,0.12)] sm:mx-4 sm:p-6">
        {/* Meta */}
        <div className="flex flex-wrap items-center gap-3 text-[10px] font-semibold uppercase tracking-[1.2px] text-gray-400">
          <span>{blog.date}</span>
          <span className="h-1 w-1 rounded-full bg-[#A4B8AE]" />
          <span className="flex items-center gap-1">
            <Clock3 size={12} />
            Journal
          </span>
        </div>

        {/* Title */}
        <Link href={`/blog/${blog.id}`}>
          <h3 className="mt-4 line-clamp-2 text-lg font-bold leading-snug tracking-tight text-[#203B39] transition-colors duration-300 group-hover:text-[#78968A] sm:text-xl">
            {blog.title}
          </h3>
        </Link>

        {/* Description */}
        <p className="mt-3 line-clamp-2 text-sm leading-6 text-gray-500">
          {blog.text}
        </p>

        {/* Author & Read More */}
        <div className="mt-5 flex items-center justify-between border-t border-gray-100 pt-4">
          <div className="flex min-w-0 items-center gap-2.5">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#E9EFEC] text-xs font-bold text-[#203B39]">
              {blog.author?.charAt(0)}
            </div>
            <span className="truncate text-xs font-semibold text-[#203B39]">
              {blog.author}
            </span>
          </div>

          <span className="inline-flex shrink-0 items-center gap-1.5 text-[10px] font-bold uppercase tracking-[1.2px] text-[#203B39]">
            Read More
            <ArrowUpRight
              size={14}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </span>
        </div>
      </div>
    </article>
  );
};

export default BlogCard;


import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, CalendarDays, Clock3 } from "lucide-react";

import blogImage from "@/src/assets/blogs/card-img-1.png";

const Page = () => {
  return (
    <main className="min-h-screen bg-white">
      <article className="Container mx-auto max-w-5xl py-8 sm:py-12">
        {/* Back Link */}
        <Link
          href="/blog"
          className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-[#203B39] transition hover:gap-3"
        >
          <ArrowLeft size={16} />
          Back to Journal
        </Link>

        {/* Article Header */}
        <header className="mb-8">
          <span className="inline-block rounded-full bg-[#203B39]/5 px-4 py-2 text-[10px] font-bold uppercase tracking-[1.5px] text-[#203B39]">
            Fashion & Lifestyle
          </span>

          <h1 className="mt-5 max-w-4xl text-3xl font-bold leading-tight tracking-tight text-[#203B39] sm:text-4xl lg:text-5xl">
            ZARGANZ: A Holistic E-Commerce Clothing Brand
          </h1>

          <div className="mt-6 flex flex-wrap items-center gap-5 text-xs text-gray-500">
            <span className="flex items-center gap-2">
              <CalendarDays size={15} className="text-[#78968A]" />
              November 21, 2026
            </span>

            <span className="flex items-center gap-2">
              <Clock3 size={15} className="text-[#78968A]" />
              5 min read
            </span>
          </div>
        </header>

        {/* Featured Image */}
        <div className="relative mb-10 aspect-[16/9] overflow-hidden rounded-xl bg-gray-100">
          <Image
            src={blogImage}
            alt="Zarganz clothing brand"
            fill
            priority
            sizes="(max-width: 768px) 100vw, 900px"
            className="object-cover"
          />
        </div>

        {/* Article Content */}
        <div className="mx-auto max-w-3xl">
          <div
            className="
              text-gray-600
              [&_h2]:mb-3 [&_h2]:mt-9 [&_h2]:text-xl [&_h2]:font-bold [&_h2]:tracking-tight [&_h2]:text-[#203B39]
              [&_p]:mb-5 [&_p]:text-sm [&_p]:leading-8
              sm:[&_p]:text-[15px]
              [&_strong]:font-semibold [&_strong]:text-[#203B39]
            "
          >
            <p>
              In the dynamic world of e-commerce, <strong>ZARGANZ</strong>{" "}
              stands out as a comprehensive clothing brand, seamlessly
              blending online convenience with tangible in-person experiences.
              Operating through a user-friendly website and a mobile
              application, ZARGANZ caters to a diverse audience with an
              extensive range of clothing items.
            </p>

            <h2>E-Commerce Excellence</h2>
            <p>
              At the core of ZARGANZ&lsquo;s success is its robust e-commerce
              platform. The website and app serve as virtual storefronts,
              showcasing the latest trends alongside timeless classics.
              Customers can effortlessly navigate various categories, from
              casual wear to formal attire, using convenient filtering options
              for size, color, and style. Its user-friendly interface and secure
              payment gateways ensure a smooth shopping experience.
            </p>

            <h2>Immersive Experience Zones Across Multiple Outlets</h2>
            <p>
              Expanding beyond the digital space, ZARGANZ now operates 8
              physical outlets known as Experience Zones. These outlets offer
              customers the opportunity to personally assess the quality and
              craftsmanship of products across various locations. Customers
              can touch, feel, and try on items before purchasing.
            </p>

            <h2>In-House Production</h2>
            <p>
              A distinctive feature of ZARGANZ is its vertical integration
              model, with the brand owning and operating its production
              facility. This approach guarantees strict quality control and
              meticulous oversight throughout the manufacturing process—from
              sourcing raw materials to final stitching.
            </p>

            <h2>Diverse Order Channels</h2>
            <p>
              Understanding diverse customer needs, ZARGANZ efficiently
              handles various order types—from individual retail purchases and
              bulk orders for special events to corporate orders for branded
              merchandise. These streamlined processes highlight its
              versatility as a comprehensive clothing destination.
            </p>
          </div>

          {/* Article Footer */}
          <div className="mt-10 border-t border-gray-100 pt-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                  Category
                </p>
                <p className="mt-1 text-sm font-semibold text-[#203B39]">
                  Fashion & Lifestyle
                </p>
              </div>

              <Link
                href="/blog"
                className="inline-flex items-center gap-2 rounded-lg bg-[#203B39] px-5 py-3 text-xs font-semibold text-white transition hover:bg-[#365B55]"
              >
                Explore More Articles
                <ArrowLeft size={15} className="rotate-180" />
              </Link>
            </div>
          </div>
        </div>
      </article>
    </main>
  );
};

export default Page;

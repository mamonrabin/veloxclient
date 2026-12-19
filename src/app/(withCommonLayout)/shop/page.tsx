
import { productList } from "@/src/api/productsApi";
import ProductCard from "@/src/components/card/ProductCard";
import ShopResponsiveBar from "@/src/components/shop/ShopResponsiveBar";
import SortShop from "@/src/components/shop/SortShop";
import { ArrowRight } from "lucide-react";

const categories = [
  "All",
  "T-Shirts",
  "Pants",
  "Shoes",
  "Panjabi",
  "Belts & Bags",
  "Shorts & Underwears",
];

const Page = () => {
  return (
    <main className="Container w-full min-w-0 pt-4 pb-12 sm:pt-6 sm:pb-16 md:pt-8">
      {/* Categories */}
      <div className="flex min-w-0 items-center justify-between gap-3">
        <nav className="flex min-w-0 flex-1 items-center gap-2 overflow-x-auto whitespace-nowrap hide-scrollbar">
          {categories.map((category, index) => (
            <button
              key={category}
              className={`shrink-0 rounded-full px-3 py-2 text-[10px] uppercase tracking-wider transition-all duration-300 sm:px-4 sm:py-2.5 sm:text-xs ${
                index === 0
                  ? "bg-black text-white"
                  : "border border-gray-200 text-gray-500 hover:border-black hover:text-black"
              }`}
            >
              {category}
            </button>
          ))}
        </nav>

        <span className="hidden shrink-0 items-center gap-2 text-xs text-gray-400 lg:flex">
          <span className="h-1.5 w-1.5 rounded-full bg-secondary" />
          {productList.length} Products
        </span>
      </div>

      {/* Filter and sort toolbar */}
      <div className="mt-5 mb-4 flex items-center justify-between gap-2 border-y border-gray-100 py-3 sm:mt-7 sm:mb-5 sm:py-3.5">
        <div className="min-w-0">
          <ShopResponsiveBar />
        </div>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <SortShop />
        </div>
      </div>

      {/* Products */}
      {productList.length > 0 ? (
        <div className="grid min-w-0 grid-cols-2 gap-x-2 gap-y-4 md:grid-cols-3  lg:grid-cols-4">
          {productList.map((product) => (
            <div key={product.id} className="min-w-0">
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      ) : (
        <div className="flex min-h-[280px] flex-col items-center justify-center px-4 text-center sm:min-h-[350px]">
          <p className="text-xs font-medium tracking-[2px] text-gray-400 sm:text-sm">
            NOTHING HERE YET
          </p>
          <p className="mt-2 text-xs text-gray-400">
            New arrivals are coming soon.
          </p>
        </div>
      )}

      {/* Explore more */}
      {/* {productList.length > 0 && (
        <div className="mt-10 flex justify-center sm:mt-14">
          <button className="group flex items-center gap-2 border-b border-black pb-2 text-[10px] font-semibold uppercase tracking-[2px] text-black transition-colors hover:border-secondary hover:text-secondary sm:gap-3 sm:text-[11px]">
            Explore More
            <ArrowRight
              size={14}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </button>
        </div>
      )} */}
    </main>
  );
};

export default Page;

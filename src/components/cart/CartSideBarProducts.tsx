
"use client";

import { cartList } from "@/src/api/cartApi";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { TbShoppingCartOff } from "react-icons/tb";
import { LuTrash2, LuArrowRight, LuShieldCheck } from "react-icons/lu";

import AddBtn from "./AddBtn";

interface CartSideBarProductsProps {
  closeSidebar: () => void;
}

const CartSideBarProducts = ({
  closeSidebar,
}: CartSideBarProductsProps) => {
  const isEmpty = cartList.length === 0;

  const subtotal = cartList.reduce(
    (total, item) => total + item.price * item.quintity,
    0
  );

  const formatPrice = (price: number) =>
    `৳${price.toLocaleString("en-BD")}`;

  return (
    <div className="flex h-full flex-col px-5 py-5">
      <AnimatePresence mode="wait">
        {/* Empty Cart */}
        {isEmpty ? (
          <motion.div
            key="empty"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="flex min-h-[65vh] flex-col items-center justify-center text-center"
          >
            <div className="relative mb-6 flex size-28 items-center justify-center rounded-full bg-[#1C3533]/5">
              <div className="absolute inset-2 rounded-full border border-dashed border-[#1C3533]/20" />

              <TbShoppingCartOff
                size={48}
                strokeWidth={1.2}
                className="text-[#1C3533]"
              />
            </div>

            <h3 className="text-lg font-semibold text-[#252525]">
              Your cart is empty
            </h3>

            <p className="mt-2 max-w-[240px] text-xs leading-6 text-gray-400">
              Looks like you havent added anything to your bag yet.
              Discover something you ll love.
            </p>

            <Link
              href="/shop"
              onClick={closeSidebar}
              className="group mt-7 inline-flex items-center gap-3 rounded-sm bg-[#1C3533] px-7 py-3 text-[11px] font-medium uppercase tracking-[0.15em] text-white transition-all duration-300 hover:bg-[#294743]"
            >
              Start Shopping
              <LuArrowRight
                size={15}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </motion.div>
        ) : (
          <motion.div
            key="products"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="flex h-full flex-col"
          >
            {/* Items Count */}
            {/* <div className="mb-4 flex items-center justify-between">
              <p className="text-[11px] font-medium uppercase tracking-wider text-gray-500">
                Your Items
              </p>

              <span className="rounded-full bg-[#1C3533]/5 px-3 py-1 text-[10px] font-semibold text-[#1C3533]">
                {cartList.length} Items
              </span>
            </div> */}

            {/* Product List */}
            <div className="max-h-[calc(100dvh-290px)] space-y-3 overflow-y-auto pr-1">
              {cartList.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.07, duration: 0.3 }}
                  className="group flex gap-3 rounded-lg border border-gray-100 bg-white p-3 transition-all duration-300 hover:border-[#1C3533]/20 hover:shadow-[0_5px_20px_rgba(0,0,0,0.04)]"
                >
                  {/* Product Image */}
                  <div className="relative h-[100px] w-[85px] shrink-0 overflow-hidden rounded-md bg-gray-50">
                    <Image
                      src={item.thumbelImage.src}
                      alt={item.title}
                      fill
                      sizes="85px"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  {/* Product Details */}
                  <div className="flex min-w-0 flex-1 flex-col justify-between py-0.5">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="line-clamp-1 text-[13px] font-semibold text-[#252525]">
                          {item.title}
                        </h3>

                        <span className="shrink-0 text-[12px] font-semibold text-[#1C3533]">
                          {formatPrice(item.price * item.quintity)}
                        </span>
                      </div>

                      <p className="mt-1 text-[11px] text-gray-400">
                        Size: <span className="text-gray-600">{item.size}</span>
                      </p>

                      <p className="mt-0.5 text-[11px] text-gray-400">
                        Unit price: {formatPrice(item.price)}
                      </p>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <AddBtn
                        addcartBtn={false}
                        counterStyle="w-[82px] py-1 rounded-md border-gray-200"
                      />

                      <div
                        title="Remove item"
                        className="flex size-8 items-center justify-center rounded-md bg-red-50 text-red-400 transition-all duration-300 hover:bg-red-500 hover:text-white"
                      >
                        <LuTrash2 size={15} />
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

           
            
{/* Order Summary */}
<div className="mt-auto border-t border-gray-100 pt-3">
  <div className="mb-3 space-y-1.5">
    <div className="flex items-center justify-between text-xs text-gray-500">
      <span>Subtotal</span>
      <span className="font-medium text-[#252525]">
        {formatPrice(subtotal)}
      </span>
    </div>

    <div className="flex items-center justify-between text-xs text-gray-500">
      <span>Shipping</span>
      <span className="text-[10px] font-medium text-[#1C3533]">
        Calculated at checkout
      </span>
    </div>

    <div className="flex items-center justify-between border-t border-dashed border-gray-200 pt-2">
      <span className="text-sm font-semibold text-[#252525]">
        Estimated Total
      </span>
      <span className="text-base font-bold text-[#1C3533]">
        {formatPrice(subtotal)}
      </span>
    </div>
  </div>

  {/* Action Buttons */}
  <div className="space-y-2">
    <Link
      href="/checkout"
      onClick={closeSidebar}
      className="group flex w-full items-center justify-center gap-3 rounded-sm bg-[#1C3533] py-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-white transition-all duration-300 hover:bg-[#294743]"
    >
      Checkout
      <LuArrowRight
        size={14}
        className="transition-transform duration-300 group-hover:translate-x-1"
      />
    </Link>

    <Link
      href="/cart"
      onClick={closeSidebar}
      className="flex w-full items-center justify-center rounded-sm border border-gray-200 py-2 text-[10px] font-semibold uppercase tracking-[0.15em] text-[#252525] transition-all duration-300 hover:border-[#1C3533] hover:text-[#1C3533]"
    >
      View Shopping Cart
    </Link>
  </div>

</div>

          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default CartSideBarProducts;

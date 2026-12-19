
"use client";

import React, { useState } from "react";
import { cartList as initialCartList } from "@/src/api/cartApi";
import {
  FilePenLine,
  Trash2,
  ShoppingBag,
  ShieldCheck,
  Tag,
  Truck,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";

const CheckoutProducts = () => {
  const [cartItems, setCartItems] = useState(initialCartList);

  const handleRemove = (id: number) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const formatPrice = (price: number) =>
    `৳${price.toLocaleString("en-BD")}`;

  const subTotal = cartItems.reduce(
    (total, item) => total + item.price * item.quintity,
    0
  );

  const shipping = cartItems.length > 0 ? 70 : 0;
  const discount = cartItems.length > 0 ? 120 : 0;
  const totalCost = subTotal + shipping - discount;

  return (
    <div className="sticky top-8 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-[0_4px_25px_rgba(0,0,0,0.035)]">

      {/* Header */}
      <div className="flex items-center justify-between border-b border-gray-100 px-5 py-5 sm:px-6">
        <div className="flex items-center gap-3">
          <div className="flex size-10 items-center justify-center rounded-lg bg-[#1C3533]/5 text-[#1C3533]">
            <ShoppingBag size={19} strokeWidth={1.6} />
          </div>

          <div>
            <h2 className="text-sm font-semibold text-[#252525]">
              Order Summary
            </h2>
            <p className="mt-0.5 text-[10px] text-gray-400">
              {cartItems.length} items in your order
            </p>
          </div>
        </div>

        <Link
          href="/cart"
          className="group flex items-center gap-1.5 text-[11px] font-medium text-[#1C3533] transition-colors hover:text-[#50736E]"
        >
          <FilePenLine size={14} />
          <span>Edit Cart</span>
        </Link>
      </div>

      {/* Cart Items */}
      <div className="px-5 py-4 sm:px-6">
        <div className="max-h-[340px] space-y-4 overflow-y-auto pr-1">
          <AnimatePresence mode="popLayout">
            {cartItems.length > 0 ? (
              cartItems.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -15 }}
                  transition={{ duration: 0.25 }}
                  className="group flex gap-3"
                >
                  {/* Product Image */}
                  <div className="relative h-[90px] w-[76px] shrink-0 overflow-hidden rounded-lg bg-gray-100">
                    <Image
                      src={item.thumbelImage}
                      alt={item.title}
                      fill
                      sizes="76px"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />

                    <span className="absolute -right-0.5 -top-0.5 flex size-5 items-center justify-center rounded-full bg-[#1C3533] text-[10px] font-medium text-white shadow-sm">
                      {item.quintity}
                    </span>
                  </div>

                  {/* Product Details */}
                  <div className="flex min-w-0 flex-1 flex-col justify-between py-0.5">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="line-clamp-2 text-[12px] font-semibold leading-5 text-[#252525]">
                          {item.title}
                        </h3>

                        <span className="shrink-0 text-xs font-semibold text-[#1C3533]">
                          {formatPrice(item.price * item.quintity)}
                        </span>
                      </div>

                      <div className="mt-1.5 flex items-center gap-2 text-[10px] text-gray-400">
                        <span>
                          Size:{" "}
                          <span className="font-medium text-gray-600">
                            {item.size || "2XL"}
                          </span>
                        </span>

                        <span className="h-3 w-px bg-gray-200" />

                        <span>
                          Qty:{" "}
                          <span className="font-medium text-gray-600">
                            {item.quintity}
                          </span>
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-[10px] text-gray-400">
                        {formatPrice(item.price)} / item
                      </span>

                      <button
                        type="button"
                        onClick={() => handleRemove(item.id)}
                        aria-label={`Remove ${item.title}`}
                        title="Remove item"
                        className="flex size-7 items-center justify-center rounded-md text-gray-400 transition-all duration-300 hover:bg-red-50 hover:text-red-500"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex flex-col items-center py-10 text-center"
              >
                <ShoppingBag
                  size={32}
                  strokeWidth={1.2}
                  className="text-gray-300"
                />
                <p className="mt-3 text-sm font-medium text-[#252525]">
                  Your cart is empty
                </p>
                <p className="mt-1 text-xs text-gray-400">
                  Add products to continue checkout.
                </p>
                <Link
                  href="/shop"
                  className="mt-4 text-xs font-semibold uppercase tracking-wider text-[#1C3533] underline underline-offset-4"
                >
                  Continue Shopping
                </Link>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Price Summary */}
      <div className="border-t border-gray-100 bg-gray-50/60 px-5 py-4 sm:px-6">
        <div className="space-y-3">
          <div className="flex items-center justify-between text-xs">
            <span className="text-gray-500">Subtotal</span>
            <span className="font-medium text-[#252525]">
              {formatPrice(subTotal)}
            </span>
          </div>

          <div className="flex items-center justify-between text-xs">
            <span className="flex items-center gap-2 text-gray-500">
              <Truck size={14} />
              Shipping
            </span>
            <span className="font-medium text-[#252525]">
              {formatPrice(shipping)}
            </span>
          </div>

          <div className="flex items-center justify-between text-xs">
            <span className="flex items-center gap-2 text-gray-500">
              <Tag size={14} />
              Discount
            </span>
            <span className="font-medium text-emerald-700">
              -{formatPrice(discount)}
            </span>
          </div>
        </div>

        {/* Total */}
        <div className="mt-4 flex items-center justify-between border-t border-dashed border-gray-200 pt-4">
          <div>
            <p className="text-sm font-semibold text-[#252525]">
              Total Amount
            </p>
            <p className="mt-0.5 text-[10px] text-gray-400">
              Including shipping & discount
            </p>
          </div>

          <motion.p
            key={totalCost}
            initial={{ opacity: 0.5, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-xl font-bold tracking-tight text-[#1C3533]"
          >
            {formatPrice(totalCost)}
          </motion.p>
        </div>
      </div>

      {/* Bottom Note */}
      <div className="flex items-center justify-center gap-2 border-t border-gray-100 px-4 py-3">
        <ShieldCheck size={14} className="text-[#1C3533]" />
        <p className="text-[10px] text-gray-400">
          Your information is protected with secure checkout
        </p>
      </div>
    </div>
  );
};

export default CheckoutProducts;

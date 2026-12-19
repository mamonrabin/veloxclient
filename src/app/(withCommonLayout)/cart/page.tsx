
"use client";

import { useState } from "react";
import { cartList as initialCartList } from "@/src/api/cartApi";
import {
  Trash2,
  ShoppingBag,
  ArrowRight,
  ArrowLeft,
  Minus,
  Plus,
  ShieldCheck,
  Truck,
  PackageCheck,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

const Page = () => {
  const [cartList, setCartList] = useState(initialCartList);

  const handleRemove = (id: number) => {
    setCartList((prev) => prev.filter((item) => item.id !== id));
  };

  const handleQuantity = (id: number, change: number) => {
    setCartList((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              quintity: Math.max(1, item.quintity + change),
            }
          : item
      )
    );
  };

  const subtotal = cartList.reduce(
    (total, item) => total + Number(item.price) * item.quintity,
    0
  );

  const formatPrice = (price: number) =>
    `৳ ${price.toLocaleString("en-BD")}`;

  return (
    <div className="min-h-screen bg-[#FAFAFA]">
      <div className="Container mx-auto w-full xl:px-40 lg:px-15 md:px-20 px-4 py-8 md:py-12">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col items-center mb-9"
        >
          <div className="flex items-center gap-2 text-secondary mb-3">
            <ShoppingBag size={19} />
            <span className="text-xs font-semibold tracking-[0.2em] uppercase">
              Shopping Bag
            </span>
          </div>

          <h1 className="text-2xl md:text-3xl font-semibold tracking-tight text-gray-900">
            Your Cart
          </h1>

          <p className="text-xs text-gray-400 mt-2">
            Review your selected items before checkout.
          </p>

          <div className="w-12 h-[2px] bg-secondary mt-4 rounded-full" />
        </motion.div>

        {cartList.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 items-start">

            {/* Cart Products */}
            <div className="lg:col-span-2">
              {/* Desktop Heading */}
              <div className="hidden md:grid grid-cols-12 gap-3 px-5 py-4 text-[11px] uppercase tracking-wider font-semibold text-gray-400 border-b border-gray-200">
                <div className="col-span-5">Product</div>
                <div className="col-span-2">Price</div>
                <div className="col-span-2">Quantity</div>
                <div className="col-span-2 text-right">Subtotal</div>
                <div className="col-span-1" />
              </div>

              <div className="flex flex-col gap-3 mt-3">
                <AnimatePresence mode="popLayout">
                  {cartList.map((cart) => (
                    <motion.div
                      key={cart.id}
                      layout
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{
                        opacity: 0,
                        x: -30,
                        scale: 0.95,
                      }}
                      transition={{ duration: 0.3 }}
                      className="bg-white border border-gray-100 rounded-xl p-3 md:p-4 shadow-sm hover:shadow-md transition-shadow duration-300"
                    >
                      <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">

                        {/* Product */}
                        <div className="md:col-span-5 flex items-center gap-3 min-w-0">
                          <div className="relative size-[82px] md:size-[90px] shrink-0 bg-gray-50 rounded-lg overflow-hidden">
                            <Image
                              src={cart.thumbelImage}
                              alt={cart.title}
                              fill
                              sizes="90px"
                              className="object-cover hover:scale-110 transition-transform duration-500"
                            />
                          </div>

                          <div className="min-w-0">
                            <h3 className="text-sm font-semibold text-gray-800 line-clamp-2">
                              {cart.title}
                            </h3>

                            <p className="text-[11px] text-gray-400 mt-2">
                              Size:{" "}
                              <span className="text-gray-700 font-medium">
                                {cart.size || "N/A"}
                              </span>
                            </p>

                            <p className="md:hidden text-xs text-secondary font-semibold mt-1">
                              {formatPrice(Number(cart.price))}
                            </p>
                          </div>
                        </div>

                        {/* Price */}
                        <div className="hidden md:block md:col-span-2">
                          <p className="text-sm text-gray-700 font-medium">
                            {formatPrice(Number(cart.price))}
                          </p>
                        </div>

                        {/* Quantity */}
                        <div className="md:col-span-2 flex items-center justify-between md:justify-start">
                          <span className="md:hidden text-xs text-gray-400">
                            Quantity
                          </span>

                          <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden">
                            <button
                              type="button"
                              onClick={() =>
                                handleQuantity(cart.id, -1)
                              }
                              disabled={cart.quintity <= 1}
                              className="size-8 flex items-center justify-center text-gray-500 hover:bg-gray-100 disabled:opacity-30 transition-colors"
                              aria-label="Decrease quantity"
                            >
                              <Minus size={13} />
                            </button>

                            <span className="w-8 text-center text-xs font-semibold text-gray-800">
                              {cart.quintity}
                            </span>

                            <button
                              type="button"
                              onClick={() =>
                                handleQuantity(cart.id, 1)
                              }
                              className="size-8 flex items-center justify-center text-gray-500 hover:bg-gray-100 transition-colors"
                              aria-label="Increase quantity"
                            >
                              <Plus size={13} />
                            </button>
                          </div>
                        </div>

                        {/* Subtotal */}
                        <div className="md:col-span-2 flex items-center justify-between md:justify-end">
                          <span className="md:hidden text-xs text-gray-400">
                            Subtotal
                          </span>

                          <p className="text-sm font-semibold text-gray-900">
                            {formatPrice(
                              Number(cart.price) * cart.quintity
                            )}
                          </p>
                        </div>

                        {/* Remove */}
                        <div className="md:col-span-1 flex justify-end">
                          <button
                            type="button"
                            onClick={() => handleRemove(cart.id)}
                            aria-label={`Remove ${cart.title}`}
                            className="size-8 flex items-center justify-center rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 transition-all duration-300"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>

              {/* Continue Shopping */}
              <div className="mt-5">
                <Link
                  href="/shop"
                  className="inline-flex items-center gap-2 text-xs font-semibold text-gray-500 hover:text-secondary transition-colors"
                >
                  <ArrowLeft size={15} />
                  Continue Shopping
                </Link>
              </div>
            </div>

            {/* Order Summary */}
            <motion.div
              initial={{ opacity: 0, x: 25 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:sticky lg:top-24"
            >
              <div className="bg-white border border-gray-100 shadow-sm rounded-xl overflow-hidden">

                <div className="px-5 py-4 border-b border-gray-100">
                  <h2 className="text-base font-semibold text-gray-900">
                    Order Summary
                  </h2>
                  <p className="text-[11px] text-gray-400 mt-1">
                    {cartList.length} different product(s) in your bag
                  </p>
                </div>

                <div className="p-5">
                  <div className="flex justify-between text-sm text-gray-500 mb-4">
                    <span>Subtotal</span>
                    <span className="font-medium text-gray-800">
                      {formatPrice(subtotal)}
                    </span>
                  </div>

                  <div className="flex justify-between text-sm text-gray-500 mb-4">
                    <span>Shipping</span>
                    <span className="text-xs text-gray-400">
                      Calculated at checkout
                    </span>
                  </div>

                  <div className="border-t border-dashed border-gray-200 pt-4 mt-4">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-semibold text-gray-800">
                        Total Amount
                      </span>

                      <span className="text-xl font-bold text-secondary">
                        {formatPrice(subtotal)}
                      </span>
                    </div>
                  </div>

                  <Link
                    href="/checkout"
                    className="mt-6 w-full flex items-center justify-center gap-2 bg-secondary hover:bg-primary text-white py-3.5 px-4 rounded-lg text-sm font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-secondary/20 group"
                  >
                    Proceed To Checkout
                    <ArrowRight
                      size={17}
                      className="group-hover:translate-x-1 transition-transform"
                    />
                  </Link>

                  <div className="mt-5 flex items-center justify-center gap-2 text-[10px] text-gray-400">
                    <ShieldCheck size={15} />
                    Secure checkout experience
                  </div>
                </div>
              </div>

              {/* Benefits */}
              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="bg-white border border-gray-100 rounded-xl p-3 flex flex-col items-center text-center">
                  <Truck size={19} className="text-secondary mb-2" />
                  <p className="text-[11px] font-semibold text-gray-700">
                    Fast Delivery
                  </p>
                  <p className="text-[10px] text-gray-400 mt-1">
                    Across Bangladesh
                  </p>
                </div>

                <div className="bg-white border border-gray-100 rounded-xl p-3 flex flex-col items-center text-center">
                  <PackageCheck size={19} className="text-secondary mb-2" />
                  <p className="text-[11px] font-semibold text-gray-700">
                    Quality Products
                  </p>
                  <p className="text-[10px] text-gray-400 mt-1">
                    Shop with confidence
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        ) : (
          /* Empty Cart */
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white border border-gray-100 rounded-2xl shadow-sm py-16 px-5 text-center"
          >
            <div className="size-20 mx-auto rounded-full bg-secondary/10 flex items-center justify-center mb-5">
              <ShoppingBag size={32} className="text-secondary" />
            </div>

            <h2 className="text-xl font-semibold text-gray-900">
              Your Cart is Empty
            </h2>

            <p className="text-sm text-gray-400 mt-2">
              Looks like you haven&lsquo;t added anything to your cart yet.
            </p>

            <Link
              href="/shop"
              className="inline-flex items-center gap-2 mt-6 bg-secondary hover:bg-primary text-white rounded-lg px-6 py-3 text-sm font-semibold transition-all"
            >
              Explore Products
              <ArrowRight size={16} />
            </Link>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default Page;

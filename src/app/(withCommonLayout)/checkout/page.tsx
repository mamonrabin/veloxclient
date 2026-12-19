
"use client";

import CheckoutProducts from "@/src/components/checkout/CheckoutProducts";
import CheckoutForm from "@/src/form/CheckoutForm";
import { ChevronDown, ShoppingBag } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";

const Page = () => {
  const [showSummary, setShowSummary] = useState(false);

  return (
    <div className="min-h-screen bg-white">
      <div className="Container grid gap-7 lg:grid-cols-2 lg:gap-12 xl:gap-16 mt-6 pb-12">

        {/* Mobile Order Summary */}
        <div className="lg:hidden">
          <div className="overflow-hidden rounded-xl border border-gray-200 bg-gray-50/70">
            <button
              type="button"
              onClick={() => setShowSummary((prev) => !prev)}
              aria-expanded={showSummary}
              className="flex w-full items-center justify-between gap-4 px-4 py-4 text-left transition-colors hover:bg-gray-100/70"
            >
              <div className="flex items-center gap-3">
                <div className="flex size-9 items-center justify-center rounded-lg bg-[#1C3533]/5 text-[#1C3533]">
                  <ShoppingBag size={17} />
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#1C3533]">
                    Order Summary
                  </p>
                  <p className="mt-0.5 text-[10px] text-gray-400">
                    Review your order details
                  </p>
                </div>

                <ChevronDown
                  size={17}
                  className={`ml-1 text-gray-400 transition-transform duration-300 ${
                    showSummary ? "rotate-180" : ""
                  }`}
                />
              </div>

              <span className="text-base font-semibold text-[#1C3533]">
                TK. 1250
              </span>
            </button>

            <AnimatePresence initial={false}>
              {showSummary && (
                <motion.div
                  key="summary"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                  className="overflow-hidden"
                >
                  <div className="border-t border-gray-200 px-3 py-3">
                    <CheckoutProducts />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Checkout Form */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        >
          <CheckoutForm />
        </motion.div>

        {/* Desktop Order Summary */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1, ease: "easeOut" }}
          className="hidden lg:block"
        >
          <CheckoutProducts />
        </motion.div>
      </div>
    </div>
  );
};

export default Page;

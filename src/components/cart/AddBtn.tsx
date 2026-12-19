
/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { Minus, Plus, ShoppingBag, Zap } from "lucide-react";
import Link from "next/link";
import React, { useState } from "react";

interface AddBtnProps {
  product?: any;
  counterBtn?: boolean;
  addcartBtn?: boolean;
  buyBtn?: boolean;
  counterStyle?: string;
  counterMainStyle?: string;
  selectedColor?: string;
  selectedSize?: string;
  Quantity?: number;
}

const AddBtn: React.FC<AddBtnProps> = ({
  counterBtn = true,
  addcartBtn = true,
  buyBtn = false,
  counterStyle,
  counterMainStyle,
  Quantity,
}) => {
  const [count, setCount] = useState<number>(
    Quantity && Quantity > 0 ? Quantity : 1
  );

  const [isCartLoading] = useState(false);

  const handleIncrement = () => {
    setCount((prev) => prev + 1);
  };

  const handleDecrement = () => {
    setCount((prev) => Math.max(1, prev - 1));
  };

  return (
    <div className="w-full">
      <div
        className={`flex w-full items-stretch gap-3 ${counterMainStyle || ""}`}
      >
        {/* Quantity Selector */}
        {counterBtn && (
          <div
            className={`flex shrink-0 items-center justify-between gap-3 rounded-md border border-gray-200 bg-white px-3 transition-colors duration-300 hover:border-secondary/60 ${counterStyle || "h-11 min-w-[120px]"}`}
          >
            <button
              type="button"
              onClick={handleDecrement}
              disabled={count <= 1}
              aria-label="Decrease quantity"
              className="flex h-7 w-7 items-center justify-center rounded-full text-gray-500 transition-all duration-200 hover:bg-gray-100 hover:text-secondary disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Minus size={15} />
            </button>

            <span className="min-w-4 text-center text-sm font-semibold tabular-nums text-gray-900">
              {count}
            </span>

            <button
              type="button"
              onClick={handleIncrement}
              aria-label="Increase quantity"
              className="flex h-7 w-7 items-center justify-center rounded-full text-gray-500 transition-all duration-200 hover:bg-gray-100 hover:text-secondary"
            >
              <Plus size={15} />
            </button>
          </div>
        )}

        {/* Add to Cart */}
        {addcartBtn && (
          <button
            type="button"
            className="group flex min-h-11 flex-1 items-center justify-center gap-2 rounded-md bg-secondary px-4 py-2.5 text-white shadow-sm transition-all duration-300 hover:bg-primary hover:shadow-md active:scale-[0.98]"
          >
            <ShoppingBag
              size={16}
              strokeWidth={1.8}
              className="transition-transform duration-300 group-hover:-translate-y-0.5"
            />

            <span className="text-xs font-semibold uppercase tracking-[0.12em]">
              {isCartLoading ? "Cart Adding..." : "Add to Cart"}
            </span>
          </button>
        )}
      </div>

      {/* Buy Now */}
      {buyBtn && (
        <Link href="/checkout" className="mt-3 block w-full">
          <div className="group flex min-h-11 w-full items-center justify-center gap-2 rounded-md bg-primary px-4 py-2.5 text-white shadow-sm transition-all duration-300 hover:bg-secondary hover:shadow-md active:scale-[0.98]">
            <Zap
              size={16}
              strokeWidth={1.8}
              className="transition-transform duration-300 group-hover:scale-110"
            />

            <span className="text-xs font-semibold uppercase tracking-[0.12em]">
              Buy It Now
            </span>
          </div>
        </Link>
      )}
    </div>
  );
};

export default AddBtn;

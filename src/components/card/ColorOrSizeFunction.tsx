
"use client";

import { colorSizeList } from "@/src/api/colorSizeApi";
import React, { useState } from "react";
import { Check } from "lucide-react";

const ColorOrSizeFunction = () => {
  const uniqueColors = Array.from(
    new Map(colorSizeList.map((item) => [item.colorCode, item])).values()
  );

  const [selectedColor, setSelectedColor] = useState(uniqueColors[0] || null);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);

  const sizesForSelectedColor = selectedColor
    ? colorSizeList.filter(
        (item) => item.colorCode === selectedColor.colorCode
      )
    : [];

  const handleColorClick = (color: (typeof uniqueColors)[number]) => {
    setSelectedColor(color);
    setSelectedSize(null);
  };

  return (
    <div className="mt-5 space-y-6">
      {/* Color Selection */}
      <div>
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-sm font-semibold text-gray-900">
            Select Color
          </h3>

          {selectedColor && (
            <span className="text-xs font-medium capitalize text-gray-500">
              {selectedColor.colorName}
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {uniqueColors.map((color) => {
            const isSelected =
              selectedColor?.colorCode === color.colorCode;

            return (
              <button
                key={color.id}
                type="button"
                onClick={() => handleColorClick(color)}
                title={color.colorName}
                aria-label={`Select ${color.colorName}`}
                aria-pressed={isSelected}
                className={`group flex h-9 w-9 items-center justify-center rounded-full border transition-all duration-200 ${
                  isSelected
                    ? "border-gray-900 p-1"
                    : "border-gray-200 p-1 hover:border-gray-500"
                }`}
              >
                <span
                  className="flex h-full w-full items-center justify-center rounded-full border border-black/10"
                  style={{ backgroundColor: color.colorCode }}
                >
                  {isSelected && (
                    <Check
                      size={15}
                      strokeWidth={2.5}
                      className="text-white drop-shadow-md"
                    />
                  )}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Size Selection */}
      {selectedColor && (
        <div>
          <div className="mb-3 flex items-center justify-between">
            <h3 className="text-sm font-semibold text-gray-900">
              Select Size
            </h3>

            <span className="text-xs text-gray-400">
              {selectedSize
                ? `Selected: ${selectedSize.toUpperCase()}`
                : "Choose your size"}
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            {sizesForSelectedColor.map((sizeItem) => {
              const isSelected = selectedSize === sizeItem.size;

              return (
                <button
                  key={sizeItem.id}
                  type="button"
                  onClick={() => setSelectedSize(sizeItem.size)}
                  aria-pressed={isSelected}
                  className={`flex h-10 min-w-11 items-center justify-center rounded-md border px-3 text-xs font-semibold uppercase transition-all duration-200 ${
                    isSelected
                      ? "border-gray-900 bg-gray-900 text-white shadow-sm"
                      : "border-gray-200 bg-white text-gray-700 hover:border-gray-900 hover:bg-gray-50"
                  }`}
                >
                  {sizeItem.size}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

export default ColorOrSizeFunction;

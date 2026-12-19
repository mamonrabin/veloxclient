
"use client";

import React, { useState } from "react";
import { useForm, SubmitHandler } from "react-hook-form";
import {
  Mail,
  Phone,
  UserRound,
  MapPin,
  Home,
  Map,
  MessageSquare,
  TicketPercent,
  ShieldCheck,
  CreditCard,
  CheckCircle2,
} from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";
import { useRouter } from "next/navigation";
import Swal from "sweetalert2";

import cash from "@/src/assets/payment/cash.png";
import bkash from "@/src/assets/payment/bkash.jpg";
import card from "@/src/assets/payment/card.png";
import { districtList } from "../utilits/allDistict";

interface CheckoutFormData {
  name: string;
  email: string;
  phone: string;
  address: string;
  message: string;
  altNumber: string;
  houseNo: string;
  road: string;
  city: string;
  condition: boolean;
  paymentMethod: string;
}

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0 },
};

const CheckoutForm = () => {
  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm<CheckoutFormData>();

  const [loading, setLoading] = useState(false);
  const [coupon, setCoupon] = useState("");

  const router = useRouter();
  const selectedPayment = watch("paymentMethod");

  const onSubmit: SubmitHandler<CheckoutFormData> = async (data) => {
    setLoading(true);

    console.log("Form Data:", data);

    setTimeout(() => {
      setLoading(false);

      Swal.fire({
        title: "Order Confirmed!",
        text: "Your order has been placed successfully.",
        icon: "success",
        confirmButtonText: "Continue Shopping",
        confirmButtonColor: "#AC0000",
      }).then(() => {
        router.push("/");
      });

      reset();
    }, 2000);
  };

  const inputClass =
    "w-full bg-white border border-gray-200 rounded-lg px-3 py-3 text-sm text-gray-700 outline-none transition-all duration-300 placeholder:text-gray-400 focus:border-secondary focus:ring-2 focus:ring-secondary/10";

  const iconClass =
    "absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 size-[17px]";

  return (
    <div className="w-full">
      {/* Heading */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={fadeUp}
        transition={{ duration: 0.5 }}
        className="mb-5"
      >
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl md:text-2xl font-semibold text-gray-900">
              Checkout Information
            </h2>
            <p className="text-xs text-gray-400 mt-1">
              Complete your details to place your order.
            </p>
          </div>

          <div className="size-10 rounded-full bg-secondary/10 flex items-center justify-center">
            <ShieldCheck className="size-5 text-secondary" />
          </div>
        </div>
      </motion.div>

      <motion.form
        onSubmit={handleSubmit(onSubmit)}
        initial="hidden"
        animate="visible"
        variants={{
          hidden: {},
          visible: {
            transition: { staggerChildren: 0.12 },
          },
        }}
        className="flex flex-col gap-4"
      >
        {/* Personal Information */}
        <motion.div
          variants={fadeUp}
          transition={{ duration: 0.45 }}
          className="bg-white border border-gray-100 shadow-sm rounded-xl p-4 md:p-5"
        >
          <div className="flex items-center gap-3 mb-5">
            <div className="size-9 rounded-lg bg-secondary/10 flex items-center justify-center">
              <UserRound className="size-[18px] text-secondary" />
            </div>

            <div>
              <h3 className="text-sm font-semibold text-gray-800">
                Personal Information
              </h3>
              <p className="text-[11px] text-gray-400">
                Enter your contact details
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            {/* Name */}
            <div>
              <label className="text-xs font-medium text-gray-600 mb-1.5 block">
                Full Name <span className="text-red-500">*</span>
              </label>

              <div className="relative">
                <UserRound className={iconClass} />

                <input
                  {...register("name", {
                    required: "Name is required",
                  })}
                  className={`${inputClass} pl-10`}
                  placeholder="Enter your full name"
                />
              </div>

              {errors.name && (
                <p className="text-xs text-red-500 mt-1">
                  {errors.name.message}
                </p>
              )}
            </div>

            {/* Phone + Email */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-medium text-gray-600 mb-1.5 block">
                  Phone Number <span className="text-red-500">*</span>
                </label>

                <div className="relative">
                  <Phone className={iconClass} />

                  <input
                    {...register("phone", {
                      required: "Phone number is required",
                    })}
                    className={`${inputClass} pl-10`}
                    placeholder="01XXXXXXXXX"
                    type="tel"
                  />
                </div>

                {errors.phone && (
                  <p className="text-xs text-red-500 mt-1">
                    {errors.phone.message}
                  </p>
                )}
              </div>

              <div>
                <label className="text-xs font-medium text-gray-600 mb-1.5 block">
                  Email Address
                </label>

                <div className="relative">
                  <Mail className={iconClass} />

                  <input
                    {...register("email")}
                    className={`${inputClass} pl-10`}
                    placeholder="example@email.com"
                    type="email"
                  />
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Shipping Information */}
        <motion.div
          variants={fadeUp}
          transition={{ duration: 0.45 }}
          className="bg-white border border-gray-100 shadow-sm rounded-xl p-4 md:p-5"
        >
          <div className="flex items-center gap-3 mb-5">
            <div className="size-9 rounded-lg bg-secondary/10 flex items-center justify-center">
              <MapPin className="size-[18px] text-secondary" />
            </div>

            <div>
              <h3 className="text-sm font-semibold text-gray-800">
                Shipping Information
              </h3>
              <p className="text-[11px] text-gray-400">
                Where should we deliver your order?
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            {/* House and Road */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-medium text-gray-600 mb-1.5 block">
                  House / Flat No.
                </label>

                <div className="relative">
                  <Home className={iconClass} />

                  <input
                    {...register("houseNo")}
                    className={`${inputClass} pl-10`}
                    placeholder="House no."
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-medium text-gray-600 mb-1.5 block">
                  Road / Area
                </label>

                <div className="relative">
                  <Map className={iconClass} />

                  <input
                    {...register("road")}
                    className={`${inputClass} pl-10`}
                    placeholder="Road / Area"
                  />
                </div>
              </div>
            </div>

            {/* Address */}
            <div>
              <label className="text-xs font-medium text-gray-600 mb-1.5 block">
                Full Address <span className="text-red-500">*</span>
              </label>

              <textarea
                {...register("address", {
                  required: "Delivery address is required",
                })}
                rows={3}
                className={`${inputClass} resize-none`}
                placeholder="Enter your complete delivery address..."
              />

              {errors.address && (
                <p className="text-xs text-red-500 mt-1">
                  {errors.address.message}
                </p>
              )}
            </div>

            {/* District + Alternate Phone */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-medium text-gray-600 mb-1.5 block">
                  District <span className="text-red-500">*</span>
                </label>

                <select
                  {...register("city", {
                    required: "Please select your district",
                  })}
                  className={inputClass}
                  defaultValue=""
                >
                  <option value="" disabled>
                    Select District
                  </option>

                  {districtList.map((district) => (
                    <option
                      key={district}
                      value={district.toLowerCase()}
                    >
                      {district}
                    </option>
                  ))}
                </select>

                {errors.city && (
                  <p className="text-xs text-red-500 mt-1">
                    {errors.city.message}
                  </p>
                )}
              </div>

              <div>
                <label className="text-xs font-medium text-gray-600 mb-1.5 block">
                  Alternative Phone
                </label>

                <div className="relative">
                  <Phone className={iconClass} />

                  <input
                    {...register("altNumber")}
                    className={`${inputClass} pl-10`}
                    placeholder="Alternative number"
                    type="tel"
                  />
                </div>
              </div>
            </div>

            {/* Note */}
            <div>
              <label className="text-xs font-medium text-gray-600 mb-1.5 block">
                Additional Note (Optional)
              </label>

              <div className="relative">
                <MessageSquare className="absolute left-3 top-3 text-gray-400 size-[17px]" />

                <textarea
                  {...register("message")}
                  rows={2}
                  className={`${inputClass} pl-10 resize-none`}
                  placeholder="Any special delivery instructions?"
                />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Payment Method */}
        <motion.div
          variants={fadeUp}
          transition={{ duration: 0.45 }}
          className="bg-white border border-gray-100 shadow-sm rounded-xl p-4 md:p-5"
        >
          <div className="flex items-center gap-3 mb-5">
            <div className="size-9 rounded-lg bg-secondary/10 flex items-center justify-center">
              <CreditCard className="size-[18px] text-secondary" />
            </div>

            <div>
              <h3 className="text-sm font-semibold text-gray-800">
                Payment Method
              </h3>
              <p className="text-[11px] text-gray-400">
                Choose your preferred payment option
              </p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2.5">
            {[
              {
                value: "CashOnDelivery",
                label: "Cash on Delivery",
                image: cash,
              },
              {
                value: "bkash",
                label: "bKash",
                image: bkash,
              },
              {
                value: "card",
                label: "Card",
                image: card,
              },
            ].map((method) => {
              const isSelected = selectedPayment === method.value;

              return (
                <motion.label
                  key={method.value}
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.97 }}
                  className={`relative cursor-pointer rounded-xl border-2 p-2 sm:p-3 transition-all duration-300 ${
                    isSelected
                      ? "border-secondary bg-secondary/[0.04] shadow-sm"
                      : "border-gray-100 hover:border-gray-300"
                  }`}
                >
                  <input
                    type="radio"
                    value={method.value}
                    {...register("paymentMethod", {
                      required: "Please select a payment method",
                    })}
                    className="sr-only"
                  />

                  {isSelected && (
                    <CheckCircle2 className="absolute right-1.5 top-1.5 size-4 text-secondary" />
                  )}

                  <div className="h-12 flex items-center justify-center">
                    <Image
                      src={method.image}
                      alt={method.label}
                      width={90}
                      height={50}
                      className="max-h-10 w-auto object-contain"
                    />
                  </div>

                  <p
                    className={`text-center text-[10px] sm:text-xs mt-2 font-medium ${
                      isSelected ? "text-secondary" : "text-gray-500"
                    }`}
                  >
                    {method.label}
                  </p>
                </motion.label>
              );
            })}
          </div>

          {errors.paymentMethod && (
            <p className="text-xs text-red-500 mt-2">
              {errors.paymentMethod.message}
            </p>
          )}
        </motion.div>

        {/* Coupon */}
        <motion.div
          variants={fadeUp}
          transition={{ duration: 0.45 }}
          className="bg-white border border-gray-100 shadow-sm rounded-xl p-4 md:p-5"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="size-9 rounded-lg bg-secondary/10 flex items-center justify-center">
              <TicketPercent className="size-[18px] text-secondary" />
            </div>

            <div>
              <h3 className="text-sm font-semibold text-gray-800">
                Have a Coupon?
              </h3>
              <p className="text-[11px] text-gray-400">
                Apply your discount code here
              </p>
            </div>
          </div>

          <div className="flex gap-2">
            <input
              value={coupon}
              onChange={(e) => setCoupon(e.target.value)}
              className={`${inputClass} flex-1 min-w-0`}
              placeholder="Enter coupon code"
            />

            <button
              type="button"
              disabled={!coupon.trim()}
              className="px-4 rounded-lg bg-secondary text-white text-xs font-semibold hover:opacity-90 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Apply
            </button>
          </div>
        </motion.div>

        {/* Terms & Conditions */}
        <motion.div
          variants={fadeUp}
          transition={{ duration: 0.45 }}
          className="bg-gray-50 border border-gray-100 rounded-xl p-4"
        >
          <div className="flex items-start gap-2.5">
            <input
              {...register("condition", {
                required: "Please accept the terms and conditions",
              })}
              type="checkbox"
              id="condition"
              className="mt-0.5 size-4 accent-secondary cursor-pointer"
            />

            <label
              htmlFor="condition"
              className="text-xs leading-5 text-gray-500 cursor-pointer"
            >
              I agree to the{" "}
              <span className="font-semibold text-secondary hover:underline">
                Terms & Conditions
              </span>{" "}
              and{" "}
              <span className="font-semibold text-secondary hover:underline">
                Privacy Policy
              </span>{" "}
              of mixtax.
            </label>
          </div>

          {errors.condition && (
            <p className="text-xs text-red-500 mt-2 ml-6">
              {errors.condition.message}
            </p>
          )}
        </motion.div>

        {/* Submit Button */}
        <motion.div
          variants={fadeUp}
          transition={{ duration: 0.45 }}
          className="pt-1 pb-2"
        >
          <motion.button
            type="submit"
            disabled={loading}
            whileHover={!loading ? { scale: 1.01 } : {}}
            whileTap={!loading ? { scale: 0.98 } : {}}
            className="w-full flex items-center justify-center gap-2 bg-secondary text-white py-3.5 px-5 rounded-xl text-sm font-semibold shadow-md shadow-secondary/15 hover:opacity-90 transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {loading ? (
              <>
                <span className="size-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                Processing Order...
              </>
            ) : (
              <>
                Confirm Order
                <CheckCircle2 size={17} />
              </>
            )}
          </motion.button>

          <p className="text-center text-[10px] text-gray-400 mt-3">
            Your information is safe and secure with us.
          </p>
        </motion.div>
      </motion.form>
    </div>
  );
};

export default CheckoutForm;

/* eslint-disable react-hooks/set-state-in-effect */
"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { menuList } from "@/src/utilits/NavItems";
import Link from "next/link";
import logo from "@/src/assets/logo/logo.svg";
import Image from "next/image";

import { LuUserRound } from "react-icons/lu";
import { RiArrowDownSLine } from "react-icons/ri";
import { FiMenu } from "react-icons/fi";
import { RxCross2 } from "react-icons/rx";

import MegaMenu from "./MegaMenu";
import ResponsiveBar from "./ResponsiveBar";
import CartSideBar from "../cart/CartSideBar";
import SearchBar from "./SearchBar";

import { archivoa } from "@/src/app/font";

const NavBar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const pathname = usePathname();
  const isHome = pathname === "/";

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const isLight = !isHome || scrolled;

  return (
    <header
      className={`${archivoa.className} sticky top-0 z-40 w-full transition-all duration-300 ${
        isLight
          ? "bg-white shadow-[0_4px_20px_rgba(0,0,0,0.04)]"
          : "bg-transparent"
      }`}
    >
      <div
        className={`relative border-b transition-all duration-300 ${
          isLight ? "border-gray-100" : "border-white/15"
        }`}
      >
        <div className="Container mx-auto">
          <div className="grid h-[72px] grid-cols-[1fr_auto_1fr] items-center">
            {/* LEFT: MENU */}
            <div className="flex items-center justify-start">
              <nav className="hidden lg:block">
                <ul className="flex items-center gap-6 xl:gap-8">
                  {menuList.map((item, index) => (
                    <li key={index} className="group/menu relative">
                      <div className="flex items-center gap-1">
                        <Link
                          href={item.link}
                          className={`relative py-2 text-[11px] font-semibold uppercase tracking-[0.12em] ${
                            isLight ? "text-[#252525]" : "text-white"
                          }`}
                        >
                          {item.title}
                          <span className="absolute bottom-0 left-0 h-px w-0 bg-current transition-all duration-300 group-hover/menu:w-full" />
                        </Link>

                        {item.subMenu && (
                          <RiArrowDownSLine
                            size={15}
                            className={`${
                              isLight ? "text-[#252525]" : "text-white"
                            }`}
                          />
                        )}
                      </div>

                      {item.subMenu && <MegaMenu categories={item.subMenu} />}
                    </li>
                  ))}
                </ul>
              </nav>

              <button
                type="button"
                onClick={() => setMenuOpen(!menuOpen)}
                className={`lg:hidden ${
                  isLight ? "text-[#222]" : "text-white"
                }`}
                aria-label="Toggle menu"
              >
                {menuOpen ? <RxCross2 size={24} /> : <FiMenu size={24} />}
              </button>
            </div>

            {/* CENTER: LOGO */}
            <Link href="/" className="flex items-center justify-center">
              <Image
                src={logo}
                alt="Logo"
                width={85}
                height={65}
                priority
                className="w-[72px] object-contain"
              />
            </Link>

            {/* RIGHT: ICONS */}
            <div
              className={`flex items-center justify-end gap-2 ${
                isLight ? "text-[#252525]" : "text-white"
              }`}
            >
              <Link
                href="/account/login"
                className="flex size-9 items-center justify-center rounded-full transition hover:bg-black/5"
              >
                <LuUserRound size={19} />
              </Link>

              <div className="flex size-9 items-center justify-center">
                <SearchBar isHome={isHome} scrolled={scrolled} />
              </div>

              <div className="flex size-9 items-center justify-center">
                <CartSideBar isHome={isHome} scrolled={scrolled} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* MOBILE NAVIGATION */}
      {menuOpen && (
        <div className="absolute left-0 top-full z-50 w-full border-t border-gray-100 bg-white text-[#222] shadow-xl lg:hidden">
          <ResponsiveBar menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
        </div>
      )}
    </header>
  );
};

export default NavBar;

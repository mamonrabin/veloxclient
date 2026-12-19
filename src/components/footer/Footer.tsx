
import Image from "next/image";
import Link from "next/link";
import logo from "@/src/assets/logo/logo.svg";

import {
  Facebook,
  Instagram,
  Twitter,
  Youtube,
  Mail,
  Phone,
  MapPin,
  ArrowUpRight,
  MoveUpRight,
} from "lucide-react";

const Footer = () => {
  const links = [
    {
      title: "Explore",
      items: [
        { name: "Home", href: "/" },
        { name: "About Us", href: "/about" },
        { name: "Shop", href: "/shop" },
        { name: "Our Blog", href: "/blog" },
        { name: "Contact", href: "/contact" },
      ],
    },
    {
      title: "Help & Support",
      items: [
        { name: "Privacy Policy", href: "/privacy-policy" },
        { name: "Terms & Conditions", href: "/terms-conditions" },
        { name: "Return Policy", href: "/return-policy" },
        { name: "Order Policy", href: "/order-policy" },
      ],
    },
  ];

  const socials = [
    { icon: Facebook, href: "#", label: "Facebook" },
    { icon: Instagram, href: "#", label: "Instagram" },
    { icon: Twitter, href: "#", label: "Twitter" },
    { icon: Youtube, href: "#", label: "Youtube" },
  ];

  return (
    <footer className="bg-[#f8f8f6] text-[#252525]">
      <div className="Container pt-12 md:pt-16">

        {/* Top Brand Area */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 pb-10 border-b border-black/10">

          <div className="flex items-center gap-4">
            <Image
              src={logo}
              alt="TitasWeb"
              width={75}
              height={75}
              className="w-14 h-auto object-contain"
            />

            <div>
              <h2 className="text-xl font-bold tracking-tight">
                TitasWeb
              </h2>
              <p className="text-xs text-gray-500 mt-1 tracking-wide">
                CREATIVE WEB SOLUTIONS
              </p>
            </div>
          </div>

          <Link
            href="/contact"
            className="group inline-flex items-center gap-3 text-sm font-medium border border-black/15 px-5 py-3 hover:bg-[#222] hover:text-white transition-all duration-300 w-fit"
          >
            Let&lsquo;s work together
            <MoveUpRight
              size={17}
              className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
            />
          </Link>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 py-12">

          {/* About */}
          <div className="lg:col-span-4">
            <span className="text-xs font-semibold uppercase tracking-[2px] text-gray-400">
              Who we are
            </span>

            <h3 className="text-2xl md:text-3xl font-semibold tracking-tight mt-4 leading-snug">
              Making your digital ideas
              <span className="text-secondary"> happen.</span>
            </h3>

            <p className="text-sm text-gray-500 leading-7 mt-4 max-w-sm">
              We create beautiful, functional and user-friendly digital
              experiences that help businesses move forward.
            </p>

            <div className="flex gap-2 mt-6">
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-full border border-black/10 flex items-center justify-center text-gray-500 hover:bg-secondary hover:text-white hover:border-secondary transition-all duration-300"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          {links.map((group) => (
            <div key={group.title} className="lg:col-span-2 lg:col-start-auto">
              <h4 className="text-sm font-semibold mb-6">
                {group.title}
              </h4>

              <ul className="flex flex-col gap-4">
                {group.items.map((item) => (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className="text-sm text-gray-500 hover:text-secondary transition-colors inline-flex items-center gap-1 group"
                    >
                      {item.name}
                      <ArrowUpRight
                        size={13}
                        className="opacity-0 group-hover:opacity-100 transition-opacity"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact */}
          <div className="lg:col-span-4">
            <h4 className="text-sm font-semibold mb-6">
              Contact Information
            </h4>

            <div className="space-y-5">
              <a
                href="mailto:almamon757@gmail.com"
                className="flex items-center gap-3 group"
              >
                <span className="w-9 h-9 rounded-full bg-white border border-black/5 flex items-center justify-center text-gray-500 group-hover:bg-secondary group-hover:text-white transition-all">
                  <Mail size={15} />
                </span>
                <span className="text-sm text-gray-500 group-hover:text-black transition-colors">
                  almamon757@gmail.com
                </span>
              </a>

              <a
                href="tel:+8801746770324"
                className="flex items-center gap-3 group"
              >
                <span className="w-9 h-9 rounded-full bg-white border border-black/5 flex items-center justify-center text-gray-500 group-hover:bg-secondary group-hover:text-white transition-all">
                  <Phone size={15} />
                </span>
                <span className="text-sm text-gray-500 group-hover:text-black transition-colors">
                  +8801746770324
                </span>
              </a>

              <div className="flex items-center gap-3">
                <span className="w-9 h-9 rounded-full bg-white border border-black/5 flex items-center justify-center text-gray-500">
                  <MapPin size={15} />
                </span>
                <span className="text-sm text-gray-500">
                  Mirpur-1, Dhaka-1206, Bangladesh
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-black/10 py-6 flex flex-col md:flex-row justify-between items-center gap-3">
          <p className="text-xs text-gray-400">
            © {new Date().getFullYear()} TitasWeb. All rights reserved.
          </p>

          <div className="flex items-center gap-2 text-xs text-gray-400">
            <span className="w-2 h-2 rounded-full bg-green-500" />
            Building better digital experiences
          </div>

          <Link
            href="/"
            className="text-xs text-gray-400 hover:text-black transition-colors"
          >
            Back to top ↑
          </Link>
        </div>

      </div>
    </footer>
  );
};

export default Footer;

"use client";
import { Menu, X } from "lucide-react";
import { useFloatingById } from "@/hooks/useFooterFloating";
import { useState, useEffect } from "react";
import SetmoreButton from "./SetmoreButton";

const items = [
  { label: "Home", href: "/" },
  { label: "Nooks", href: "/our-nooks" },
  { label: "Contact Us", href: "https://api.whatsapp.com/send/?phone=254740763453&text&type=phone_number&app_absent=0" },
];

export default function FloatingFooterNav() {
  const show = useFloatingById("footer-sentry");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    const handleClickOutside = () => {
      setIsMenuOpen(false);
    };

    if (isMenuOpen) {
      document.addEventListener("click", handleClickOutside);
      return () => document.removeEventListener("click", handleClickOutside);
    }
  }, [isMenuOpen]);

  const handleItemClick = () => {
    setIsMenuOpen(false);
  };

  if (!show) return null;

  if (isMobile) {
    return (
      <div className="fixed bottom-4 left-4 right-4 z-50">
        <div className="relative">
          <nav
            className={`absolute bottom-full left-0 right-0 mb-2 overflow-hidden rounded-2xl shadow-[0_8px_32px_rgba(0,0,0,0.15)] ring-1 ring-black/5 bg-white transition-[max-height] duration-300 ease-in-out`}
            style={{
              maxHeight: isMenuOpen ? 320 : 0,
            }}
            aria-hidden={!isMenuOpen}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-4 py-3 flex flex-wrap gap-3 items-center justify-center">
              {items.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={handleItemClick}
                  className="text-sm text-neutral-800/90 hover:text-neutral-900 bg-white px-4 py-2 rounded-full border border-gray-200 hover:border-gray-300 transition-colors"
                >
                  {item.label}
                </a>
              ))}

              {/* <a
                href="/book"
                onClick={handleItemClick}
                className="ml-1 inline-flex items-center gap-2 bg-[#123C2E] text-white text-sm font-medium hover:brightness-110 transition px-4 py-2 rounded-full"
              >
                Get Started <ArrowRight size={16} aria-hidden />
              </a> */}
              <SetmoreButton
                onClick={handleItemClick}
                className="ml-1 inline-flex items-center gap-2 bg-[#123C2E] text-white text-sm font-medium hover:brightness-110 transition px-4 py-2 rounded-full"
              />
            </div>
          </nav>

          <div
            className="floating-nav-mobile flex items-center justify-between bg-white rounded-full shadow-[0_8px_32px_rgba(0,0,0,0.15)] ring-1 ring-black/5 px-4 py-3"
            onClick={(e) => e.stopPropagation()}
          >
            <span className="text-sm font-medium text-neutral-800">Home</span>

            <button
              onClick={(e) => {
                e.stopPropagation();
                setIsMenuOpen((s) => !s);
              }}
              className="p-2 rounded-full hover:bg-neutral-50 transition-colors focus:outline-none focus:ring-2 focus:ring-[#123C2E] focus:ring-offset-2"
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? (
                <X size={20} className="text-neutral-700" />
              ) : (
                <Menu size={20} className="text-neutral-700" />
              )}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={[
        "fixed left-1/2 -translate-x-1/2 z-50 transition-all duration-300",
        "bottom-4 sm:bottom-6",
        "opacity-100 translate-y-0",
      ].join(" ")}
    >
      <nav className="floating-nav flex items-center gap-1 pl-6 pr-2 py-2 rounded-full bg-white/95 backdrop-blur-sm shadow-[0_8px_32px_rgba(0,0,0,0.15)] ring-1 ring-black/5">
        {items.map((item, index) => (
          <a
            key={item.label}
            href={item.href}
            className="text-sm text-neutral-700 hover:text-neutral-900 px-4 py-3 rounded-full hover:bg-neutral-50 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#123C2E] focus:ring-offset-2"
          >
            {item.label}
          </a>
        ))}

        {/* <a
          href="/book"
          className="ml-2 inline-flex items-center gap-2 rounded-full bg-[#123C2E] text-white text-sm font-medium px-6 py-3 hover:brightness-110 transition-all duration-200 shadow-sm focus:outline-none focus:ring-2 focus:ring-[#123C2E] focus:ring-offset-2 focus:ring-offset-white"
        >
          Get Started <ArrowRight size={16} />
        </a> */}
        <SetmoreButton className="ml-2 inline-flex items-center gap-2 rounded-full bg-[#123C2E] text-white text-sm font-medium px-6 py-3 hover:brightness-110 transition-all duration-200 shadow-sm focus:outline-none focus:ring-2 focus:ring-[#123C2E] focus:ring-offset-2 focus:ring-offset-white" />
      </nav>
    </div>
  );
}

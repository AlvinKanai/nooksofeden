"use client";
import React, { useEffect, useRef, useState } from "react";
import SetmoreButton from "./SetmoreButton";

const footerItems = [
  { label: "Home", href: "/" },
  { label: "Nooks", href: "/our-nooks" },
  { label: "Contact Us", href: "https://api.whatsapp.com/send/?phone=254740763453&text&type=phone_number&app_absent=0" },
];

export default function Footer() {
  const revealRef = useRef<HTMLDivElement | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [currentYear, setCurrentYear] = useState<number | null>(null);

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);

  useEffect(() => {
    if (!revealRef.current) return;
    const target = revealRef.current;
    const io = new IntersectionObserver(
      ([entry]) => setRevealed(entry.isIntersecting),
      { root: null, rootMargin: "0px 0px -18% 0px", threshold: 0 }
    );
    io.observe(target);
    return () => io.unobserve(target);
  }, []);

  return (
    <footer id="site-footer" className="relative mt-6 w-full bg-transparent">
      <div
        ref={revealRef}
        className={[
          "mx-auto max-w-6xl px-4 sm:px-6 md:px-8 py-6 sm:py-8",
          "opacity-0 translate-y-6 transition-all duration-600 ease-out",
          revealed ? "opacity-100 translate-y-0" : "",
        ].join(" ")}
      >
        <div className="flex-1 h-px bg-neutral-200 mb-8" />

        <div className="flex sm:flex-row gap-3 items-center">
          <span className="text-sm sm:text-base text-neutral-600">
            hello@nooksofeden.com
          </span>
          <div className="flex-1 h-px bg-neutral-200" />
        </div>

        <div className="py-10 text-center">
          <h2
            className={[
              "font-serif font-semibold text-neutral-900 tracking-tight leading-none",
              "text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-[7.25rem]",
            ].join(" ")}
            aria-label="Nooks of Eden"
          >
            Nooks of Eden
          </h2>
        </div>

        <div className="flex justify-center">
          <nav
            className={[
              "flex items-center gap-3 flex-wrap justify-center px-3 py-2",
              "rounded-full bg-transparent",
            ].join(" ")}
            aria-label="Footer navigation"
          >
            <span className="hidden md:inline-block w-20 h-[2px] bg-neutral-200" />

            {footerItems.map((item, idx) => (
              <a
                key={item.label}
                href={item.href}
                className={[
                  "text-sm sm:text-base text-neutral-800/95 px-5 py-2 rounded-full border border-gray-200",
                  "bg-white hover:bg-neutral-50 hover:border-gray-300 transition-colors duration-200",
                  revealed ? `opacity-100 translate-y-0` : `opacity-0 translate-y-2`,
                ].join(" ")}
                style={{
                  transitionProperty: "opacity, transform",
                  transitionDuration: "420ms",
                  transitionTimingFunction: "ease-out",
                  transitionDelay: `${idx * 40}ms`,
                }}
              >
                {item.label}
              </a>
            ))}

            {/* CTA */}
            {/* <a
              href="/book"
              className={[
                "ml-2 inline-flex items-center gap-2 rounded-full text-sm sm:text-base font-medium px-5 py-2",
                "bg-[#123C2E] text-white hover:brightness-105 transition duration-200",
                revealed ? `opacity-100 translate-y-0` : `opacity-0 translate-y-2`,
              ].join(" ")}
              style={{
                transitionProperty: "opacity, transform",
                transitionDuration: "420ms",
                transitionTimingFunction: "ease-out",
                transitionDelay: `${footerItems.length * 40}ms`,
              }}
            >
              Get Started <ArrowRight size={16} aria-hidden />
            </a> */}
            <SetmoreButton
              className={[
                "ml-2 inline-flex items-center gap-2 rounded-full text-sm sm:text-base font-medium px-5 py-2",
                "bg-[#123C2E] text-white hover:brightness-105 transition duration-200",
                revealed ? `opacity-100 translate-y-0` : `opacity-0 translate-y-2`,
              ].join(" ")}
              style={{
                transitionProperty: "opacity, transform",
                transitionDuration: "420ms",
                transitionTimingFunction: "ease-out",
                transitionDelay: `${footerItems.length * 40}ms`,
              }}
            />

            <span className="hidden md:inline-block w-20 h-[2px] bg-neutral-200" />
          </nav>
        </div>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-6 text-sm text-neutral-600">
          <span>©{currentYear ?? ""} Nooks of Eden</span>
          <span className="hidden sm:inline-block w-24 h-px bg-neutral-300" />
          <span>All Rights Reserved</span>
        </div>
      </div>
    </footer>
  );
}

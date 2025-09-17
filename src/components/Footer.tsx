"use client";
import React, { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";

const footerItems = [
  { label: "Home", href: "#" },
  { label: "Services", href: "#services" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Nooks", href: "#nooks" },
];

export default function Footer() {
  const revealRef = useRef<HTMLDivElement | null>(null);
  const [revealed, setRevealed] = useState(false);

  // Simple scroll-to-reveal for footer content
  useEffect(() => {
    if (!revealRef.current) return;
    const target = revealRef.current;
    const io = new IntersectionObserver(
      ([entry]) => setRevealed(entry.isIntersecting),
      { root: null, rootMargin: "0px 0px -15% 0px", threshold: 0 }
    );
    io.observe(target);
    return () => io.unobserve(target);
  }, []);

  return (
    <footer id="site-footer" className="relative mt-4  w-full ">
      <div
        ref={revealRef}
        className={[
          "mx-auto max-w-6xl px-4 py-6 ",
          "opacity-0 translate-y-6 transition-all duration-500",
          revealed ? "opacity-100 translate-y-0" : "",
        ].join(" ")}
      >
        <div className="flex gap-2 items-center">
          <span>hello@nooksofeden.com</span>
          <div className="h-px w-full bg-neutral-200" />
        </div>

        <div className="h-px w-full bg-neutral-200 mt-12" />
        <div className="py-10 text-center">
          <h2 className="font-serif font-semibold text-4xl md:text-9xl text-neutral-900">
            Nooks of Eden
          </h2>
        </div>

        {/* Floating-style nav that sits *inside* the footer */}
        <div className="flex md:justify-center  justify-start">
          <nav
            className="
              flex items-center gap-3 pl-4 pr-2 py-2 flex-wrap             
            "
          >
            <span className="hidden sm:inline-block w-20 h-[2px] bg-neutral-200" />
            {footerItems.map((it) => (
              <a
                key={it.label}
                href={it.href}
                className="
                  text-sm text-neutral-800/90 hover:text-neutral-900
                  bg-white px-6 py-4 rounded-full 
                  border border-b-gray-400"
              >
                {it.label}
              </a>
            ))}

            <a
              href="#get-started"
              className="
                ml-1 inline-flex items-center gap-2 
                bg-[#123C2E] text-white text-sm font-medium
                hover:brightness-110 transition                   
                  px-6 py-4 rounded-full 
                  
              "
            >
              Get Started <ArrowRight size={16} aria-hidden />
            </a>

            <span className="hidden sm:inline-block w-20 h-[2px] bg-neutral-200" />
          </nav>
        </div>

        {/* Bottom meta line */}
        <div className="mt-10 flex items-center justify-center gap-6 text-sm text-neutral-600">
          <span>©{new Date().getFullYear()} Nooks of Eden</span>
          <span className="hidden sm:inline-block w-24 h-px bg-neutral-300" />
          <span>All Rights Reserved</span>
        </div>

        {/* <div className="mt-10 h-px w-full bg-neutral-200/80" /> */}
      </div>
    </footer>
  );
}

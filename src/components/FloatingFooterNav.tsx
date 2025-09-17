// components/FloatingFooterNav.tsx
"use client";
import { ArrowRight } from "lucide-react";
import { useFloatingById } from "@/hooks/useFooterFloating";

const items = [
  { label: "Home", href: "#" },
  { label: "Services", href: "#services" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Nooks", href: "#nooks" },
];

export default function FloatingFooterNav() {
  const show = useFloatingById("footer-sentry", "0px 0px -92% 0px"); // tweak -92% to taste

  return (
    <div
      aria-hidden
      className={[
        "pointer-events-none fixed left-1/2 -translate-x-1/2 z-50",
        "bottom-4 sm:bottom-6 transition-all duration-300",
        show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"
      ].join(" ")}
    >
      <nav className="pointer-events-auto flex items-center gap-3 pl-4 pr-2 py-2 rounded-full bg-white shadow-[0_8px_20px_rgba(0,0,0,.15)] ring-1 ring-black/5">
        {items.map(it => (
          <a key={it.label} href={it.href} className="text-sm text-neutral-800/90 hover:text-neutral-900 px-2 py-1">
            {it.label}
          </a>
        ))}
        <a
          href="#get-started"
          className="ml-1 inline-flex items-center gap-2 rounded-full bg-[#123C2E] text-white text-sm font-medium px-4 py-2 shadow-[0_6px_0_0_rgba(0,0,0,0.12)] hover:brightness-110 transition"
        >
          Get Started <ArrowRight size={16} aria-hidden />
        </a>
      </nav>
    </div>
  );
}

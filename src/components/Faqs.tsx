"use client";

import Image from "next/image";
import { useState } from "react";

type FAQ = { id: number; q: string; a: string };

const rawFaqs: FAQ[] = [
  {
    id: 1,
    q: "How do I make a booking?",
    a: "You can book your preferred nook by filling out our online booking form or contacting us directly via phone, email, or WhatsApp. Once we receive your request, we’ll confirm your booking and send you payment details.",
  },
  {
    id: 2,
    q: "What are your rates?",
    a: "Our pricing is KES 1,000 per hour, with a discount of KES 500 per hour for bookings longer than 3 hours. We also offer flexible packages: Half-Day (4 hrs) → KES 3,500  Full Day (8 hrs) → KES 7,500 Weekly Pass → KES 37,500 (based on KES 7,500/day) Monthly Pass → KES 150,000",
  },
  {
    id: 3,
    q: "What amenities are included?",
    a: "We’ve created a comfort-first experience for our guests. Your booking includes: Recliner seats, floor pillows, cozy blankets & throws Mindful tools: stress balls, concentration mazes, puzzles, coloring sheets, and word searches Kitchen access → You’re welcome to bring your own lunch; we provide a fridge & microwave Complimentary coffee & tea station Outdoor backyard lounge → Enjoy your lunch or a peaceful coffee break in our serene outdoor seating area",
  },
  {
    id: 4,
    q: "What's your cancellation policy?",
    a: "We understand that plans change. Free cancellation → If you notify us at least 24 hours before your booking. 50% charge → If canceled less than 24 hours in advance. No-shows → Fully charged",
  },
  {
    id: 5,
    q: "Is Wi-Fi available?",
    a: "Yes, all nooks are equipped with high-speed Wi-Fi for work, research, or personal use.",
  },
];

export default function FAQHero() {
  const [openId, setOpenId] = useState<number | null>(rawFaqs[0]?.id ?? null);

  const toggle = (id: number) => setOpenId((prev) => (prev === id ? null : id));

  return (
    <section className="relative py-16 sm:py-20 bg-[#ecebe4] w-full">
      <div className="container mx-auto max-w-6xl px-4">
        <div className="text-center">
          <h1 className="text-3xl md:text-4xl font-serif font-semibold text-gray-900">
            Your Questions, Answered Clearly
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-sm md:text-base text-gray-600">
            Whether you're updating a single room or transforming your entire
            home, here are answers to the most common questions clients ask
            before we get started.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          {/* LEFT: Quote card */}
          <div className="relative mx-auto lg:mx-0 w-full max-w-[640px]">
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <div className="relative h-80 md:h-[420px] bg-black backdrop-blur-md">
                <Image
                  src="https://res.cloudinary.com/dz7zc7qvb/image/upload/v1756453318/Lounge_agqdhy.jpg"
                  alt="quote bg"
                  fill
                  style={{ objectFit: "cover", filter: "brightness(0.55)" }}
                />

                {/* Overlay content */}
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-8">
                  <span className="text-white font-bold text-6xl">"</span>
                  <div className="text-white text-4xl md:text-5xl leading-tight  drop-shadow-md">
                    "Soitude is the furnace
                    <br /> of transformation"
                  </div>

                  <div className="mt-6 flex items-center gap-3 text-sm text-white/90">
                    <div className="w-8 h-8 rounded-full overflow-hidden border-2 border-white/40 contain-layout">
                      <Image
                        src="https://res.cloudinary.com/dz7zc7qvb/image/upload/v1756453318/Lounge_agqdhy.jpg"
                        alt="avatar"
                        width={32}
                        height={32}
                      />
                    </div>
                    <div>Henri Nouwel</div>
                  </div>
                </div>
              </div>
            </div>

            {/* shadow reflection */}
            <div className="mt-4 h-3 rounded-b-2xl bg-gradient-to-b from-transparent to-gray-900/10 filter blur-[12px]" />
          </div>

          {/* RIGHT: Accordion */}
          <div>
            <div className="space-y-4">
              {rawFaqs.map((f) => {
                const isOpen = openId === f.id;
                return (
                  <div
                    key={f.id}
                    className={`bg-white/90 border border-gray rounded-lg shadow-sm overflow-hidden transition-shadow transform-translate ${
                      isOpen ? "shadow-lg" : "shadow-sm"
                    }`}
                  >
                    <button
                      onClick={() => toggle(f.id)}
                      aria-expanded={isOpen}
                      className="w-full flex items-center justify-between px-5 py-4 text-left focus:outline-none"
                    >
                      <span className="text-sm md:text-base text-gray-800">
                        {f.q}
                      </span>
                      <svg
                        className={`w-5 h-5 transform transition-transform duration-200 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                        viewBox="0 0 20 20"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        aria-hidden
                      >
                        <path
                          d="M6 8l4 4 4-4"
                          stroke="currentColor"
                          strokeWidth={1.6}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </button>

                    {isOpen && (
                      <div className="px-5 pb-5 text-sm text-gray-700">
                        <p>{f.a}</p>
                      </div>
                    )}
                  </div>
                );
              })}

              <div className="mt-6 flex items-center gap-4">
                <a
                  className="inline-flex items-center gap-3 bg-[#123824] text-white px-6 py-3 rounded-full shadow-md text-sm md:text-base"
                  href="#"
                >
                  Get Started
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M5 12h14M13 5l7 7-7 7"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </a>

                <a
                  className="inline-flex items-center gap-3 bg-[#edf6d8] text-[#2b422f] px-6 py-3 rounded-full text-sm md:text-base"
                  href="#"
                >
                  Our Services
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M5 12h14M13 5l7 7-7 7"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </a>

                <div className="flex-1 border-t border-white/60 ml-6" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

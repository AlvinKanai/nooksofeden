"use client"
import React from "react";
import {
  ArrowUpRight,
  Linkedin,
  BadgeCheck,
  Users,
  Hammer,
  Ruler,
} from "lucide-react";

type Member = {
  name: string;
  role: string;
  image: string;
  linkedin: string;
};

const members: Member[] = [
  {
    name: "Gwen chase",
    role: "Interior Designer",
    image:
      "https://images.unsplash.com/photo-1552374196-c4e7ffc6e126?q=80&w=1600&auto=format&fit=crop",
    linkedin: "#",
  },
  {
    name: "Olivias aster",
    role: "Interior Designer",
    image:
      "https://images.unsplash.com/photo-1548142813-c348350df52b?q=80&w=1600&auto=format&fit=crop",
    linkedin: "#",
  },
  {
    name: "Ikta Sollork",
    role: "Architect",
    image:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1600&auto=format&fit=crop",
    linkedin: "#",
  },
];

export default function TeamSection() {
  return (
    <section className="relative py-16 sm:py-20 bg-[#ffffff] w-full">
      <BackgroundArt />

      <div className="container mx-auto max-w-6xl px-4">
        <div className="text-center mb-10 sm:mb-14">
          <h2 className="text-center text-3xl font-bold capitalize font-inter  lg:text-4xl">
            Masters Behind The Craft
          </h2>
          <p className="mt-3 max-w-2xl mx-auto text-sm sm:text-base text-neutral-600">
            At the heart of our work is a team of passionate designers,
            architects, and renovation experts who turn houses into dream homes.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {members.map((m) => (
            <article
              key={m.name}
              className="
                relative rounded-2xl sm:rounded-[18px] border border-neutral-200
                shadow-[0_2px_0_0_rgba(0,0,0,0.02)]
                bg-white/70 backdrop-blur-sm
                p-2.5
              "
            >
              <div
                className="
                  rounded-xl sm:rounded-[14px]
                  bg-[#EDEBE6] /* warm-beige panel */
                  border border-neutral-200
                  shadow-[0_10px_30px_rgba(0,0,0,0.08)]
                  p-3 sm:p-4
                "
              >
                <div className="rounded-xl overflow-hidden shadow-md">
                  <img
                    src={m.image}
                    alt={m.name}
                    className="h-56 sm:h-64 w-full object-cover"
                    loading="lazy"
                  />
                </div>

                <div className="pt-4">
                  <h3 className="text-neutral-900 font-medium">{m.name}</h3>
                  <p className="text-neutral-500 text-sm mt-1">{m.role}</p>
                </div>

                <div className="pt-4">
                  <a
                    href={m.linkedin}
                    className="
                      inline-flex items-center gap-2 rounded-md border
                      border-neutral-300 bg-white/80 hover:bg-white
                      text-neutral-800 text-sm font-medium
                      px-3.5 py-2 transition-colors
                      shadow-sm
                    "
                  >
                    <span className="inline-flex items-center justify-center w-6 h-6 rounded-[6px] bg-neutral-100 border border-neutral-300">
                      <Linkedin size={16} />
                    </span>
                    Linkedin Profile
                    <ArrowUpRight size={18} className="ml-1 opacity-80 hover:scale-105" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Tag strip */}
        <div className="relative mt-12 sm:mt-16">
          <div className="flex items-center justify-center gap-5 sm:gap-8 flex-wrap text-neutral-700">
            <Divider />

            <Tag
              icon={<BadgeCheck size={16} />}
              text="Worked With 100+ Clients"
            />
            <span className="hidden sm:inline-block w-[2px] h-[20px] bg-neutral-200" />
            <Tag icon={<Users size={16} />} text="Industry Expert" />
            <span className="hidden sm:inline-block w-[2px] h-[20px] bg-neutral-200" />

            <Tag icon={<Hammer size={16} />} text="Rennovation Experts" />
            <span className="hidden sm:inline-block w-[2px] h-[20px] bg-neutral-200" />

            <Tag icon={<Ruler size={16} />} text="Interior design" />
            <Divider />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- helpers ---------- */

function Tag({ icon, text }: { icon: React.ReactNode; text: string }) {
  return (
    <span className="inline-flex items-center gap-2 text-sm">
      <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-white border border-neutral-200 shadow-sm">
        {icon}
      </span>
      {text}
    </span>
  );
}

function Divider() {
  return (
    <span className="hidden sm:inline-block w-30 h-[2px] bg-neutral-200" />
  );
}

function BackgroundArt() {
  return (
    <>
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-0 top-10 h-56 w-[45%] blur-[3px] opacity-40">
          <svg viewBox="0 0 700 250" className="w-full h-full text-neutral-100">
            <path
              d="M0,120 C120,40 240,200 360,110 C480,20 600,190 700,120"
              fill="none"
              stroke="currentColor"
              strokeWidth="20"
              strokeLinecap="round"
            />
          </svg>
        </div>
        <div className="absolute right-0 bottom-8 h-64 w-[48%] blur-[3px] opacity-40">
          <svg viewBox="0 0 700 250" className="w-full h-full text-neutral-100">
            <path
              d="M0,120 C120,40 240,200 360,110 C480,20 600,190 700,120"
              fill="none"
              stroke="currentColor"
              strokeWidth="20"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </div>
      <div className="absolute left-1/2 -translate-x-1/2 bottom-0 w-[90%] h-24 bg-white/60 blur-xl rounded-full -z-10" />
    </>
  );
}

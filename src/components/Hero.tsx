"use client";

import React from 'react'
import Link from 'next/link'
import { FaStar } from 'react-icons/fa'
import { AnimatedTooltip } from "./ui/animated-tooltip";
import LazyVideo from './LazyVideo';
import SetmoreButton from './SetmoreButton';
import { PiSealCheckDuotone } from "react-icons/pi";
import { RxArrowRight } from "react-icons/rx";

const people = [
  {
    id: 1,
    name: "George Muli",
    designation: "Architect",
    image:
      "https://res.cloudinary.com/dz7zc7qvb/image/upload/f_auto,q_auto,w_200/v1761423602/20915504_wru8sd.jpg",
  },
  {
    id: 2,
    name: "Alex Wekesa",
    designation: "Social Worker",
    image:
      "https://res.cloudinary.com/dz7zc7qvb/image/upload/f_auto,q_auto,w_200/v1761423603/26177_lrlpq7.jpg",
  },
  {
    id: 3,
    name: "Ruth Cherono",
    designation: "Human Resources Manager",
    image:
      "https://res.cloudinary.com/dz7zc7qvb/image/upload/f_auto,q_auto,w_200/v1761423601/2148440619_ygx4tr.jpg",
  },
  {
    id: 4,
    name: "Esther Anyango",
    designation: "Therapist",
    image:
      "https://res.cloudinary.com/dz7zc7qvb/image/upload/f_auto,q_auto,w_200/v1761423604/87700_msxwet.jpg",
  },
];

const Hero = () => {
  return (
    <section className="md:mx-10 lg:mx-36 mx-4">
      <div className="rounded-4xl flex flex-col lg:flex-row justify-between items-center lg:gap-24 gap-10 p-4 py-10 md:p-7 lg:p-28 bg-linear-180 from-[#ecebe4e7] to-[#f7f4f200] w-full">
        {/* content */}
        <div className="flex flex-col gap-6 w-full lg:w-1/2">
          <div className="flex gap-2 items-center p-2 rounded-full border-1 border-white shadow-md bg-[#f6f4ed] w-fit">
            <div>
              <PiSealCheckDuotone className='text-xl' />
            </div>
            <span className="uppercase tracking-wider font-semibold">Nooks of Eden</span>
          </div>
          <h1 className='text-3xl lg:text-6xl flex items-center gap-2 font-serif'>
            Where Serenity Meets Inner Peace - Wellness Retreat in Nairobi
          </h1>
          {/* description */}
          <div className="text-sm lg:text-lg text-justify text-gray-700">
            Nooks of Eden are serene sanctuaries in Kilimani, Nairobi, designed to help you pause and reconnect with yourself. Each thoughtfully curated nook offers a peaceful space for reflection, creativity, meditation, or quiet rest, a perfect balance of calm and ambience that invites mindfulness and stillness amid life’s demands.

          </div>
          {/* buttons */}
          <div className='flex gap-4'>
            {/* <Link href="/book" className='text-white text-sm lg:text-lg px-6 py-3 rounded-full flex gap-2 items-center p-4 bg-green-900 border-white border-2 shadow-md hover:gap-3 transition-all duration-300 ease-in-out'>
              Get started
              <RxArrowRight />
            </Link> */}
            <SetmoreButton className="text-white text-sm lg:text-lg px-6 py-3 rounded-full flex gap-2 items-center p-4 bg-green-900 border-white border-2 shadow-md hover:gap-3 transition-all duration-300 ease-in-out">
              Get started
            </SetmoreButton>
            <Link href="/#services" className='text-green-900 shadow-md border-2 border-white text-sm lg:text-lg px-6 py-3 rounded-full flex gap-2 items-center bg-[#f6f4ed] hover:gap-3 transition-all duration-300 ease-in-out'>
              Our Services
              <RxArrowRight />
            </Link>
          </div>
          {/* line */}
          <div>
            <hr className="border-t-1 border-gray-400 lg:w-2/3 " />
          </div>
          {/* rating */}
          <div className="flex gap-4 items-center text-gray-700">
            <div className="flex gap-2 text-green-900 ">
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />
            </div>
            <div>|</div>
            <div className="text-sm lg:text-lg">Rated by loving clients</div>
          </div>
        </div>

        {/* videos */}
        <div className="w-full lg:w-1/2 gap-4 flex flex-col items-start">
          {/* videos */}
          <div className='flex gap-4 w-1/2 lg:w-full'>
            <LazyVideo src="https://res.cloudinary.com/dz7zc7qvb/video/upload/q_auto:low,f_auto/v1761804105/General_-_Made_with_Clipchamp_1_lyxpl5.mp4" className="rounded-2xl lg:w-1/2" width={200} height={400} autoPlay muted loop playsInline />
            <LazyVideo src="https://res.cloudinary.com/dz7zc7qvb/video/upload/q_auto:low,f_auto/v1761803984/Imani_-_Made_with_Clipchamp_igxwpk.mp4" className="rounded-2xl lg:w-1/2" width={200} height={400} autoPlay muted loop playsInline />
          </div>
          {/* clients section */}
          <div className="flex items-center gap-8 mt-6 text-gray-500 w-full">
            <div className="flex items-center justify-center mb-5">
              <AnimatedTooltip items={people} />
            </div>
            <div className="text-md lg:text-lg text-gray-700">
              Join 1,000+ other awesome clients
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

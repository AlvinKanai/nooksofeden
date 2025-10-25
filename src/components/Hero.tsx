"use client";

import Image from 'next/image'
import React from 'react'
import Link from 'next/link'
import { FaArrowRight, FaStar } from 'react-icons/fa'
import {GoVerified} from 'react-icons/go'
import { AnimatedTooltip } from "./ui/animated-tooltip";

import LazyVideo from './LazyVideo';

const people = [
  {
    id: 1,
    name: "John Doe",
    designation: "Software Engineer",
    image:
      "https://images.unsplash.com/photo-1599566150163-29194dcaad36?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=3387&q=80",
  },
  {
    id: 2,
    name: "Robert Johnson",
    designation: "Product Manager",
    image:
      "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YXZhdGFyfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60",
  },
  {
    id: 3,
    name: "Jane Smith",
    designation: "Data Scientist",
    image:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8YXZhdGFyfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60",
  },
  {
    id: 4,
    name: "Emily Davis",
    designation: "UX Designer",
    image:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fGF2YXRhcnxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60",
  },
];

const Hero = () => {
  return (
    <div className="md:mx-10 lg:mx-36 mx-4">
      <div className="rounded-4xl flex flex-col lg:flex-row justify-between items-center  lg:gap-24 gap-10 p-4 md:p-7 lg:p-28 bg-linear-180 from-[#ecebe4e7] to-[#f7f4f200] w-full">
        {/* content */}
        <div className="flex flex-col gap-6 w-full lg:w-1/2 bg-prmimary">
          <div className="flex gap-2 items-center p-2 rounded-full border-1 border-grey-50 w-fit">
            <div>
              <GoVerified />
            </div>
            <span className="uppercase tracking-wide">Nooks of Eden</span>
          </div>
          <div className='text-4xl lg:text-6xl font-bold flex font-primary items-center gap-2 font-serif'>
            Where serenity meets inner peace
          </div>
          {/* description */}
          <div className="text-md lg:text-lg text-justify text-gray-700">
            Nooks of Eden are serene sanctuaries located in Kilimani, Nairobi
            area designed to help you step away from life’s demands and embrace
            solitude and stillness. Each nook is a calm corner, thoughtfully
            curated to invite mindful moments of reflection, creativity, or
            quiet rest.
            <p className="my-2"></p>
            Whether for work, prayer and meditation, journaling, or simply
            breathing in the quiet, Nooks of Eden create the perfect balance of
            peace, ambience, and calm, guiding you gently back to yourself.
          </div>
          {/* buttons */}
          <div className='flex gap-4'>
            <button className='text-white px-6 py-3 rounded-full flex gap-2 items-center p-4 bg-green-900 hover:gap-3 transition-all duration-300 ease-in-out'>
              <Link href="/book">Book now</Link>
              <FaArrowRight />
            </button>
            <button className='text-white px-6 py-3 rounded-full flex gap-2 items-center bg-[#BA6D4E] hover:gap-3 transition-all duration-300 ease-in-out'>
              <Link href="#services">Our Services</Link>
              <FaArrowRight />
            </button>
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
            <div className="text-md lg:text-lg">Rated by loving clients</div>
          </div>
        </div>

        {/* videos */}
        <div className="w-full lg:w-1/2 gap-4 flex flex-col items-start">
          {/* videos */}
          <div className='flex gap-4 w-1/2 lg:w-full'>
            <LazyVideo src="https://res.cloudinary.com/dz7zc7qvb/video/upload/v1761299042/nooks2_-_Made_with_Clipchamp_c2edbp.mp4" className="rounded-2xl lg:w-1/2" width={200} height={500} autoPlay muted loop playsInline />
            <LazyVideo src="https://res.cloudinary.com/dz7zc7qvb/video/upload/v1761299050/nooks1_-_Made_with_Clipchamp_qygxhp.mp4" className="rounded-2xl lg:w-1/2" width={200} height={500} autoPlay muted loop playsInline />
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
    </div>
  );
};

export default Hero;

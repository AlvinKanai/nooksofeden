"use client";

import React from 'react'
import Image from "next/image";
import { FaStar } from "react-icons/fa";
import { PiArrowUpRightBold } from "react-icons/pi";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const images1 = [
  {
    id: 1,
    src: "https://res.cloudinary.com/dz7zc7qvb/image/upload/v1756453318/Lounge_agqdhy.jpg",
  },
  {
    id: 2,
    src: "https://res.cloudinary.com/dz7zc7qvb/image/upload/v1756453318/Mwanga_gznwzr.jpg",
  },
  {
    id: 3,
    src: "https://res.cloudinary.com/dz7zc7qvb/image/upload/v1756453328/Imani_j55gp7.jpg",
  },
];

const images2 = [
  {
    id: 1,
    src: "https://res.cloudinary.com/dz7zc7qvb/image/upload/v1756453318/Lounge_agqdhy.jpg",
  },
  {
    id: 2,
    src: "https://res.cloudinary.com/dz7zc7qvb/image/upload/v1756453328/Imani_j55gp7.jpg",
  },
  {
    id: 3,
    src: "https://res.cloudinary.com/dz7zc7qvb/image/upload/v1756453318/Mwanga_gznwzr.jpg",
  },
];

const NooksPage = () => {
  return (
    <section>
      <div className='flex flex-col justify-center items-center gap-8 p-12 lg:px-56 lg:py-16'>
        <div className='bg-linear-180 from-[#ecebe4e7] to-[#f7f4f200] p-16 rounded-4xl'>
          {/* header text */}
          <div className='flex flex-col gap-4 items-center'>
            <h1 className='text-4xl font-bold text-center p-4 font-serif'>Explore Our Nooks</h1>
            <p className='text-md text-center mb-10 lg:w-2/3'>At Nooks of Eden, every room is thoughtfully designed to blend serenity, ambience, and function. Inspired by earth tones and natural textures, our spaces are equipped with cozy recliner seats, floor pillows, soft blankets, stress balls, concentration mazes, coloring activities, puzzles, and word searches — all to encourage calm, creativity, and reflection.
            </p>
          </div>
          {/* cards */}
          <div className='flex flex-wrap justify-center items-center gap-4'>
            {/* card 1 */}
            <div
            className="rounded-2xl bg-white border-2 border-gray-400 gap-2 p-1 mb-10"
            id="spaces"
            >
              <div className="flex flex-col gap-2 m-1 bg-[#ecebe4] rounded-xl p-2">

                {/* divider start */}
                <div className="p-2 w-full flex justify-between items-center">
                  <div className="w-4/5 h-0.5 bg-[#e0dfd8]"></div>
                  <div className="flex gap-2"> 
                    <div className="w-6 h-6 rounded-full bg-[#e0dfd8]"></div>
                    <div className="w-6 h-6 rounded-full bg-[#e0dfd8]"></div>                  
                  </div>
                </div>
                {/* divider end */}

                {/* Content */}
                <div className="w-full flex flex-col my-5">
                  <div className="p-4">
                    <Image src="https://res.cloudinary.com/dz7zc7qvb/image/upload/v1756453318/Lounge_agqdhy.jpg" className='w-full object-cover rounded-xl h-96' alt='Nook Image' width={300} height={200} />
                  </div>
                  {/* content */}
                  <div className="flex flex-col gap-2 p-4">
                    <div className="text-lg lg:text-2xl font-medium font-serif">
                      Amani (Peace)
                    </div>
                    <div className="text-md">
                      A soothing sanctuary that embodies calm. Amani offers a
                      restful space for quiet work, relaxation, or peaceful
                      concentration.
                    </div>
                    {/* testimonial start */}
                    <div className="mt-4 p-4 rounded-xl border-2 border-white bg-[#f6f4ed]">
                      <div className="flex flex-col gap-4">
                        <div>
                          “Every detail from concept to execution was flawless.
                          The space feels both elevated and deeply personal.”
                        </div>
                        <div className="flex gap-4">
                          <Avatar className="rounded-full">
                            <AvatarImage
                              src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YXZhdGFyfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60"
                              alt="Avatar image"
                            />
                            <AvatarFallback>ER</AvatarFallback>
                          </Avatar> 
                          <div>Sarah K, Physiotherapist</div>
                        </div>
                        <div className="flex gap-2 text-green-900">
                          <FaStar />
                          <FaStar />
                          <FaStar />
                          <FaStar />
                          <FaStar />
                        </div>
                      </div>
                    </div>
                    {/* testimonial end */}
                    {/* button */}
                    <div className='my-2 flex items-center justify-center'>
                      <button className="w-full border-2 border-white bg-[#f6f4ed] text-center text-green-900 px-6 py-3 rounded-full flex gap-2 items-center hover:gap-3 transition-all duration-300 ease-in-out">
                        View Amani 
                        <PiArrowUpRightBold className='text-center' />
                      </button>
                    </div>
                    {/* button end */}
                  </div>
                  {/* content end */}
                </div>
              </div>
            </div>
            {/* End of card 1 */}

            {/* card 1 */}
            <div
            className="rounded-2xl bg-white border-2 border-gray-400 gap-2 p-1 mb-10"
            id="spaces"
            >
              <div className="flex flex-col gap-2 m-1 bg-[#ecebe4] rounded-xl p-2">

                {/* divider start */}
                <div className="p-2 w-full flex justify-between items-center">
                  <div className="w-4/5 h-0.5 bg-[#e0dfd8]"></div>
                  <div className="flex gap-2"> 
                    <div className="w-6 h-6 rounded-full bg-[#e0dfd8]"></div>
                    <div className="w-6 h-6 rounded-full bg-[#e0dfd8]"></div>                  
                  </div>
                </div>
                {/* divider end */}

                {/* Content */}
                <div className="w-full flex flex-col my-5">
                  <div className="p-4">
                    <Image src="https://res.cloudinary.com/dz7zc7qvb/image/upload/v1756453318/Lounge_agqdhy.jpg" className='w-full object-cover rounded-xl h-96' alt='Nook Image' width={300} height={200} />
                  </div>
                  {/* content */}
                  <div className="flex flex-col gap-2 p-4">
                    <div className="text-lg lg:text-2xl font-medium font-serif">
                      Amani (Peace)
                    </div>
                    <div className="text-md">
                      A soothing sanctuary that embodies calm. Amani offers a
                      restful space for quiet work, relaxation, or peaceful
                      concentration.
                    </div>
                    {/* testimonial start */}
                    <div className="mt-4 p-4 rounded-xl border-2 border-white bg-[#f6f4ed]">
                      <div className="flex flex-col gap-4">
                        <div>
                          “Every detail from concept to execution was flawless.
                          The space feels both elevated and deeply personal.”
                        </div>
                        <div className="flex gap-4">
                          <Avatar className="rounded-full">
                            <AvatarImage
                              src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YXZhdGFyfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60"
                              alt="Avatar image"
                            />
                            <AvatarFallback>ER</AvatarFallback>
                          </Avatar> 
                          <div>Sarah K, Physiotherapist</div>
                        </div>
                        <div className="flex gap-2 text-green-900">
                          <FaStar />
                          <FaStar />
                          <FaStar />
                          <FaStar />
                          <FaStar />
                        </div>
                      </div>
                    </div>
                    {/* testimonial end */}
                    {/* button */}
                    <div className='my-2 flex items-center justify-center'>
                      <button className="w-full border-2 border-white bg-[#f6f4ed] text-center text-green-900 px-6 py-3 rounded-full flex gap-2 items-center hover:gap-3 transition-all duration-300 ease-in-out">
                        View Amani 
                        <PiArrowUpRightBold className='text-center' />
                      </button>
                    </div>
                    {/* button end */}
                  </div>
                  {/* content end */}
                </div>
              </div>
            </div>
            {/* End of card 1 */}

            {/* card 1 */}
            <div
            className="rounded-2xl bg-white border-2 border-gray-400 gap-2 p-1 mb-10"
            id="spaces"
            >
              <div className="flex flex-col gap-2 m-1 bg-[#ecebe4] rounded-xl p-2">

                {/* divider start */}
                <div className="p-2 w-full flex justify-between items-center">
                  <div className="w-4/5 h-0.5 bg-[#e0dfd8]"></div>
                  <div className="flex gap-2"> 
                    <div className="w-6 h-6 rounded-full bg-[#e0dfd8]"></div>
                    <div className="w-6 h-6 rounded-full bg-[#e0dfd8]"></div>                  
                  </div>
                </div>
                {/* divider end */}

                {/* Content */}
                <div className="w-full flex flex-col my-5">
                  <div className="p-4">
                    <Image src="https://res.cloudinary.com/dz7zc7qvb/image/upload/v1756453318/Lounge_agqdhy.jpg" className='w-full object-cover rounded-xl h-96' alt='Nook Image' width={300} height={200} />
                  </div>
                  {/* content */}
                  <div className="flex flex-col gap-2 p-4">
                    <div className="text-lg lg:text-2xl font-medium font-serif">
                      Amani (Peace)
                    </div>
                    <div className="text-md">
                      A soothing sanctuary that embodies calm. Amani offers a
                      restful space for quiet work, relaxation, or peaceful
                      concentration.
                    </div>
                    {/* testimonial start */}
                    <div className="mt-4 p-4 rounded-xl border-2 border-white bg-[#f6f4ed]">
                      <div className="flex flex-col gap-4">
                        <div>
                          “Every detail from concept to execution was flawless.
                          The space feels both elevated and deeply personal.”
                        </div>
                        <div className="flex gap-4">
                          <Avatar className="rounded-full">
                            <AvatarImage
                              src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YXZhdGFyfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60"
                              alt="Avatar image"
                            />
                            <AvatarFallback>ER</AvatarFallback>
                          </Avatar> 
                          <div>Sarah K, Physiotherapist</div>
                        </div>
                        <div className="flex gap-2 text-green-900">
                          <FaStar />
                          <FaStar />
                          <FaStar />
                          <FaStar />
                          <FaStar />
                        </div>
                      </div>
                    </div>
                    {/* testimonial end */}
                    {/* button */}
                    <div className='my-2 flex items-center justify-center'>
                      <button className="w-full border-2 border-white bg-[#f6f4ed] text-center text-green-900 px-6 py-3 rounded-full flex gap-2 items-center hover:gap-3 transition-all duration-300 ease-in-out">
                        View Amani 
                        <PiArrowUpRightBold className='text-center' />
                      </button>
                    </div>
                    {/* button end */}
                  </div>
                  {/* content end */}
                </div>
              </div>
            </div>
            {/* End of card 1 */}

            {/* card 1 */}
            <div
            className="rounded-2xl bg-white border-2 border-gray-400 gap-2 p-1 mb-10"
            id="spaces"
            >
              <div className="flex flex-col gap-2 m-1 bg-[#ecebe4] rounded-xl p-2">

                {/* divider start */}
                <div className="p-2 w-full flex justify-between items-center">
                  <div className="w-4/5 h-0.5 bg-[#e0dfd8]"></div>
                  <div className="flex gap-2"> 
                    <div className="w-6 h-6 rounded-full bg-[#e0dfd8]"></div>
                    <div className="w-6 h-6 rounded-full bg-[#e0dfd8]"></div>                  
                  </div>
                </div>
                {/* divider end */}

                {/* Content */}
                <div className="w-full flex flex-col my-5">
                  <div className="p-4">
                    <Image src="https://res.cloudinary.com/dz7zc7qvb/image/upload/v1756453318/Lounge_agqdhy.jpg" className='w-full object-cover rounded-xl h-96' alt='Nook Image' width={300} height={200} />
                  </div>
                  {/* content */}
                  <div className="flex flex-col gap-2 p-4">
                    <div className="text-lg lg:text-2xl font-medium font-serif">
                      Amani (Peace)
                    </div>
                    <div className="text-md">
                      A soothing sanctuary that embodies calm. Amani offers a
                      restful space for quiet work, relaxation, or peaceful
                      concentration.
                    </div>
                    {/* testimonial start */}
                    <div className="mt-4 p-4 rounded-xl border-2 border-white bg-[#f6f4ed]">
                      <div className="flex flex-col gap-4">
                        <div>
                          “Every detail from concept to execution was flawless.
                          The space feels both elevated and deeply personal.”
                        </div>
                        <div className="flex gap-4">
                          <Avatar className="rounded-full">
                            <AvatarImage
                              src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YXZhdGFyfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60"
                              alt="Avatar image"
                            />
                            <AvatarFallback>ER</AvatarFallback>
                          </Avatar> 
                          <div>Sarah K, Physiotherapist</div>
                        </div>
                        <div className="flex gap-2 text-green-900">
                          <FaStar />
                          <FaStar />
                          <FaStar />
                          <FaStar />
                          <FaStar />
                        </div>
                      </div>
                    </div>
                    {/* testimonial end */}
                    {/* button */}
                    <div className='my-2 flex items-center justify-center'>
                      <button className="w-full border-2 border-white bg-[#f6f4ed] text-center text-green-900 px-6 py-3 rounded-full flex gap-2 items-center hover:gap-3 transition-all duration-300 ease-in-out">
                        View Amani 
                        <PiArrowUpRightBold className='text-center' />
                      </button>
                    </div>
                    {/* button end */}
                  </div>
                  {/* content end */}
                </div>
              </div>
            </div>
            {/* End of card 1 */}

            {/* card 1 */}
            <div
            className="rounded-2xl bg-white border-2 border-gray-400 gap-2 p-1 mb-10"
            id="spaces"
            >
              <div className="flex flex-col gap-2 m-1 bg-[#ecebe4] rounded-xl p-2">

                {/* divider start */}
                <div className="p-2 w-full flex justify-between items-center">
                  <div className="w-4/5 h-0.5 bg-[#e0dfd8]"></div>
                  <div className="flex gap-2"> 
                    <div className="w-6 h-6 rounded-full bg-[#e0dfd8]"></div>
                    <div className="w-6 h-6 rounded-full bg-[#e0dfd8]"></div>                  
                  </div>
                </div>
                {/* divider end */}

                {/* Content */}
                <div className="w-full flex flex-col my-5">
                  <div className="p-4">
                    <Image src="https://res.cloudinary.com/dz7zc7qvb/image/upload/v1756453318/Lounge_agqdhy.jpg" className='w-full object-cover rounded-xl h-96' alt='Nook Image' width={300} height={200} />
                  </div>
                  {/* content */}
                  <div className="flex flex-col gap-2 p-4">
                    <div className="text-lg lg:text-2xl font-medium font-serif">
                      Amani (Peace)
                    </div>
                    <div className="text-md">
                      A soothing sanctuary that embodies calm. Amani offers a
                      restful space for quiet work, relaxation, or peaceful
                      concentration.
                    </div>
                    {/* testimonial start */}
                    <div className="mt-4 p-4 rounded-xl border-2 border-white bg-[#f6f4ed]">
                      <div className="flex flex-col gap-4">
                        <div>
                          “Every detail from concept to execution was flawless.
                          The space feels both elevated and deeply personal.”
                        </div>
                        <div className="flex gap-4">
                          <Avatar className="rounded-full">
                            <AvatarImage
                              src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YXZhdGFyfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60"
                              alt="Avatar image"
                            />
                            <AvatarFallback>ER</AvatarFallback>
                          </Avatar> 
                          <div>Sarah K, Physiotherapist</div>
                        </div>
                        <div className="flex gap-2 text-green-900">
                          <FaStar />
                          <FaStar />
                          <FaStar />
                          <FaStar />
                          <FaStar />
                        </div>
                      </div>
                    </div>
                    {/* testimonial end */}
                    {/* button */}
                    <div className='my-2 flex items-center justify-center'>
                      <button className="w-full border-2 border-white bg-[#f6f4ed] text-center text-green-900 px-6 py-3 rounded-full flex gap-2 items-center hover:gap-3 transition-all duration-300 ease-in-out">
                        View Amani 
                        <PiArrowUpRightBold className='text-center' />
                      </button>
                    </div>
                    {/* button end */}
                  </div>
                  {/* content end */}
                </div>
              </div>
            </div>
            {/* End of card 1 */}

            {/* card 1 */}
            <div
            className="rounded-2xl bg-white border-2 border-gray-400 gap-2 p-1 mb-10"
            id="spaces"
            >
              <div className="flex flex-col gap-2 m-1 bg-[#ecebe4] rounded-xl p-2">

                {/* divider start */}
                <div className="p-2 w-full flex justify-between items-center">
                  <div className="w-4/5 h-0.5 bg-[#e0dfd8]"></div>
                  <div className="flex gap-2"> 
                    <div className="w-6 h-6 rounded-full bg-[#e0dfd8]"></div>
                    <div className="w-6 h-6 rounded-full bg-[#e0dfd8]"></div>                  
                  </div>
                </div>
                {/* divider end */}

                {/* Content */}
                <div className="w-full flex flex-col my-5">
                  <div className="p-4">
                    <Image src="https://res.cloudinary.com/dz7zc7qvb/image/upload/v1756453318/Lounge_agqdhy.jpg" className='w-full object-cover rounded-xl h-96' alt='Nook Image' width={300} height={200} />
                  </div>
                  {/* content */}
                  <div className="flex flex-col gap-2 p-4">
                    <div className="text-lg lg:text-2xl font-medium font-serif">
                      Amani (Peace)
                    </div>
                    <div className="text-md">
                      A soothing sanctuary that embodies calm. Amani offers a
                      restful space for quiet work, relaxation, or peaceful
                      concentration.
                    </div>
                    {/* testimonial start */}
                    <div className="mt-4 p-4 rounded-xl border-2 border-white bg-[#f6f4ed]">
                      <div className="flex flex-col gap-4">
                        <div>
                          “Every detail from concept to execution was flawless.
                          The space feels both elevated and deeply personal.”
                        </div>
                        <div className="flex gap-4">
                          <Avatar className="rounded-full">
                            <AvatarImage
                              src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YXZhdGFyfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60"
                              alt="Avatar image"
                            />
                            <AvatarFallback>ER</AvatarFallback>
                          </Avatar> 
                          <div>Sarah K, Physiotherapist</div>
                        </div>
                        <div className="flex gap-2 text-green-900">
                          <FaStar />
                          <FaStar />
                          <FaStar />
                          <FaStar />
                          <FaStar />
                        </div>
                      </div>
                    </div>
                    {/* testimonial end */}
                    {/* button */}
                    <div className='my-2 flex items-center justify-center'>
                      <button className="w-full border-2 border-white bg-[#f6f4ed] text-center text-green-900 px-6 py-3 rounded-full flex gap-2 items-center hover:gap-3 transition-all duration-300 ease-in-out">
                        View Amani 
                        <PiArrowUpRightBold className='text-center' />
                      </button>
                    </div>
                    {/* button end */}
                  </div>
                  {/* content end */}
                </div>
              </div>
            </div>
            {/* End of card 1 */}

            {/* card 1 */}
            <div
            className="rounded-2xl bg-white border-2 border-gray-400 gap-2 p-1 mb-10"
            id="spaces"
            >
              <div className="flex flex-col gap-2 m-1 bg-[#ecebe4] rounded-xl p-2">

                {/* divider start */}
                <div className="p-2 w-full flex justify-between items-center">
                  <div className="w-4/5 h-0.5 bg-[#e0dfd8]"></div>
                  <div className="flex gap-2"> 
                    <div className="w-6 h-6 rounded-full bg-[#e0dfd8]"></div>
                    <div className="w-6 h-6 rounded-full bg-[#e0dfd8]"></div>                  
                  </div>
                </div>
                {/* divider end */}

                {/* Content */}
                <div className="w-full flex flex-col my-5">
                  <div className="p-4">
                    <Image src="https://res.cloudinary.com/dz7zc7qvb/image/upload/v1756453318/Lounge_agqdhy.jpg" className='w-full object-cover rounded-xl h-96' alt='Nook Image' width={300} height={200} />
                  </div>
                  {/* content */}
                  <div className="flex flex-col gap-2 p-4">
                    <div className="text-lg lg:text-2xl font-medium font-serif">
                      Amani (Peace)
                    </div>
                    <div className="text-md">
                      A soothing sanctuary that embodies calm. Amani offers a
                      restful space for quiet work, relaxation, or peaceful
                      concentration.
                    </div>
                    {/* testimonial start */}
                    <div className="mt-4 p-4 rounded-xl border-2 border-white bg-[#f6f4ed]">
                      <div className="flex flex-col gap-4">
                        <div>
                          “Every detail from concept to execution was flawless.
                          The space feels both elevated and deeply personal.”
                        </div>
                        <div className="flex gap-4">
                          <Avatar className="rounded-full">
                            <AvatarImage
                              src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YXZhdGFyfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60"
                              alt="Avatar image"
                            />
                            <AvatarFallback>ER</AvatarFallback>
                          </Avatar> 
                          <div>Sarah K, Physiotherapist</div>
                        </div>
                        <div className="flex gap-2 text-green-900">
                          <FaStar />
                          <FaStar />
                          <FaStar />
                          <FaStar />
                          <FaStar />
                        </div>
                      </div>
                    </div>
                    {/* testimonial end */}
                    {/* button */}
                    <div className='my-2 flex items-center justify-center'>
                      <button className="w-full border-2 border-white bg-[#f6f4ed] text-center text-green-900 px-6 py-3 rounded-full flex gap-2 items-center hover:gap-3 transition-all duration-300 ease-in-out">
                        View Amani 
                        <PiArrowUpRightBold className='text-center' />
                      </button>
                    </div>
                    {/* button end */}
                  </div>
                  {/* content end */}
                </div>
              </div>
            </div>
            {/* End of card 1 */}

            {/* card 1 */}
            <div
            className="rounded-2xl bg-white border-2 border-gray-400 gap-2 p-1 mb-10"
            id="spaces"
            >
              <div className="flex flex-col gap-2 m-1 bg-[#ecebe4] rounded-xl p-2">

                {/* divider start */}
                <div className="p-2 w-full flex justify-between items-center">
                  <div className="w-4/5 h-0.5 bg-[#e0dfd8]"></div>
                  <div className="flex gap-2"> 
                    <div className="w-6 h-6 rounded-full bg-[#e0dfd8]"></div>
                    <div className="w-6 h-6 rounded-full bg-[#e0dfd8]"></div>                  
                  </div>
                </div>
                {/* divider end */}

                {/* Content */}
                <div className="w-full flex flex-col my-5">
                  <div className="p-4">
                    <Image src="https://res.cloudinary.com/dz7zc7qvb/image/upload/v1756453318/Lounge_agqdhy.jpg" className='w-full object-cover rounded-xl h-96' alt='Nook Image' width={300} height={200} />
                  </div>
                  {/* content */}
                  <div className="flex flex-col gap-2 p-4">
                    <div className="text-lg lg:text-2xl font-medium font-serif">
                      Amani (Peace)
                    </div>
                    <div className="text-md">
                      A soothing sanctuary that embodies calm. Amani offers a
                      restful space for quiet work, relaxation, or peaceful
                      concentration.
                    </div>
                    {/* testimonial start */}
                    <div className="mt-4 p-4 rounded-xl border-2 border-white bg-[#f6f4ed]">
                      <div className="flex flex-col gap-4">
                        <div>
                          “Every detail from concept to execution was flawless.
                          The space feels both elevated and deeply personal.”
                        </div>
                        <div className="flex gap-4">
                          <Avatar className="rounded-full">
                            <AvatarImage
                              src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YXZhdGFyfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60"
                              alt="Avatar image"
                            />
                            <AvatarFallback>ER</AvatarFallback>
                          </Avatar> 
                          <div>Sarah K, Physiotherapist</div>
                        </div>
                        <div className="flex gap-2 text-green-900">
                          <FaStar />
                          <FaStar />
                          <FaStar />
                          <FaStar />
                          <FaStar />
                        </div>
                      </div>
                    </div>
                    {/* testimonial end */}
                    {/* button */}
                    <div className='my-2 flex items-center justify-center'>
                      <button className="w-full border-2 border-white bg-[#f6f4ed] text-center text-green-900 px-6 py-3 rounded-full flex gap-2 items-center hover:gap-3 transition-all duration-300 ease-in-out">
                        View Amani 
                        <PiArrowUpRightBold className='text-center' />
                      </button>
                    </div>
                    {/* button end */}
                  </div>
                  {/* content end */}
                </div>
              </div>
            </div>
            {/* End of card 1 */}

            {/* card 1 */}
            <div
            className="rounded-2xl bg-white border-2 border-gray-400 gap-2 p-1 mb-10"
            id="spaces"
            >
              <div className="flex flex-col gap-2 m-1 bg-[#ecebe4] rounded-xl p-2">

                {/* divider start */}
                <div className="p-2 w-full flex justify-between items-center">
                  <div className="w-4/5 h-0.5 bg-[#e0dfd8]"></div>
                  <div className="flex gap-2"> 
                    <div className="w-6 h-6 rounded-full bg-[#e0dfd8]"></div>
                    <div className="w-6 h-6 rounded-full bg-[#e0dfd8]"></div>                  
                  </div>
                </div>
                {/* divider end */}

                {/* Content */}
                <div className="w-full flex flex-col my-5">
                  <div className="p-4">
                    <Image src="https://res.cloudinary.com/dz7zc7qvb/image/upload/v1756453318/Lounge_agqdhy.jpg" className='w-full object-cover rounded-xl h-96' alt='Nook Image' width={300} height={200} />
                  </div>
                  {/* content */}
                  <div className="flex flex-col gap-2 p-4">
                    <div className="text-lg lg:text-2xl font-medium font-serif">
                      Amani (Peace)
                    </div>
                    <div className="text-md">
                      A soothing sanctuary that embodies calm. Amani offers a
                      restful space for quiet work, relaxation, or peaceful
                      concentration.
                    </div>
                    {/* testimonial start */}
                    <div className="mt-4 p-4 rounded-xl border-2 border-white bg-[#f6f4ed]">
                      <div className="flex flex-col gap-4">
                        <div>
                          “Every detail from concept to execution was flawless.
                          The space feels both elevated and deeply personal.”
                        </div>
                        <div className="flex gap-4">
                          <Avatar className="rounded-full">
                            <AvatarImage
                              src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YXZhdGFyfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60"
                              alt="Avatar image"
                            />
                            <AvatarFallback>ER</AvatarFallback>
                          </Avatar> 
                          <div>Sarah K, Physiotherapist</div>
                        </div>
                        <div className="flex gap-2 text-green-900">
                          <FaStar />
                          <FaStar />
                          <FaStar />
                          <FaStar />
                          <FaStar />
                        </div>
                      </div>
                    </div>
                    {/* testimonial end */}
                    {/* button */}
                    <div className='my-2 flex items-center justify-center'>
                      <button className="w-full border-2 border-white bg-[#f6f4ed] text-center text-green-900 px-6 py-3 rounded-full flex gap-2 items-center hover:gap-3 transition-all duration-300 ease-in-out">
                        View Amani 
                        <PiArrowUpRightBold className='text-center' />
                      </button>
                    </div>
                    {/* button end */}
                  </div>
                  {/* content end */}
                </div>
              </div>
            </div>
            {/* End of card 1 */}

            {/* card 1 */}
            <div
            className="rounded-2xl bg-white border-2 border-gray-400 gap-2 p-1 mb-10"
            id="spaces"
            >
              <div className="flex flex-col gap-2 m-1 bg-[#ecebe4] rounded-xl p-2">

                {/* divider start */}
                <div className="p-2 w-full flex justify-between items-center">
                  <div className="w-4/5 h-0.5 bg-[#e0dfd8]"></div>
                  <div className="flex gap-2"> 
                    <div className="w-6 h-6 rounded-full bg-[#e0dfd8]"></div>
                    <div className="w-6 h-6 rounded-full bg-[#e0dfd8]"></div>                  
                  </div>
                </div>
                {/* divider end */}

                {/* Content */}
                <div className="w-full flex flex-col my-5">
                  <div className="p-4">
                    <Image src="https://res.cloudinary.com/dz7zc7qvb/image/upload/v1756453318/Lounge_agqdhy.jpg" className='w-full object-cover rounded-xl h-96' alt='Nook Image' width={300} height={200} />
                  </div>
                  {/* content */}
                  <div className="flex flex-col gap-2 p-4">
                    <div className="text-lg lg:text-2xl font-medium font-serif">
                      Amani (Peace)
                    </div>
                    <div className="text-md">
                      A soothing sanctuary that embodies calm. Amani offers a
                      restful space for quiet work, relaxation, or peaceful
                      concentration.
                    </div>
                    {/* testimonial start */}
                    <div className="mt-4 p-4 rounded-xl border-2 border-white bg-[#f6f4ed]">
                      <div className="flex flex-col gap-4">
                        <div>
                          “Every detail from concept to execution was flawless.
                          The space feels both elevated and deeply personal.”
                        </div>
                        <div className="flex gap-4">
                          <Avatar className="rounded-full">
                            <AvatarImage
                              src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YXZhdGFyfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60"
                              alt="Avatar image"
                            />
                            <AvatarFallback>ER</AvatarFallback>
                          </Avatar> 
                          <div>Sarah K, Physiotherapist</div>
                        </div>
                        <div className="flex gap-2 text-green-900">
                          <FaStar />
                          <FaStar />
                          <FaStar />
                          <FaStar />
                          <FaStar />
                        </div>
                      </div>
                    </div>
                    {/* testimonial end */}
                    {/* button */}
                    <div className='my-2 flex items-center justify-center'>
                      <button className="w-full border-2 border-white bg-[#f6f4ed] text-center text-green-900 px-6 py-3 rounded-full flex gap-2 items-center hover:gap-3 transition-all duration-300 ease-in-out">
                        View Amani 
                        <PiArrowUpRightBold className='text-center' />
                      </button>
                    </div>
                    {/* button end */}
                  </div>
                  {/* content end */}
                </div>
              </div>
            </div>
            {/* End of card 1 */}

          </div>
        </div>
    
      </div>
    </section>
  )
}

export default NooksPage
"use client";

import React from 'react'
import Image from "next/image";
import Link from "next/link";
import { FaStar } from "react-icons/fa";
import { PiArrowUpRightBold } from "react-icons/pi";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const NooksPage = () => {
  return (
    <section>
      <div className='flex flex-col justify-center items-center gap-8 md:mx-10 lg:mx-36 mx-4'>
        <div className='bg-linear-180 from-[#ecebe4e7] to-[#f7f4f200] rounded-4xl p-4 py-10 md:p-7 lg:p-28'>
          {/* header text */}
          <div className='flex flex-col gap-4 items-center'>
            <h1 className='text-3xl lg:text-6xl font-bold gap-2 font-serif'>Explore Our Nooks</h1>
            <p className='text-sm lg:text-lg text-center mb-10 lg:w-2/3'>Every room is thoughtfully designed to blend serenity, ambience, and function. Inspired by earth tones and natural textures, our spaces are equipped with cozy recliner seats, floor pillows, soft blankets, stress balls, concentration mazes, coloring activities, puzzles, and word searches, all to encourage calm, creativity, and reflection.
            </p>
          </div>
          {/* cards */}
          <div className='grid md:grid-cols-2 gap-4'>

            {/* card 1 */}
            <div
            className="w-full bg-white rounded-3xl border-2 border-gray-300 p-1"
            id="spaces"
            >
              <div className="flex flex-col gap-2 m-1 bg-[#ecebe4] rounded-xl p-1">

                {/* divider start */}
                <div className="p-2 w-full flex justify-between items-center">
                  <div className="w-4/5 h-0.5 bg-[#e0dfd8]"></div>
                  <div className="flex gap-2"> 
                    <div className="w-4 lg:w-6 h-4 lg:h-6 rounded-full bg-[#e0dfd8]"></div>
                    <div className="w-4 lg:w-6 h-4 lg:h-6 rounded-full bg-[#e0dfd8]"></div>                  
                  </div>
                </div>
                
                {/* divider end */}

                {/* Content */}
                <div className="w-full flex flex-col my-2">
                  <div className="p-2 lg:p-4">
                    <Image src="https://res.cloudinary.com/dz7zc7qvb/image/upload/v1761428815/DSC06683_vfjnim.jpg" className='w-full object-cover rounded-xl h-48 lg:h-96' alt='Nook Image' width={300} height={200} loading="lazy" />
                  </div>
                  {/* content */}
                  <div className="flex flex-col gap-2 p-2 lg:p-4">
                    <div className="text-md lg:text-xl font-bold font-serif">
                      Mwanga (Light)
                    </div>
                    <div className="text-sm lg:text-lg">
                      A bright and uplifting nook that sparks creativity and clarity. Perfect for journaling, planning, or reflection, Mwanga inspires fresh ideas and mindful moments.
                    </div>
                    {/* button */}
                    <div className='my-2 flex items-center justify-center'>
                      <button className="w-full border-2 text-sm lg:text-lg border-white bg-[#f6f4ed] text-center text-green-900 px-6 py-3 rounded-full flex justify-center gap-2 items-center hover:gap-3 transition-all duration-300 ease-in-out">
                        <Link href="/mwanga">View Mwanga </Link>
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

            {/* card 2 */}
            <div
            className="w-full bg-white rounded-3xl border-2 border-gray-300 p-1"
            id="spaces"
            >
              <div className="flex flex-col gap-2 m-1 bg-[#ecebe4] rounded-xl p-1">

                {/* divider start */}
                <div className="p-2 w-full flex justify-between items-center">
                  <div className="w-4/5 h-0.5 bg-[#e0dfd8]"></div>
                  <div className="flex gap-2"> 
                    <div className="w-4 lg:w-6 h-4 lg:h-6 rounded-full bg-[#e0dfd8]"></div>
                    <div className="w-4 lg:w-6 h-4 lg:h-6 rounded-full bg-[#e0dfd8]"></div>                  
                  </div>
                </div>
                
                {/* divider end */}

                {/* Content */}
                <div className="w-full flex flex-col my-2">
                  <div className="p-2 lg:p-4">
                    <Image src="https://res.cloudinary.com/dz7zc7qvb/image/upload/v1761492272/DSC06616_gfalnb.jpg" className='w-full object-cover rounded-xl h-48 lg:h-96' alt='Nook Image' width={300} height={200} loading="lazy" />
                  </div>
                  {/* content */}
                  <div className="flex flex-col gap-2 p-2 lg:p-4">
                    <div className="text-md lg:text-xl font-bold font-serif">
                      Amani (Peace)
                    </div>
                    <div className="text-sm lg:text-lg">
                      A soothing sanctuary that embodies calm. It offers a restful space for quiet work, relaxation, or peaceful concentration, promoting a sense of tranquility and focus.
                    </div>
                    {/* button */}
                    <div className='my-2 flex items-center justify-center'>
                      <button className="w-full border-2 text-sm lg:text-lg border-white bg-[#f6f4ed] text-center text-green-900 px-6 py-3 rounded-full flex justify-center gap-2 items-center hover:gap-3 transition-all duration-300 ease-in-out">
                        <Link href="/amani">View Amani</Link> 
                        <PiArrowUpRightBold className='text-center' />
                      </button>
                    </div>
                    {/* button end */}
                  </div>
                  {/* content end */}
                </div>
              </div>
            </div>
            {/* End of card 2 */}

            {/* card 3 */}
            <div
            className="w-full bg-white rounded-3xl border-2 border-gray-300 p-1"
            id="spaces"
            >
              <div className="flex flex-col gap-2 m-1 bg-[#ecebe4] rounded-xl p-1">

                {/* divider start */}
                <div className="p-2 w-full flex justify-between items-center">
                  <div className="w-4/5 h-0.5 bg-[#e0dfd8]"></div>
                  <div className="flex gap-2"> 
                    <div className="w-4 lg:w-6 h-4 lg:h-6 rounded-full bg-[#e0dfd8]"></div>
                    <div className="w-4 lg:w-6 h-4 lg:h-6 rounded-full bg-[#e0dfd8]"></div>                  
                  </div>
                </div>
                
                {/* divider end */}

                {/* Content */}
                <div className="w-full flex flex-col my-2">
                  
                  <div className="p-2 lg:p-4">

                    <Image src="https://res.cloudinary.com/dz7zc7qvb/image/upload/v1761428731/DSC06569_rbybww.jpg" className='w-full object-cover rounded-xl h-48 lg:h-96' alt='Nook Image' width={300} height={200} loading="lazy" />
                  </div>
                  {/* content */}
                  <div className="flex flex-col gap-2 p-2 lg:p-4">
                    <div className="text-md lg:text-xl font-bold font-serif">
                      Imani (Faith)
                    </div>
                    <div className="text-sm lg:text-lg">
                      A nurturing nook that grounds and reassures. Ideal for reflection and self-discovery, Imani encourages openness, inner balance, and mindful planning for a centered mind.
                    </div>

                    {/* button */}
                    <div className='my-2 flex items-center justify-center'>
                      <button className="w-full border-2 text-sm lg:text-lg border-white bg-[#f6f4ed] text-center text-green-900 px-6 py-3 rounded-full flex justify-center gap-2 items-center hover:gap-3 transition-all duration-300 ease-in-out">
                        <Link href="/imani">View Imani</Link> 
                        <PiArrowUpRightBold className='text-center' />
                      </button>
                    </div>
                    {/* button end */}
                  </div>
                  {/* content end */}
                </div>
              </div>
            </div>
            {/* End of card 3 */}

            {/* card 4 */}
            <div
            className="w-full bg-white rounded-3xl border-2 border-gray-300 p-1"
            id="spaces"
            >
              <div className="flex flex-col gap-2 m-1 bg-[#ecebe4] rounded-xl p-1">

                {/* divider start */}
                <div className="p-2 w-full flex justify-between items-center">
                  <div className="w-4/5 h-0.5 bg-[#e0dfd8]"></div>
                  <div className="flex gap-2"> 
                    <div className="w-4 lg:w-6 h-4 lg:h-6 rounded-full bg-[#e0dfd8]"></div>
                    <div className="w-4 lg:w-6 h-4 lg:h-6 rounded-full bg-[#e0dfd8]"></div>                  
                  </div>
                </div>
                
                {/* divider end */}

                {/* Content */}
                <div className="w-full flex flex-col my-2">
                  <div className="p-2 lg:p-4">
                    <Image src="https://res.cloudinary.com/dz7zc7qvb/image/upload/v1761428810/DSC06547_jfjw4g.jpg" className='w-full object-cover rounded-xl h-48 lg:h-96' alt='Nook Image' width={300} height={200} loading="lazy" />
                  </div>
                  {/* content */}
                  <div className="flex flex-col gap-2 p-2 lg:p-4">
                    <div className="text-md lg:text-xl font-bold font-serif">
                      Baraka (Blessing)
                    </div>
                    <div className="text-sm lg:text-lg">
                      A bold yet serene space with a masculine touch, designed for focus and strength. Baraka is perfect for deep work, strategic planning, or creative exploration and discovery.
                    </div>

                    {/* button */}
                    <div className='my-2 flex items-center justify-center'>
                      <button className="w-full border-2 text-sm lg:text-lg border-white bg-[#f6f4ed] text-center text-green-900 px-6 py-3 rounded-full flex justify-center gap-2 items-center hover:gap-3 transition-all duration-300 ease-in-out">
                        <Link href="/baraka">View Baraka</Link> 
                        <PiArrowUpRightBold className='text-center' />
                      </button>
                    </div>
                    {/* button end */}
                  </div>
                  {/* content end */}
                </div>
              </div>
            </div>
            {/* End of card 4 */}

            {/* card 5 */}
            <div
            className="w-full bg-white rounded-3xl border-2 border-gray-300 p-1"
            id="spaces"
            >
              <div className="flex flex-col gap-2 m-1 bg-[#ecebe4] rounded-xl p-1">

                {/* divider start */}
                <div className="p-2 w-full flex justify-between items-center">
                  <div className="w-4/5 h-0.5 bg-[#e0dfd8]"></div>
                  <div className="flex gap-2"> 
                    <div className="w-4 lg:w-6 h-4 lg:h-6 rounded-full bg-[#e0dfd8]"></div>
                    <div className="w-4 lg:w-6 h-4 lg:h-6 rounded-full bg-[#e0dfd8]"></div>                  
                  </div>
                </div>
                
                {/* divider end */}

                {/* Content */}
                <div className="w-full flex flex-col my-2">
                  <div className="p-2 lg:p-4">
                    <Image src="https://res.cloudinary.com/dz7zc7qvb/image/upload/v1761428731/DSC06569_rbybww.jpg" className='w-full object-cover rounded-xl h-48 lg:h-96' alt='Nook Image' width={300} height={200} loading="lazy" />
                  </div>
                  {/* content */}
                  <div className="flex flex-col gap-2 p-2 lg:p-4">
                    <div className="text-md lg:text-xl font-bold font-serif">
                      Shangwe (Joy)
                    </div>
                    <div className="text-sm lg:text-lg">
                      A restorative nook for rest and renewal. While it supports work and journaling, Shangwe is suited for quiet pauses, relaxation, and joyful unwinding, promoting a sense of calm.
                    </div>
                    {/* button */}
                    <div className='my-2 flex items-center justify-center'>
                      <button className="w-full border-2 text-sm lg:text-lg border-white bg-[#f6f4ed] text-center text-green-900 px-6 py-3 rounded-full flex justify-center gap-2 items-center hover:gap-3 transition-all duration-300 ease-in-out">
                        <Link href="/shangwe">View Shangwe</Link> 
                        <PiArrowUpRightBold className='text-center' />
                      </button>
                    </div>
                    {/* button end */}
                  </div>
                  {/* content end */}
                </div>
              </div>
            </div>
            {/* End of card 5 */}

            {/* card 6 */}
            <div
            className="w-full bg-white rounded-3xl border-2 border-gray-300 p-1"
            id="spaces"
            >
              <div className="flex flex-col gap-2 m-1 bg-[#ecebe4] rounded-xl p-1">

                {/* divider start */}
                <div className="p-2 w-full flex justify-between items-center">
                  <div className="w-4/5 h-0.5 bg-[#e0dfd8]"></div>
                  <div className="flex gap-2"> 
                    <div className="w-4 lg:w-6 h-4 lg:h-6 rounded-full bg-[#e0dfd8]"></div>
                    <div className="w-4 lg:w-6 h-4 lg:h-6 rounded-full bg-[#e0dfd8]"></div>                  
                  </div>
                </div>
                
                {/* divider end */}

                {/* Content */}
                <div className="w-full flex flex-col my-2">
                  <div className="p-2 lg:p-4">
                    <Image src="https://res.cloudinary.com/dz7zc7qvb/image/upload/v1761428958/DSC02306_dks6lt.jpg" className='w-full object-cover rounded-xl h-48 lg:h-96' alt='Nook Image' width={300} height={200} loading="lazy" />
                  </div>
                  {/* content */}
                  <div className="flex flex-col gap-2 p-2 lg:p-4">
                    <div className="text-md lg:text-xl font-bold font-serif">
                      Tumaini (Hope)
                    </div>
                    <div className="text-sm lg:text-lg">
                      A dedicated space for personal therapy sessions and coaching. Tumaini’s supportive ambience encourages safe, open, and transformative conversations, fostering growth.
                    </div>
                    {/* button */}
                    <div className='my-2 flex items-center justify-center'>
                      <button className="w-full border-2 text-sm lg:text-lg border-white bg-[#f6f4ed] text-center text-green-900 px-6 py-3 rounded-full flex justify-center gap-2 items-center hover:gap-3 transition-all duration-300 ease-in-out">
                        <Link href="/tumaini">View Tumaini</Link> 
                        <PiArrowUpRightBold className='text-center' />
                      </button>
                    </div>
                    {/* button end */}
                  </div>
                  {/* content end */}
                </div>
              </div>
            </div>
            {/* End of card 6 */}

            {/* card 7 */}
            <div
            className="w-full bg-white rounded-3xl border-2 border-gray-300 p-1"
            id="spaces"
            >
              <div className="flex flex-col gap-2 m-1 bg-[#ecebe4] rounded-xl p-1">

                {/* divider start */}
                <div className="p-2 w-full flex justify-between items-center">
                  <div className="w-4/5 h-0.5 bg-[#e0dfd8]"></div>
                  <div className="flex gap-2"> 
                    <div className="w-4 lg:w-6 h-4 lg:h-6 rounded-full bg-[#e0dfd8]"></div>
                    <div className="w-4 lg:w-6 h-4 lg:h-6 rounded-full bg-[#e0dfd8]"></div>                  
                  </div>
                </div>
                
                {/* divider end */}

                {/* Content */}
                <div className="w-full flex flex-col my-2">
                  <div className="p-2 lg:p-4">
                    <Image src="https://res.cloudinary.com/dz7zc7qvb/image/upload/v1761428813/DSC06696_bb0jvd.jpg" className='w-full object-cover rounded-xl h-48 lg:h-96' alt='Nook Image' width={300} height={200} loading="lazy" />
                  </div>
                  {/* content */}
                  <div className="flex flex-col gap-2 p-2 lg:p-4">
                    <div className="text-md lg:text-xl font-bold font-serif">
                      The Cozy Lounge
                    </div>
                    <div className="text-sm lg:text-lg">
                      Guests are welcomed into our Cozy Lounge, a warm reception space for comfort and ease. Here, you can settle in, unwind, and gently transition into your chosen nook.
                    </div>

                    {/* button */}
                    <div className='my-2 flex items-center justify-center'>
                      <button className="w-full border-2 text-sm lg:text-lg border-white bg-[#f6f4ed] text-center text-green-900 px-6 py-3 rounded-full flex justify-center gap-2 items-center hover:gap-3 transition-all duration-300 ease-in-out">
                        <Link href="/cozy-lounge">View The Cozy Lounge</Link> 
                        <PiArrowUpRightBold className='text-center' />
                      </button>
                    </div>
                    {/* button end */}
                  </div>
                  {/* content end */}
                </div>
              </div>
            </div>
            {/* End of card 7 */}

            {/* card 8 */}
            <div
            className="w-full bg-white rounded-3xl border-2 border-gray-300 p-1"
            id="spaces"
            >
              <div className="flex flex-col gap-2 m-1 bg-[#ecebe4] rounded-xl p-1">

                {/* divider start */}
                <div className="p-2 w-full flex justify-between items-center">
                  <div className="w-4/5 h-0.5 bg-[#e0dfd8]"></div>
                  <div className="flex gap-2"> 
                    <div className="w-4 lg:w-6 h-4 lg:h-6 rounded-full bg-[#e0dfd8]"></div>
                    <div className="w-4 lg:w-6 h-4 lg:h-6 rounded-full bg-[#e0dfd8]"></div>                  
                  </div>
                </div>
                
                {/* divider end */}

                {/* Content */}
                <div className="w-full flex flex-col my-2">
                  <div className="p-2 lg:p-4">
                    <Image src="https://res.cloudinary.com/dz7zc7qvb/image/upload/v1761428902/DSC06604_c49am9.jpg" className='w-full object-cover rounded-xl h-48 lg:h-96' alt='Nook Image' width={300} height={200} loading="lazy" />
                  </div>
                  {/* content */}
                  <div className="flex flex-col gap-2 p-2 lg:p-4">
                    <div className="text-md lg:text-xl font-bold font-serif">
                      Additional Amenities
                    </div>
                    <div className="text-sm lg:text-lg">
                      At Eden Wellness Nooks, we’ve thoughtfully designed our spaces to nurture calm, comfort, and creativity. As part of your booking, you’ll have access to a range of amenities.
                    </div>

                    {/* button */}
                    <div className='my-2 flex items-center justify-center'>
                      <button className="w-full border-2 text-sm lg:text-lg border-white bg-[#f6f4ed] text-center text-green-900 px-6 py-3 rounded-full flex justify-center gap-2 items-center hover:gap-3 transition-all duration-300 ease-in-out">
                        <Link href="/additional-amenities">View Additional Amenities</Link> 
                        <PiArrowUpRightBold className='text-center' />
                      </button>
                    </div>
                    {/* button end */}
                  </div>
                  {/* content end */}
                </div>
              </div>
            </div>
            {/* End of card 8 */}

          </div>
        </div>
    
      </div>
    </section>
  )
}

export default NooksPage
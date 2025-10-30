import Link from 'next/link'
import React from 'react'
import Image from 'next/image'
import { CgEditBlackPoint } from "react-icons/cg";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import LazyVideo from '@/components/LazyVideo';
import { FaArrowRight, FaStar } from 'react-icons/fa'
import { RxArrowRight } from 'react-icons/rx';

const BarakaPage = () => {
  return (
    <section>
      <div className="flex flex-col justify-center items-center gap-8 md:mx-10 lg:mx-36 mx-4">
        <div className="bg-linear-180 from-[#ecebe4e7] to-[#f7f4f200] rounded-4xl p-4 py-10 md:p-7 lg:p-28">
          {/* header text */}
          <div className="w-full flex flex-col lg:flex-row gap-4 justify-between items-center mb-4">
            <div className='flex flex-col items-start w-full lg:w-1/2'>
              <h1 className="text-3xl lg:text-4xl font-serif text-center">
                Baraka (Blessing)
              </h1>
              {/* description */}
              <div className="text-sm lg:text-lg text-justify text-gray-700 mt-4">
                A bold yet serene space with a masculine touch, designed for focus and strength. Baraka is perfect for deep work, strategic planning, or creative exploration and discovery.
              </div>
            </div>
            {/* toc */}
            <div className="bg-[#f7f5ef] border-2 border-white p-6 flex flex-col gap-2 rounded-2xl w-full lg:w-1/3">
              <div className="border-b-2 border-gray-200 py-2">
                <Link href="#mwanga-introduction">Introduction </Link>
              </div>
              <div className="border-b-2 border-gray-200 py-2">
                <Link href="#mwanga-content">Content </Link>
              </div>
              <div className="py-2">
                <Link href="#mwanga-book">Book Baraka </Link>
              </div>
            </div>
            
          </div>
          {/* images */}
          {/* card 1 */}
          <div
          className="w-full bg-white rounded-3xl border-2 border-gray-300 p-1 my-4"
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
              <div className="w-full my-2">
                <div className="p-2 lg:p-4 flex flex-col gap-4 lg:flex-row">
                  <LazyVideo src="https://res.cloudinary.com/dz7zc7qvb/video/upload/v1761803808/Baraka_-_Made_with_Clipchamp_dwxmxk.mp4" className='w-full object-cover rounded-xl h-48 lg:h-96'  width={300}height={200} autoPlay muted loop playsInline />
                  <Image src="https://res.cloudinary.com/dz7zc7qvb/image/upload/v1761428810/DSC06547_jfjw4g.jpg" className='w-full object-cover rounded-xl h-48 lg:h-96' alt='Nook Image' width={300} height={200} loading="lazy" />
                </div>
              </div>
            </div>
          </div>
          {/* End of card 1 */}
          
          {/* Introduction */}
          <div id='mwanga-introduction' className='w-full flex flex-col lg:flex-row justify-between items-start gap-4 py-4 lg:py-16 border-b-2 border-gray-300'>
            {/* button */}
            <div className='my-2 flex items-center justify-center lg:w-1/3'>
              <button className="border-2 text-sm lg:text-lg border-white bg-[#f6f4ed] text-center text-green-900 px-6 py-3 rounded-full flex justify-center gap-2 items-center hover:gap-3 transition-all duration-300 ease-in-out">
                <CgEditBlackPoint />
                Introduction
              </button>
            </div>
            {/* button end */}            
            <div className='text-sm lg:text-lg lg:w-2/3'>
              Baraka, meaning "Blessing" in Swahili, is a nook that embodies strength, focus, and purposeful energy. This space is designed for individuals seeking a sanctuary where they can channel their inner power and clarity. With its bold yet serene ambiance, Baraka offers an ideal environment for deep work, strategic planning, or creative exploration. The nook features a harmonious blend of earthy tones and rich textures, creating a masculine yet inviting atmosphere. Natural light filters through large windows, illuminating the space and fostering a sense of calm determination. Thoughtfully selected furnishings provide both comfort and functionality, allowing you to settle in and focus on your goals.
            </div>
          </div>

          {/* Content */}
          <div id='mwanga-content' className='w-full flex flex-col lg:flex-row justify-between items-start gap-4 py-4 lg:py-16 '>
            {/* button */}
            <div className='my-2 flex items-center justify-center lg:w-1/3'>
              <button className="border-2 text-sm lg:text-lg border-white bg-[#f6f4ed] text-center text-green-900 px-6 py-3 rounded-full flex justify-center gap-2 items-center hover:gap-3 transition-all duration-300 ease-in-out">
                <CgEditBlackPoint />
                Content
              </button>
            </div>
            {/* button end */}            
            <div className='text-sm lg:text-lg lg:w-2/3 flex flex-col gap-2 lg:gap-4'>
              <p>Baraka, meaning “Blessing” in Swahili, was created for those seeking focus, strength, and a sense of grounded purpose. This thoughtfully designed space embodies quiet power — a place where clarity meets calm, and productivity feels effortless.</p>

              <p>Baraka’s atmosphere is both bold and serene, blending earthy tones, textured finishes, and natural light to create an environment that inspires confidence and composure. The energy here feels steady and empowering, making it the perfect setting for deep work, strategic thinking, or creative breakthroughs. Whether you are refining ideas, planning your next move, or simply centering yourself before a big decision, Baraka provides the calm determination you need to stay aligned and intentional.</p>

              <p>This nook is best suited for focused work, strategic planning, journaling, and goal setting. Every element — from the balanced lighting to the comfortable, functional furnishings — is designed to support flow and concentration while nurturing a quiet sense of strength.</p>

              <p>Step into Baraka and allow its grounding energy to remind you that true productivity begins with presence, and purpose thrives in stillness.</p>
            </div>
          </div>

          {/* card 2 */}
          <div
          className="w-full bg-white rounded-3xl border-2 border-gray-300 p-1 my-4 mb-4 lg:mb-16"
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
              <div className="w-full my-2">
                <div className="p-2 lg:p-4 flex flex-col gap-4 lg:flex-row">
                  <Image src="https://res.cloudinary.com/dz7zc7qvb/image/upload/v1761428887/DSC06648_y4k7rd.jpg" className='w-full object-cover rounded-xl h-48 lg:h-96' alt='Nook Image' width={300}height={200} loading="lazy" />
                  <Image src="https://res.cloudinary.com/dz7zc7qvb/image/upload/v1761428811/DSC06552_tmmh8f.jpg" className='w-full object-cover rounded-xl h-48 lg:h-96' alt='Nook Image' width={300} height={200} loading="lazy" />
                </div>
              </div>
            </div>
          </div>
          {/* End of card 2 */}

          {/* Book Mwanga */}
          <div id='mwanga-book' className='w-full flex flex-col lg:flex-row justify-between items-start gap-4 py-4 lg:py-16 border-t-2 border-gray-300'>
            {/* button */}
            <div className='my-2 flex items-center justify-center lg:w-1/3'>
              <button className="border-2 text-sm lg:text-lg border-white bg-[#f6f4ed] text-center text-green-900 px-6 py-3 rounded-full flex justify-center gap-2 items-center hover:gap-3 transition-all duration-300 ease-in-out">
                <CgEditBlackPoint />
                Book Baraka
              </button>
            </div>
            {/* button end */}            
            <div className='text-sm lg:text-lg lg:w-2/3'>
              <div className='flex flex-col gap-2'>
                {/* review */}
                <div className='flex flex-col gap-4 bg-[#f6f4ed] p-6 rounded-xl mb-4'>
                  <div className='text-md'>
                    Baraka gave me the focus and clarity I’ve been missing. The space feels powerful yet calming, helping me organize my thoughts and plan with a renewed sense of direction and confidence.
                  </div>
                  <div className='w-full my-2 h-0.5 bg-gray-200'></div>
                  <div className="flex gap-4">
                    <Avatar className="rounded-full">
                      <AvatarImage
                        src="https://res.cloudinary.com/dz7zc7qvb/image/upload/v1761543861/52081_frziwm.jpg"
                        alt="Avatar"
                      />
                      <AvatarFallback>ER</AvatarFallback>
                    </Avatar> 
                    <div className='text-md'>
                      <div className='font-bold'>
                        James Mwangi
                      </div>
                      <div className='text-sm text-gray-600'>
                        Entrepreneur, Nairobi Kenya.
                      </div>
                    </div>
                  </div>
                  <div>
                    {/* rating */}
                    <div className="flex gap-4 items-center text-gray-700">
                      <div className="flex gap-2 text-green-900 ">
                        <FaStar />
                        <FaStar />
                        <FaStar />
                        <FaStar />
                        <FaStar />
                      </div>
                      <div className="h-0.5 bg-gray-200 w-full"></div>
                    </div>                    
                  </div>                  
                  
                </div>
                <div className='text-sm lg:text-lg'>
                  To experience the uplifting ambiance of the Baraka nook, simply <Link href="/book" className="text-green-900 underline">book your session </Link> through our website. Baraka is available for individual use, providing a bright and inspiring space for your personal growth and creativity.
                </div>
                <div className='flex gap-4 my-4'>
                  <Link href="/book" className='text-white text-sm lg:text-lg px-6 py-3 rounded-full flex gap-2 items-center p-4 bg-green-900 border-white border-2 shadow-md hover:gap-3 transition-all duration-300 ease-in-out'>
                    Book now
                    <RxArrowRight />
                  </Link>
                  <Link href="/our-nooks" className='text-green-900 shadow-md border-2 border-white text-sm lg:text-lg px-6 py-3 rounded-full flex gap-2 items-center bg-[#f6f4ed] hover:gap-3 transition-all duration-300 ease-in-out'>
                    See more nooks
                    <RxArrowRight />
                  </Link>
                </div>

              </div>
            </div>
          </div>


        </div>
      </div>
    </section>
  )
}

export default BarakaPage
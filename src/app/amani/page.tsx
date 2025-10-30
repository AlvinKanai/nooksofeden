import Link from 'next/link'
import React from 'react'
import Image from 'next/image'
import { CgEditBlackPoint } from "react-icons/cg";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import LazyVideo from '@/components/LazyVideo';
import { FaArrowRight, FaStar } from 'react-icons/fa'
import { RxArrowRight } from 'react-icons/rx';

const AmaniPage = () => {
  return (
    <section>
      <div className="flex flex-col justify-center items-center gap-8 md:mx-10 lg:mx-36 mx-4">
        <div className="bg-linear-180 from-[#ecebe4e7] to-[#f7f4f200] rounded-4xl p-4 py-10 md:p-7 lg:p-28">
          {/* header text */}
          <div className="w-full flex flex-col lg:flex-row gap-4 justify-between items-center mb-4">
            <div className='flex flex-col items-start w-full lg:w-1/2'>
              <h1 className="text-3xl lg:text-4xl font-serif text-center">
                Amani (Peace)
              </h1>
              {/* description */}
              <div className="text-sm lg:text-lg text-justify text-gray-700 mt-4">
                A soothing sanctuary that embodies calm. It offers a restful space for quiet work, relaxation, or peaceful concentration, promoting a sense of tranquility and focus.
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
                <Link href="#mwanga-book">Book Amani </Link>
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
                  <LazyVideo src="https://res.cloudinary.com/dz7zc7qvb/video/upload/v1761803784/Mwanga_-_Made_with_Clipchamp_st0o6m.mp4" className='w-full object-cover rounded-xl h-48 lg:h-96'  width={300}height={200} autoPlay muted loop playsInline />
                  <Image src="https://res.cloudinary.com/dz7zc7qvb/image/upload/v1761542950/DSC06639_wlbith.jpg" className='w-full object-cover rounded-xl h-48 lg:h-96' alt='Nook Image' width={300} height={200} loading="lazy" />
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
              Amani, meaning "Peace" in Swahili, is a tranquil nook designed to provide a serene escape from the hustle and bustle of daily life. This peaceful sanctuary offers a calming environment where you can unwind, meditate, or simply enjoy quiet moments of reflection. With its soothing ambiance and minimalist decor, Amani invites you to embrace stillness and find inner peace amidst the chaos.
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
              <p>Every space is designed with intention, and Amani, meaning “Peace” in Swahili, was created especially for those moments when life feels a little too loud. It’s your personal refuge, a serene nook where the world slows down and you can finally exhale.</p>

              <p>The atmosphere inside Amani is soft and soothing. Warm, natural tones and minimal décor create a quiet simplicity that instantly puts your mind at ease. The gentle lighting and uncluttered space allow you to breathe deeply, feel grounded, and let your thoughts settle into stillness. It’s a space that asks nothing of you, except to be present.</p>

              <p>Amani is best for moments that call for planning, focused work, creativity, or relaxation. Whether you’re setting new intentions, mapping out ideas, writing, meditating, or simply taking time to rest, this nook offers the perfect blend of calm and clarity. It’s a place where your thoughts can align and your mind can open, free from distraction and noise.</p>

              <p>Here, peace becomes personal. It’s not something you chase but something that quietly meets you the moment you step inside.</p>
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
                  <Image src="https://res.cloudinary.com/dz7zc7qvb/image/upload/v1761428898/DSC06636_znes9h.jpg" className='w-full object-cover rounded-xl h-48 lg:h-96' alt='Nook Image' width={300}height={200} loading="lazy" />
                  <Image src="https://res.cloudinary.com/dz7zc7qvb/image/upload/v1761542954/DSC06622_xb57hl.jpg" className='w-full object-cover rounded-xl h-48 lg:h-96' alt='Nook Image' width={300} height={200} loading="lazy" />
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
                Book Amani
              </button>
            </div>
            {/* button end */}            
            <div className='text-sm lg:text-lg lg:w-2/3'>
              <div className='flex flex-col gap-2'>
                {/* review */}
                <div className='flex flex-col gap-4 bg-[#f6f4ed] p-6 rounded-xl mb-4'>
                  <div className='text-md'>
                    Amani gave me the quiet focus I didn’t know I needed. The peaceful atmosphere helped me slow down, organize my thoughts, and find fresh inspiration for my next project.
                  </div>
                  <div className='w-full my-2 h-0.5 bg-gray-200'></div>
                  <div className="flex gap-4">
                    <Avatar className="rounded-full">
                      <AvatarImage
                        src="https://res.cloudinary.com/dz7zc7qvb/image/upload/v1761543889/african-young-woman-png-transparent-happy-face-portrait-cut-out_th9v2e.jpg"
                        alt="Avatar"
                      />
                      <AvatarFallback>MS</AvatarFallback>
                    </Avatar> 
                    <div className='text-md'>
                      <div className='font-bold'>Mary Smith</div>
                      <div className='text-sm text-gray-600'>Freelance Writer, Nairobi Kenya.</div>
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
                  To experience the uplifting ambiance of the Amani nook, simply <Link href="/book" className="text-green-900 underline">book your session </Link> through our website. Amani is available for individual use, providing a bright and inspiring space for your personal growth and creativity.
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

export default AmaniPage
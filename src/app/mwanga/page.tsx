import Link from 'next/link'
import React from 'react'
import Image from 'next/image'
import { CgEditBlackPoint } from "react-icons/cg";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import LazyVideo from '@/components/LazyVideo';
import { FaArrowRight, FaStar } from 'react-icons/fa'
import { RxArrowRight } from 'react-icons/rx';

const MwangaPage = () => {
  return (
    <section>
      <div className="flex flex-col justify-center items-center gap-8 md:mx-10 lg:mx-36 mx-4">
        <div className="bg-linear-180 from-[#ecebe4e7] to-[#f7f4f200] rounded-4xl p-4 py-10 md:p-7 lg:p-28">
          {/* header text */}
          <div className="w-full flex flex-col lg:flex-row gap-4 justify-between items-center mb-4">
            <div className='flex flex-col items-start w-full lg:w-1/2'>
              <h1 className="text-3xl lg:text-4xl font-serif text-center">
                Mwanga (Light)
              </h1>
              {/* description */}
              <div className="text-sm lg:text-lg text-justify text-gray-700 mt-4">
                A bright and uplifting nook that sparks creativity and clarity. Perfect for journaling, planning, or reflection, Mwanga inspires fresh ideas and mindful moments.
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
                <Link href="#mwanga-book">Book Mwanga </Link>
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
                  <LazyVideo src="https://res.cloudinary.com/dz7zc7qvb/video/upload/v1761803779/Amani_-_Made_with_Clipchamp_1_wa9rzn.mp4" className='w-full object-cover rounded-xl h-48 lg:h-96'  width={300}height={200} autoPlay muted loop playsInline />
                  <Image src="https://res.cloudinary.com/dz7zc7qvb/image/upload/v1761428815/DSC06683_vfjnim.jpg" className='w-full object-cover rounded-xl h-48 lg:h-96' alt='Nook Image' width={300} height={200} loading="lazy" />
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
              Mwanga, meaning "Light" in Swahili, is a nook designed to illuminate your mind and spirit. This bright and airy space is filled with natural light, creating an uplifting atmosphere that encourages creativity and clarity. Whether you're journaling your thoughts, planning your day, or simply reflecting, Mwanga provides the perfect environment to inspire fresh ideas and mindful moments. The nook's serene ambiance helps you connect with your inner light, fostering a sense of positivity and focus.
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
              <p>Each space tells its own story, and Mwanga, meaning “Light” in Swahili, is where illumination meets serenity. Designed for those seeking inspiration and renewal, Mwanga is a bright, sunlit sanctuary that awakens the senses and uplifts the spirit.</p>

              <p>Soft daylight pours gently through wide windows, casting golden warmth across minimalist, calming interiors. The gentle interplay of natural light and soothing textures creates an ambience that feels both pure and energizing, an invitation to breathe deeply and think freely. Mwanga’s refined simplicity encourages focus and flow, allowing ideas to unfold with clarity and purpose.</p>

              <p>This nook is ideal for moments when your mind seeks openness and direction. Writers, designers, entrepreneurs, and visionaries will find it a perfect space for journaling, creative planning, or envisioning new beginnings. It’s also beautifully suited for morning meditation, gratitude practice, or intention setting, as the first light of day infuses the room with a quiet optimism.</p>

              <p>In Mwanga, stillness feels radiant. Whether you’re reflecting on a fresh chapter, organizing your thoughts, or simply savoring the calm, the space reminds you that clarity often begins with light, and that light, when nurtured, becomes insight.</p>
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
                  <Image src="https://res.cloudinary.com/dz7zc7qvb/image/upload/v1761428894/DSC06624_es1fxt.jpg" className='w-full object-cover rounded-xl h-48 lg:h-96' alt='Nook Image' width={300}height={200} loading="lazy" />
                  <Image src="https://res.cloudinary.com/dz7zc7qvb/image/upload/v1761428733/DSC06629_tec6rb.jpg" className='w-full object-cover rounded-xl h-48 lg:h-96' alt='Nook Image' width={300} height={200} loading="lazy" />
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
                Book Mwanga
              </button>
            </div>
            {/* button end */}            
            <div className='text-sm lg:text-lg lg:w-2/3'>
              <div className='flex flex-col gap-2'>
                {/* review */}
                <div className='flex flex-col gap-4 bg-[#f6f4ed] p-6 rounded-xl mb-4'>
                  <div className='text-md'>
                    Mwanga instantly sparked my creativity, the natural light, calm energy, and open feel made it easy to brainstorm freely and bring my ideas to life with a clear, refreshed mind.
                  </div>
                  <div className='w-full my-2 h-0.5 bg-gray-200'></div>
                  <div className="flex gap-4">
                    <Avatar className="rounded-full">
                      <AvatarImage
                        src="https://res.cloudinary.com/dz7zc7qvb/image/upload/v1761423601/2148440619_ygx4tr.jpg"
                        alt="Avatar"
                      />
                      <AvatarFallback>ER</AvatarFallback>
                    </Avatar> 
                    <div className='text-md'>
                      <div className='font-bold'>
                        Hellen Wairimu
                      </div>
                      <div className='text-sm text-gray-600'>
                        UX Designer, Nairobi Kenya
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
                        <FaStar className='text-gray-300' />
                      </div>
                      <div className="h-0.5 bg-gray-200 w-full"></div>
                    </div>                    
                  </div>                  
                  
                </div>
                <div className='text-sm lg:text-lg'>
                  To experience the uplifting ambiance of the Mwanga nook, simply <Link href="/book" className="text-green-900 underline">book your session </Link> through our website. Mwanga is available for individual use, providing a bright and inspiring space for your personal growth and creativity.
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

export default MwangaPage
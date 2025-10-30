import Link from 'next/link'
import React from 'react'
import Image from 'next/image'
import { CgEditBlackPoint } from "react-icons/cg";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import LazyVideo from '@/components/LazyVideo';
import { FaArrowRight, FaStar } from 'react-icons/fa'
import { RxArrowRight } from 'react-icons/rx';

const ImaniPage = () => {
  return (
    <section>
      <div className="flex flex-col justify-center items-center gap-8 md:mx-10 lg:mx-36 mx-4">
        <div className="bg-linear-180 from-[#ecebe4e7] to-[#f7f4f200] rounded-4xl p-4 py-10 md:p-7 lg:p-28">
          {/* header text */}
          <div className="w-full flex flex-col lg:flex-row gap-4 justify-between items-center mb-4">
            <div className='flex flex-col items-start w-full lg:w-1/2'>
              <h1 className="text-3xl lg:text-4xl font-serif text-center">
                Imani (Faith)
              </h1>
              {/* description */}
              <div className="text-sm lg:text-lg text-justify text-gray-700 mt-4">
                A nurturing nook that grounds and reassures. Ideal for reflection and self-discovery, Imani encourages openness, inner balance, and mindful planning for a centered mind.
              </div>
            </div>
            {/* toc */}
            <div className="bg-[#f7f5ef] border-2 border-white p-6 flex flex-col gap-2 rounded-2xl w-full lg:w-1/3">
              <div className="border-b-2 border-gray-200 py-2">
                <Link href="#imani-introduction">Introduction </Link>
              </div>
              <div className="border-b-2 border-gray-200 py-2">
                <Link href="#imani-content">Content </Link>
              </div>
              <div className="py-2">
                <Link href="#imani-book">Book Imani </Link>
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
                  <LazyVideo src="https://res.cloudinary.com/dz7zc7qvb/video/upload/v1761804716/Kitchen_-_Made_with_Clipchamp_2_qpzmug.mp4" className='w-full object-cover rounded-xl h-48 lg:h-96'  width={300}height={200} autoPlay muted loop playsInline />
                  <Image src="https://res.cloudinary.com/dz7zc7qvb/image/upload/v1761428837/DSC06562_y8l5py.jpg" className='w-full object-cover rounded-xl h-48 lg:h-96' alt='Nook Image' width={300} height={200} loading="lazy" />
                </div>
              </div>
            </div>
          </div>
          {/* End of card 1 */}
          
          {/* Introduction */}
          <div id='imani-introduction' className='w-full flex flex-col lg:flex-row justify-between items-start gap-4 py-4 lg:py-16 border-b-2 border-gray-300'>
            {/* button */}
            <div className='my-2 flex items-center justify-center lg:w-1/3'>
              <button className="border-2 text-sm lg:text-lg border-white bg-[#f6f4ed] text-center text-green-900 px-6 py-3 rounded-full flex justify-center gap-2 items-center hover:gap-3 transition-all duration-300 ease-in-out">
                <CgEditBlackPoint />
                Introduction
              </button>
            </div>
            {/* button end */}            
            <div className='text-sm lg:text-lg lg:w-2/3'>
              Imani, meaning "Faith" in Swahili, is a nook designed to nurture your inner beliefs and spiritual well-being. This tranquil space offers a serene environment for meditation, prayer, or quiet reflection, allowing you to connect deeply with your faith and values. Surrounded by calming decor and soft lighting, Imani provides a sanctuary where you can find solace, strength, and inspiration in your spiritual journey.
            </div>
          </div>

          {/* Content */}
          <div id='imani-content' className='w-full flex flex-col lg:flex-row justify-between items-start gap-4 py-4 lg:py-16 '>
            {/* button */}
            <div className='my-2 flex items-center justify-center lg:w-1/3'>
              <button className="border-2 text-sm lg:text-lg border-white bg-[#f6f4ed] text-center text-green-900 px-6 py-3 rounded-full flex justify-center gap-2 items-center hover:gap-3 transition-all duration-300 ease-in-out">
                <CgEditBlackPoint />
                Content
              </button>
            </div>
            {/* button end */}            
            <div className='text-sm lg:text-lg lg:w-2/3 flex flex-col gap-2 lg:gap-4'>
              <p>Every space carries its own intention, and Imani, meaning “Faith” in Swahili, was created as a gentle haven for spiritual grounding and inner strength. This tranquil nook offers a peaceful space where you can pause, reflect, and reconnect with what truly anchors you.</p>

              <p>Bathed in soft light and surrounded by calming décor, Imani creates an atmosphere that invites quiet surrender and deep reflection. It is a space where prayer flows naturally, meditation feels effortless, and moments of stillness become deeply restorative. The balance of warmth and simplicity allows your heart to open and your thoughts to settle into calm faith and clarity.</p>

              <p>Imani is best suited for moments of spiritual connection, reflection, journaling, and prayer. Whether you seek to begin your day with gratitude, center yourself between tasks, or simply rest in the quiet presence of belief, this nook offers a sacred stillness that replenishes the soul.</p>

              <p>Here, faith becomes more than a word. It becomes an experience — gentle, grounding, and alive within you.</p>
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
                  <Image src="https://res.cloudinary.com/dz7zc7qvb/image/upload/v1761428837/DSC06562_y8l5py.jpg" className='w-full object-cover rounded-xl h-48 lg:h-96' alt='Nook Image' width={300}height={200} loading="lazy" />
                  <Image src="https://res.cloudinary.com/dz7zc7qvb/image/upload/v1761428725/DSC06679_tlgy2a.jpg" className='w-full object-cover rounded-xl h-48 lg:h-96' alt='Nook Image' width={300} height={200} loading="lazy" />
                </div>
              </div>
            </div>
          </div>
          {/* End of card 2 */}

          {/* Book Mwanga */}
          <div id='imani-book' className='w-full flex flex-col lg:flex-row justify-between items-start gap-4 py-4 lg:py-16 border-t-2 border-gray-300'>
            {/* button */}
            <div className='my-2 flex items-center justify-center lg:w-1/3'>
              <button className="border-2 text-sm lg:text-lg border-white bg-[#f6f4ed] text-center text-green-900 px-6 py-3 rounded-full flex justify-center gap-2 items-center hover:gap-3 transition-all duration-300 ease-in-out">
                <CgEditBlackPoint />
                Book Imani
              </button>
            </div>
            {/* button end */}            
            <div className='text-sm lg:text-lg lg:w-2/3'>
              <div className='flex flex-col gap-2'>
                {/* review */}
                <div className='flex flex-col gap-4 bg-[#f6f4ed] p-6 rounded-xl mb-4'>
                  <div className='text-md'>
                    The quiet warmth of the space invited reflection and gratitude, allowing me to leave grounded and spiritually refreshed.
                  </div>
                  <div className='w-full my-2 h-0.5 bg-gray-200'></div>
                  <div className="flex gap-4">
                    <Avatar className="rounded-full">
                      <AvatarImage
                        src="https://res.cloudinary.com/dz7zc7qvb/image/upload/v1761543861/2149157617_cnvdge.jpg"
                        alt="Avatar"
                      />
                      <AvatarFallback>ER</AvatarFallback>
                    </Avatar> 
                    <div className='text-md'>
                      <div className='font-bold'>
                        Lydia Nekesa
                      </div>
                      <div className='text-sm text-gray-600'>
                        Teacher, Nairobi Kenya.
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
                  To experience the uplifting ambiance of the Imani nook, simply <Link href="/book" className="text-green-900 underline">book your session </Link> through our website. Imani is available for individual use, providing a bright and inspiring space for your personal growth and creativity.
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

export default ImaniPage
import Link from 'next/link'
import React from 'react'
import Image from 'next/image'
import { CgEditBlackPoint } from "react-icons/cg";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import LazyVideo from '@/components/LazyVideo';
import { FaArrowRight, FaStar } from 'react-icons/fa'
import { RxArrowRight } from 'react-icons/rx';

const Amenities = () => {
  return (
    <section>
      <div className="flex flex-col justify-center items-center gap-8 md:mx-10 lg:mx-36 mx-4">
        <div className="bg-linear-180 from-[#ecebe4e7] to-[#f7f4f200] rounded-4xl p-4 py-10 md:p-7 lg:p-28">
          {/* header text */}
          <div className="w-full flex flex-col lg:flex-row gap-4 justify-between items-center mb-4">
            <div className='flex flex-col items-start w-full lg:w-1/2'>
              <h1 className="text-3xl lg:text-4xl font-serif text-center">
                Additional Amenities
              </h1>
              {/* description */}
              <div className="text-sm lg:text-lg text-justify text-gray-700 mt-4">
                At Nooks of Eden, we believe that true relaxation and productivity go hand in hand. That's why we offer a range of additional amenities designed to enhance your experience and provide the perfect environment for both work and leisure. 

              </div>
            </div>
            {/* toc */}
            <div className="bg-[#f7f5ef] border-2 border-white p-6 flex flex-col gap-2 rounded-2xl w-full lg:w-1/3">
              <div className="border-b-2 border-gray-200 py-2">
                <Link href="#amenities-introduction">Introduction </Link>
              </div>
              <div className="border-b-2 border-gray-200 py-2">
                <Link href="#amenities-content">Content </Link>
              </div>
              <div className="py-2">
                <Link href="#amenities-book">Book Your Nook </Link>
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
                  <LazyVideo src="https://res.cloudinary.com/dz7zc7qvb/video/upload/v1761803826/Kitchen_-_Made_with_Clipchamp_1_crhxwl.mp4" className='w-full object-cover rounded-xl h-48 lg:h-96'  width={300}height={200} autoPlay muted loop playsInline />
                  <Image src="https://res.cloudinary.com/dz7zc7qvb/image/upload/v1756453322/Outdoor_sitting_kvtsnn.jpg" className='w-full object-cover rounded-xl h-48 lg:h-96' alt='Nook Image' width={300} height={200} loading="lazy" />
  
                </div>
              </div>
            </div>
          </div>
          {/* End of card 1 */}
          
          {/* Introduction */}
          <div id='amenities-introduction' className='w-full flex flex-col lg:flex-row justify-between items-start gap-4 py-4 lg:py-16 border-b-2 border-gray-300'>
            {/* button */}
            <div className='my-2 flex items-center justify-center lg:w-1/3'>
              <button className="border-2 text-sm lg:text-lg border-white bg-[#f6f4ed] text-center text-green-900 px-6 py-3 rounded-full flex justify-center gap-2 items-center hover:gap-3 transition-all duration-300 ease-in-out">
                <CgEditBlackPoint />
                Introduction
              </button>
            </div>
            {/* button end */}            
            <div className='text-sm lg:text-lg lg:w-2/3'>            
              Welcome to Nooks of Eden, where we redefine the concept of personal and professional spaces. Our additional amenities are thoughtfully designed to cater to your diverse needs, whether you're seeking a quiet retreat for focused work or a serene environment for relaxation and rejuvenation. From high-speed Wi-Fi to cozy reading corners, our amenities are thoughtfully curated to meet your needs and elevate your stay. Whether you're here for a quick escape or an extended retreat, our additional amenities ensure that every moment spent at Nooks of Eden is comfortable, convenient, and truly rejuvenating.

            </div>
          </div>

          {/* Content */}
          <div id='amenities-content' className='w-full flex flex-col lg:flex-row justify-between items-start gap-4 py-4 lg:py-16 '>
            {/* button */}
            <div className='my-2 flex items-center justify-center lg:w-1/3'>
              <button className="border-2 text-sm lg:text-lg border-white bg-[#f6f4ed] text-center text-green-900 px-6 py-3 rounded-full flex justify-center gap-2 items-center hover:gap-3 transition-all duration-300 ease-in-out">
                <CgEditBlackPoint />
                Content
              </button>
            </div>
            {/* button end */}            
            <div className='text-sm lg:text-lg lg:w-2/3 flex flex-col gap-2 lg:gap-4'>
              Our additional amenities include:
              <ul className='list-disc list-inside'>
                <li>High-Speed Wi-Fi: Stay connected with our reliable and fast internet access, perfect for remote work or streaming your favorite content.</li>
                <li>Cozy Reading Corners: Immerse yourself in a good book in our comfortable reading nooks, designed for relaxation and quiet contemplation.</li>
                <li>Refreshment Stations: Enjoy complimentary beverages and snacks at our refreshment stations, keeping you energized throughout your stay.</li>
                <li>Outdoor Spaces: Experience the beauty of nature in our landscaped outdoor areas, perfect for a leisurely stroll or outdoor work sessions.</li>
                <li>
                  Kitchen Access: Take advantage of our fully equipped kitchens, allowing you to prepare your own meals and snacks during your stay.
                </li>
              </ul>
              Our additional amenities are thoughtfully designed to complement your experience at Nooks of Eden. Whether you're seeking a quiet space to focus, a cozy corner to unwind, or convenient facilities to enhance your stay, we have you covered. Explore our range of amenities below and discover how they can elevate your time with us.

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
                  <LazyVideo src="https://res.cloudinary.com/dz7zc7qvb/video/upload/v1761804181/Outdoor_-_Made_with_Clipchamp_k4qmyk.mp4" className='w-full object-cover rounded-xl h-48 lg:h-96'  width={300}height={200} autoPlay muted loop playsInline />
                  <Image src="https://res.cloudinary.com/dz7zc7qvb/image/upload/v1761428965/DSC02373_we4u8t.jpg" className='w-full object-cover rounded-xl h-48 lg:h-96' alt='Nook Image' width={300}height={200} loading="lazy" />
                  
                </div>
              </div>
            </div>
          </div>
          {/* End of card 2 */}

          {/* Book Mwanga */}
          <div id='amenities-book' className='w-full flex flex-col lg:flex-row justify-between items-start gap-4 py-4 lg:py-16 border-t-2 border-gray-300'>
            {/* button */}
            <div className='my-2 flex items-center justify-center lg:w-1/3'>
              <button className="border-2 text-sm lg:text-lg border-white bg-[#f6f4ed] text-center text-green-900 px-6 py-3 rounded-full flex justify-center gap-2 items-center hover:gap-3 transition-all duration-300 ease-in-out">
                <CgEditBlackPoint />
                Book Your nook
              </button>
            </div>
            {/* button end */}            
            <div className='text-sm lg:text-lg lg:w-2/3'>
              <div className='flex flex-col gap-2'>
                {/* review */}
                <div className='flex flex-col gap-4 bg-[#f6f4ed] p-6 rounded-xl mb-4'>
                  <div className='text-md'>
                    I loved the extra touches at Nooks of Eden, the kitchen access was convenient, the coffee and tea station refreshing, and the outdoor lounge the perfect spot to unwind and reflect.
                  </div>
                  <div className='w-full my-2 h-0.5 bg-gray-200'></div>
                  <div className="flex gap-4">
                    <Avatar className="rounded-full">
                      <AvatarImage
                        src="https://res.cloudinary.com/dz7zc7qvb/image/upload/v1761543876/74492_h3rkgx.jpg"
                        alt="Avatar"
                      />
                      <AvatarFallback>ER</AvatarFallback>
                    </Avatar> 
                    <div className='text-md'>
                      <div className='font-bold'>
                        Lydia Chepkorir
                      </div>
                      <div className='text-sm text-gray-600'>
                        Content Creator, Nairobi Kenya.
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
                  To experience the uplifting ambiance of the Nooks of Eden, simply <Link href="/book" className="text-green-900 underline">book your session </Link> through our website. Our Nooks are available for individual use, providing a bright and inspiring space for your personal growth and creativity.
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

export default Amenities
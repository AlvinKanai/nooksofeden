import * as React from "react"
import Image from "next/image"
import { FaCouch, FaBaby, FaUsers, FaBrain } from "react-icons/fa";
import { IoGameController } from "react-icons/io5";
import { RxArrowRight } from "react-icons/rx";
import TagsCarousel from "./TagsCarousel";
import Link from "next/link"
import SetmoreButton from './SetmoreButton';


const Services = () => {
  return (
    <section className="w-full bg-[#ecebe4]" id="services">
      <div className="flex flex-col justify-center items-center gap-8 md:p-8 p-4 py-10 lg:px-56 lg:py-24">
        {/* title */}
        <div className="text-3xl lg:text-5xl font-serif">
          What we offer
        </div>
        {/* description */}
        <div className="text-center text-sm lg:text-lg lg:w-2/3">
          We provide versatile, calming spaces designed to nurture wellbeing, foster connection, and encourage mindful living. Each nook is thoughtfully curated to adapt to your needs while maintaining an atmosphere of serenity, peace and ambience.
        </div>
        {/* cards */}
        <div>
          <div className="w-full grid md:grid-cols-2 gap-4">
            {/* card 1 */}
            <div className="rounded-xl shadow-md bg-[#f6f4ed] border-2 border-white flex flex-col gap-2 p-6 mb-2" id="meetings">
              <div className="p-5 bg-[#ecebe4] w-fit rounded-lg text-green-900 text-xl">
                <FaCouch />
              </div>
              <div className="text-md lg:text-xl font-semibold">
                Personal Private Spaces
              </div>
              <div className="lg:text-lg text-sm">
                Cozy, tranquil nooks perfect for meditation, reflection, reading, or simply unwinding away from the hustle and bustle.
              </div>
              <div className="w-full flex flex-col md:flex-row my-5 gap-4">
                <div className="">
                  <Image src="https://res.cloudinary.com/dz7zc7qvb/image/upload/v1761428815/DSC06683_vfjnim.jpg" className='w-full object-cover rounded-xl h-48 lg:h-64' alt='Nook Image' width={300} height={200} loading="lazy" />

                </div>
                <div className="">
                  <Image src="https://res.cloudinary.com/dz7zc7qvb/image/upload/v1761428941/DSC06711_gkp5ot.jpg" className='w-full object-cover rounded-xl h-48 lg:h-64' alt='Nook Image' width={300} height={200} loading="lazy" />
                </div>
              </div>
            </div>
            {/* card 2 */}
            <div className="rounded-xl shadow-md bg-[#f6f4ed] border-2 border-white flex flex-col gap-2 p-6 mb-2" id="meetings">
              <div className="p-5 bg-[#ecebe4] w-fit rounded-lg text-green-900 text-xl">
                <FaUsers />
              </div>
              <div className="text-md lg:text-xl font-semibold">
                Small Group Meetings
              </div>
              <div className="lg:text-lg text-sm">
                Intimate settings for team meetings, book clubs, therapy sessions, or social gatherings that encourage collaboration and connection.
              </div>
              <div className="w-full flex flex-col md:flex-row my-5 gap-4">
                <div className="">
                  <Image src="https://res.cloudinary.com/dz7zc7qvb/image/upload/v1761428922/DSC06745_heylbh.jpg" className='w-full object-cover rounded-xl h-48 lg:h-64' alt='Nook Image' width={300} height={200} loading="lazy" />

                </div>
                <div className="">
                  <Image src="https://res.cloudinary.com/dz7zc7qvb/image/upload/v1761428902/DSC06604_c49am9.jpg" className='w-full object-cover rounded-xl h-48 lg:h-64' alt='Nook Image' width={300} height={200} loading="lazy" />
                </div>
              </div>
            </div>
            {/* card 3 */}
            <div className="rounded-xl shadow-md bg-[#f6f4ed] border-2 border-white flex flex-col gap-2 p-6 mb-2" id="games">
              <div className="p-5 bg-[#ecebe4] w-fit rounded-lg text-green-900 text-xl">
                <IoGameController />
              </div>
              <div className="text-md lg:text-xl font-semibold">
                Game Dates & Connection Spaces
              </div>
              <div className="lg:text-lg text-sm">
                Inviting atmospheres designed for board game nights, social gatherings, or casual meetups with friends.
              </div>
              <div className="w-full flex flex-col md:flex-row my-5 gap-4">
                <div className="">
                  <Image src="https://res.cloudinary.com/dz7zc7qvb/image/upload/v1761428953/DSC02437_nt69pb.jpg" className='w-full object-cover rounded-xl h-48 lg:h-64' alt='Nook Image' width={300} height={200} loading="lazy" />

                </div>
                <div className="">
                  <Image src="https://res.cloudinary.com/dz7zc7qvb/image/upload/v1761750492/DSC06777_ojeyq2.jpg" className='w-full object-cover rounded-xl h-48 lg:h-64' alt='Nook Image' width={300} height={200} loading="lazy" />
                </div>
              </div>
            </div>
            {/* card 4 */}
            <div className="rounded-xl shadow-md bg-[#f6f4ed] border-2 border-white flex flex-col gap-2 p-6 mb-2" id="coaching">
              <div className="p-5 bg-[#ecebe4] w-fit rounded-lg text-green-900 text-xl">
                <FaBrain />
              </div>
              <div className="text-md lg:text-xl font-semibold">
                Coaching & Therapy Sessions
              </div>
              <div className="lg:text-lg text-sm">
                Safe, serene spaces designed to facilitate personal growth, healing, and transformative conversations.
              </div>
              <div className="w-full flex flex-col md:flex-row my-5 gap-4">
                <div className="">
                  <Image src="https://res.cloudinary.com/dz7zc7qvb/image/upload/v1761428953/DSC02401_pqbsr8.jpg" className='w-full object-cover rounded-xl h-48 lg:h-64' alt='Nook Image' width={300} height={200} loading="lazy" />

                </div>
                <div className="">
                  <Image src="https://res.cloudinary.com/dz7zc7qvb/image/upload/v1761428958/DSC02306_dks6lt.jpg" className='w-full object-cover rounded-xl h-48 lg:h-64' alt='Nook Image' width={300} height={200} loading="lazy" />
                </div>
              </div>
            </div>
            {/* card 5 */}
            <div className="rounded-xl shadow-md bg-[#f6f4ed] border-2 border-white flex flex-col gap-2 p-6 mb-2" id="nursing">
              <div className="p-5 bg-[#ecebe4] w-fit rounded-lg text-green-900 text-xl">
                <FaBaby />
              </div>
              <div className="text-md lg:text-xl font-semibold">
                Resting Nooks for Caregivers & Nursing Mothers
              </div>
              <div className="lg:text-lg text-sm">
                Quiet, comfortable areas designed to support caregivers and nursing mothers in need of a peaceful retreat.
              </div>
              <div className="w-full flex flex-col md:flex-row my-5 gap-4">
                <div className="">
                  <Image src="https://res.cloudinary.com/dz7zc7qvb/image/upload/v1761428896/DSC06651_xnfzso.jpg" className='w-full object-cover rounded-xl h-48 lg:h-64' alt='Nook Image' width={300} height={200} loading="lazy" />

                </div>
                <div className="">
                  <Image src="https://res.cloudinary.com/dz7zc7qvb/image/upload/v1761750410/DSC06673_kpvgyu.jpg" className='w-full object-cover rounded-xl h-48 lg:h-64' alt='Nook Image' width={300} height={200} loading="lazy" />
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* tags */}
        <TagsCarousel />
        {/* inquiries */}
        <div className="w-full lg:w-1/2 md:p-10 p-4 bg-[#f5f5f1] border-white border-1 rounded-2xl ">
          <div className="flex flex-col items-center gap-4">
            <span className="text-3xl lg:text-4xl flex items-center gap-2 text-center font-serif">Reach out for custom enquiries</span>
            <div className='flex gap-4'>
              {/* <Link href="/book" className='text-white border-white border-2 shadow-md text-sm lg:text-lg px-6 py-3 rounded-full flex gap-2 items-center p-4 bg-green-900 hover:gap-3 transition-all duration-300 ease-in-out'>
                Book now
                <RxArrowRight />
              </Link> */}
              <SetmoreButton className='text-white border-white border-2 shadow-md text-sm lg:text-lg px-6 py-3 rounded-full flex gap-2 items-center p-4 bg-green-900 hover:gap-3 transition-all duration-300 ease-in-out'>
                Book now
              </SetmoreButton>
              <Link href="#nooks" className='text-green-900 border-white border-2 shadow-md text-sm lg:text-lg px-6 py-3 rounded-full flex gap-2 items-center bg-[#ecebe4] hover:gap-3 transition-all duration-300 ease-in-out'>
                Our Nooks
                <RxArrowRight />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Services

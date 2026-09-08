import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import Script from "next/script";
import { PiArrowUpRightBold } from "react-icons/pi";
import { RxArrowRight } from "react-icons/rx";
import SetmoreButton from './SetmoreButton';
import LazyVideo from "./LazyVideo";

const Nooks = () => {
  return (
    <section id="nooks" className="w-full">
      <div className="flex flex-col justify-center items-center gap-4 md:p-8 p-4 py-10 lg:px-72 lg:py-24">
        {/* title */}
        <div className="text-3xl lg:text-5xl font-serif">Explore our Nooks</div>
        {/* description */}
        <div className="text-center text-sm lg:text-lg lg:w-2/3">
          Discover our carefully curated nooks, each designed to provide a unique atmosphere that caters to different moods and needs. Whether you're looking for a bright and energizing space or a calm and serene environment, our nooks offer the perfect setting for your personal or professional activities.
        </div>
        {/* Video structured data for listing page videos */}
        <Script
          id="video-structured-data-nooks"
          type="application/ld+json"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([
              {
                "@context": "https://schema.org",
                "@type": "VideoObject",
                name: "Mwanga Nook Highlight",
                description: "Mwanga (Light) nook video highlight at Nooks of Eden.",
                thumbnailUrl: "https://res.cloudinary.com/dz7zc7qvb/video/upload/v1761803857/Mwanga_with_person_-_Made_with_Clipchamp_1_pcgeo5.jpg",
                uploadDate: "2024-01-01",
                duration: "PT0M30S",
                contentUrl: "https://res.cloudinary.com/dz7zc7qvb/video/upload/v1761803857/Mwanga_with_person_-_Made_with_Clipchamp_1_pcgeo5.mp4",
                embedUrl: "https://res.cloudinary.com/dz7zc7qvb/video/upload/v1761803857/Mwanga_with_person_-_Made_with_Clipchamp_1_pcgeo5.mp4",
                isFamilyFriendly: true,
                publisher: {
                  "@type": "Organization",
                  name: "Nooks of Eden",
                  logo: {
                    "@type": "ImageObject",
                    url: "https://nooksofeden.com/logo.png",
                    width: 512,
                    height: 512,
                  },
                },
              },
              {
                "@context": "https://schema.org",
                "@type": "VideoObject",
                name: "Amani Nook Highlight",
                description: "Amani (Peace) nook video highlight at Nooks of Eden.",
                thumbnailUrl: "https://res.cloudinary.com/dz7zc7qvb/video/upload/v1761803779/Amani_-_Made_with_Clipchamp_1_wa9rzn.jpg",
                uploadDate: "2024-01-01",
                duration: "PT0M30S",
                contentUrl: "https://res.cloudinary.com/dz7zc7qvb/video/upload/v1761803779/Amani_-_Made_with_Clipchamp_1_wa9rzn.mp4",
                embedUrl: "https://res.cloudinary.com/dz7zc7qvb/video/upload/v1761803779/Amani_-_Made_with_Clipchamp_1_wa9rzn.mp4",
                isFamilyFriendly: true,
                publisher: {
                  "@type": "Organization",
                  name: "Nooks of Eden",
                  logo: {
                    "@type": "ImageObject",
                    url: "https://nooksofeden.com/logo.png",
                    width: 512,
                    height: 512,
                  },
                },
              },
              {
                "@context": "https://schema.org",
                "@type": "VideoObject",
                name: "Imani Nook Highlight",
                description: "Imani (Faith) nook video highlight at Nooks of Eden.",
                thumbnailUrl: "https://res.cloudinary.com/dz7zc7qvb/video/upload/v1761803829/Playdate_-_Made_with_Clipchamp_sourxu.jpg",
                uploadDate: "2024-01-01",
                duration: "PT0M30S",
                contentUrl: "https://res.cloudinary.com/dz7zc7qvb/video/upload/v1761803829/Playdate_-_Made_with_Clipchamp_sourxu.mp4",
                embedUrl: "https://res.cloudinary.com/dz7zc7qvb/video/upload/v1761803829/Playdate_-_Made_with_Clipchamp_sourxu.mp4",
                isFamilyFriendly: true,
                publisher: {
                  "@type": "Organization",
                  name: "Nooks of Eden",
                  logo: {
                    "@type": "ImageObject",
                    url: "https://nooksofeden.com/logo.png",
                    width: 512,
                    height: 512,
                  },
                },
              },
              {
                "@context": "https://schema.org",
                "@type": "VideoObject",
                name: "Baraka Nook Highlight",
                description: "Baraka (Blessing) nook video highlight at Nooks of Eden.",
                thumbnailUrl: "https://res.cloudinary.com/dz7zc7qvb/video/upload/v1761803795/Baraka_with_person_-_Made_with_Clipchamp_1_hv8gid.jpg",
                uploadDate: "2024-01-01",
                duration: "PT0M30S",
                contentUrl: "https://res.cloudinary.com/dz7zc7qvb/video/upload/v1761803795/Baraka_with_person_-_Made_with_Clipchamp_1_hv8gid.mp4",
                embedUrl: "https://res.cloudinary.com/dz7zc7qvb/video/upload/v1761803795/Baraka_with_person_-_Made_with_Clipchamp_1_hv8gid.mp4",
                isFamilyFriendly: true,
                publisher: {
                  "@type": "Organization",
                  name: "Nooks of Eden",
                  logo: {
                    "@type": "ImageObject",
                    url: "https://nooksofeden.com/logo.png",
                    width: 512,
                    height: 512,
                  },
                },
              },
            ])
          }}
        />
        {/* cards */}
        <div className="w-full">
          <div className="grid md:grid-cols-2 gap-4">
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
                    <LazyVideo src="https://res.cloudinary.com/dz7zc7qvb/video/upload/v1761803857/Mwanga_with_person_-_Made_with_Clipchamp_1_pcgeo5.mp4" className="w-full object-cover rounded-xl h-48 lg:h-96" width={200} height={400} autoPlay muted loop playsInline />
                  </div>
                  {/* content */}
                  <div className="flex flex-col gap-2 p-2 lg:p-4">
                    <div className="text-md lg:text-xl font-serif">
                      Mwanga (Light)
                    </div>
                    <div className="text-sm lg:text-lg">
                      A bright and airy nook that inspires creativity and positivity. Mwanga is perfect for brainstorming sessions, artistic pursuits, or any activity that benefits from an uplifting atmosphere.
                    </div>
                    {/* button */}
                    <div className='my-2 flex items-center justify-center'>
                      <Link href="/our-nooks/mwanga" className="w-full border-2 text-sm lg:text-lg border-white bg-[#f6f4ed] text-center text-green-900 px-6 py-3 rounded-full flex justify-center gap-2 items-center hover:gap-3 transition-all duration-300 ease-in-out">
                        Learn more about Mwanga
                        <PiArrowUpRightBold className='text-center' />
                      </Link>
                    </div>
                    {/* button end */}
                  </div>
                  {/* content end */}
                </div>
              </div>
            </div>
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
                    <LazyVideo src="https://res.cloudinary.com/dz7zc7qvb/video/upload/v1761803779/Amani_-_Made_with_Clipchamp_1_wa9rzn.mp4" className="w-full object-cover rounded-xl h-48 lg:h-96" width={200} height={400} autoPlay muted loop playsInline />
                  </div>
                  {/* content */}
                  <div className="flex flex-col gap-2 p-2 lg:p-4">
                    <div className="text-md lg:text-xl font-serif">
                      Amani (Peace)
                    </div>
                    <div className="text-sm lg:text-lg">
                      A tranquil nook designed to foster calm and relaxation. Amani provides a serene environment ideal for meditation, mindfulness practices, or simply unwinding from the stresses of daily life.
                    </div>
                    {/* button */}
                    <div className='my-2 flex items-center justify-center'>
                      <Link href="/our-nooks/amani" className="w-full border-2 text-sm lg:text-lg border-white bg-[#f6f4ed] text-center text-green-900 px-6 py-3 rounded-full flex justify-center gap-2 items-center hover:gap-3 transition-all duration-300 ease-in-out">
                        Learn more about Amani
                        <PiArrowUpRightBold className='text-center' />
                      </Link>
                    </div>
                    {/* button end */}
                  </div>
                  {/* content end */}
                </div>
              </div>
            </div>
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
                    <LazyVideo src="https://res.cloudinary.com/dz7zc7qvb/video/upload/v1761803829/Playdate_-_Made_with_Clipchamp_sourxu.mp4" className="w-full object-cover rounded-xl h-48 lg:h-96" width={200} height={400} autoPlay muted loop playsInline />
                  </div>
                  {/* content */}
                  <div className="flex flex-col gap-2 p-2 lg:p-4">
                    <div className="text-md lg:text-xl font-serif">
                      Imani (Faith)
                    </div>
                    <div className="text-sm lg:text-lg">
                      A nurturing nook that grounds and reassures. Ideal for reflection and self-discovery, Imani encourages openness, inner balance, and mindful planning for a centered mind.
                    </div>

                    {/* button */}
                    <div className='my-2 flex items-center justify-center'>
                      <Link href="/our-nooks/imani" className="w-full border-2 text-sm lg:text-lg border-white bg-[#f6f4ed] text-center text-green-900 px-6 py-3 rounded-full flex justify-center gap-2 items-center hover:gap-3 transition-all duration-300 ease-in-out">
                        Learn more about Imani
                        <PiArrowUpRightBold className='text-center' />
                      </Link>
                    </div>
                    {/* button end */}
                  </div>
                  {/* content end */}
                </div>
              </div>
            </div>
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
                    <LazyVideo src="https://res.cloudinary.com/dz7zc7qvb/video/upload/v1761803795/Baraka_with_person_-_Made_with_Clipchamp_1_hv8gid.mp4" className="w-full object-cover rounded-xl h-48 lg:h-96" width={200} height={400} autoPlay muted loop playsInline />
                  </div>
                  {/* content */}
                  <div className="flex flex-col gap-2 p-2 lg:p-4">
                    <div className="text-md lg:text-xl font-serif">
                      Baraka (Blessing)
                    </div>
                    <div className="text-sm lg:text-lg">
                      A bold yet serene space with a masculine touch, designed for focus and strength. Baraka is perfect for deep work, strategic planning, or creative exploration and discovery.
                    </div>

                    {/* button */}
                    <div className='my-2 flex items-center justify-center'>
                      <Link href="/our-nooks/baraka" className="w-full border-2 text-sm lg:text-lg border-white bg-[#f6f4ed] text-center text-green-900 px-6 py-3 rounded-full flex justify-center gap-2 items-center hover:gap-3 transition-all duration-300 ease-in-out">
                        Learn more about Baraka
                        <PiArrowUpRightBold className='text-center' />
                      </Link>
                    </div>
                    {/* button end */}
                  </div>
                  {/* content end */}
                </div>
              </div>
            </div>

          </div>
        </div>
        <div className='flex gap-4'>
          {/* <Link href="/book" className='text-white text-sm lg:text-lg px-6 py-3 rounded-full flex gap-2 items-center p-4 bg-green-900 border-white border-2 shadow-md hover:gap-3 transition-all duration-300 ease-in-out'>
            Book now
            <RxArrowRight />
          </Link> */}
          <SetmoreButton className='text-white text-sm lg:text-lg px-6 py-3 rounded-full flex gap-2 items-center p-4 bg-green-900 border-white border-2 shadow-md hover:gap-3 transition-all duration-300 ease-in-out'>
            Book now
          </SetmoreButton>
          <Link href="/our-nooks" className='text-green-900 shadow-md border-2 border-white text-sm lg:text-lg px-6 py-3 rounded-full flex gap-2 items-center bg-[#f6f4ed] hover:gap-3 transition-all duration-300 ease-in-out'>
            See more nooks
            <RxArrowRight />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Nooks;

function Tag({ icon, text }: { icon: React.ReactNode; text: string }) {
  return (
    <span className="inline-flex items-center gap-2 text-sm">
      <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-white border border-neutral-200 shadow-sm">
        {icon}
      </span>
      {text}
    </span>
  );
}

function Divider() {
  return <span className="hidden sm:inline-block w-5 h-[2px] bg-white" />;
}

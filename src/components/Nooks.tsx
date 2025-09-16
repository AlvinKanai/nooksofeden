import * as React from "react"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel"
import { Card, CardContent } from "@/components/ui/card"
import Autoplay from "embla-carousel-autoplay"
import Image from "next/image"
import { FaCouch, FaBaby, FaUsers, FaBrain } from "react-icons/fa";
import { IoGameController } from "react-icons/io5";
import { FaArrowRight } from 'react-icons/fa'
import TagsCarousel from "./TagsCarousel";

const images1 = [
  {
    id: 1,
    src:
      "https://res.cloudinary.com/dz7zc7qvb/image/upload/v1756453318/Lounge_agqdhy.jpg"
  },
  {
    id: 2,
    src:
      "https://res.cloudinary.com/dz7zc7qvb/image/upload/v1756453318/Mwanga_gznwzr.jpg",
  },
  {
    id: 3,
    src:
      "https://res.cloudinary.com/dz7zc7qvb/image/upload/v1756453328/Imani_j55gp7.jpg",
  },
];

const images2 = [
  {
    id: 1,
    src:
      "https://res.cloudinary.com/dz7zc7qvb/image/upload/v1756453318/Lounge_agqdhy.jpg",
  },
  {
    id: 2,
    src:
      "https://res.cloudinary.com/dz7zc7qvb/image/upload/v1756453328/Imani_j55gp7.jpg",
  },
  {
    id: 3,
    src:
      "https://res.cloudinary.com/dz7zc7qvb/image/upload/v1756453318/Mwanga_gznwzr.jpg",
  },
];

const Nooks = () => {
  return (
    <div className="my-24 ">
      <div className="flex flex-col justify-center items-center gap-8 p-12 lg:px-56 lg:py-24">
        {/* title */}
        <div className="text-4xl lg:text-5xl font-bold">
          Explore our Nooks
        </div>
        {/* description */}
        <div className="text-center text-lg lg:w-2/3">
          At Nooks of Eden, every room is thoughtfully designed to blend serenity, ambience, and function. Inspired by earth tones and natural textures, our spaces are equipped with cozy recliner seats, floor pillows, soft blankets, stress balls, concentration mazes, coloring activities, puzzles, and word searches all to encourage calm, creativity, and reflection.
        </div>
        {/* cards */}
        <div>
          <div className="w-full">
            {/* card 1 */}
            <div className="rounded-xl shadow-md bg-[#ecebe4] border-2 border-gray-200 flex flex-col lg:flex-row gap-2 p-6 mb-10 sticky top-0" id="spaces">
              <div className="p-2 w-full flex justify-between items-center">
                <div className="w-4/5 h-0.5 bg-gray-200"></div>
                <div className="flex gap-2"> 
                  <div className="w-6 h-6 rounded-full bg-gray-300 "></div>
                  <div className="w-6 h-6 rounded-full bg-gray-300 "></div>
                </div>
              </div>
              <div className="w-full flex flex-col md:flex-row my-5">
                {/* 1 */}
                <Carousel
                  plugins={[Autoplay({delay: 2000,}),]}
                  className="w-full  z-0"
                  orientation="vertical"
                >
                  <CarouselContent className="-mt-1 h-[500px]">
                    {images1.map((image, idx) => (
                      <CarouselItem key={image.id} className="relative">
                        <div className="p-1">
                          {/* <Card> */}
                            <CardContent className="flex items-center justify-center">
                              <Image src={image.src} className="rounded-2xl object-cover" alt="Nooks video" width={800} height={400} />
                            </CardContent>
                          {/* </Card> */}
                        </div>
                      </CarouselItem>
                    ))}
                  </CarouselContent>
                </Carousel>
              </div>
              <div className="flex flex-col gap-2 p-4 lg:w-1/2">
                <div className="text-lg lg:text-2xl font-semibold">
                  Mwanga(Light)
                </div>
                <div className="lg:text-lg text-md">
                  A bright and uplifting nook that sparks creativity and clarity. Perfect for journaling, planning, or reflection, Mwanga inspires fresh ideas and mindful moments.
                </div>
              </div>
            </div>
            {/* card 2 */}
            <div className="rounded-xl shadow-md bg-[#f8f8f8] flex flex-col gap-2 p-6 mb-10 sticky top-16" id="meetings">
              <div className="p-5 bg-[#f1f1ec] w-fit rounded-lg text-green-900 text-xl">
                <FaUsers />
              </div>
              <div className="w-full flex flex-col md:flex-row my-5">
                {/* 1 */}
                <Carousel
                  plugins={[Autoplay({delay: 2000,}),]}
                  className="w-full  z-0"
                  orientation="vertical"
                >
                  <CarouselContent className="-mt-1 h-[500px] ">
                    {images1.map((image, idx) => (
                      <CarouselItem key={image.id} className="relative">
                        <div className="p-1">
                          {/* <Card> */}
                            <CardContent className="flex items-center justify-center">
                              <Image src={image.src} className="rounded-2xl object-cover" alt="Nooks video" width={800} height={400} />
                            </CardContent>
                          {/* </Card> */}
                        </div>
                      </CarouselItem>
                    ))}
                  </CarouselContent>
                </Carousel>
              </div>
              <div className="text-lg lg:text-2xl font-semibold">
                Amani (Peace)
              </div>
              <div className="lg:text-lg text-md">
                A soothing sanctuary that embodies calm. Amani offers a restful space for quiet work, relaxation, or peaceful concentration.
              </div>
            </div>
            {/* card 3 */}
            <div className="rounded-xl shadow-md bg-[#f8f8f8] flex flex-col gap-2 p-6 mb-10 sticky top-32" id="games">
              <div className="p-5 bg-[#f1f1ec] w-fit rounded-lg text-green-900 text-xl">
                <IoGameController />
              </div>
              <div className="w-full flex flex-col md:flex-row my-5">
                {/* 1 */}
                <Carousel
                  plugins={[Autoplay({delay: 2000,}),]}
                  className="w-full  z-0"
                  orientation="vertical"
                >
                  <CarouselContent className="-mt-1 h-[500px] ">
                    {images1.map((image, idx) => (
                      <CarouselItem key={image.id} className="relative">
                        <div className="p-1">
                          {/* <Card> */}
                            <CardContent className="flex items-center justify-center">
                              <Image src={image.src} className="rounded-2xl object-cover" alt="Nooks video" width={800} height={400} />
                            </CardContent>
                          {/* </Card> */}
                        </div>
                      </CarouselItem>
                    ))}
                  </CarouselContent>
                </Carousel>
              </div>
              <div className="text-lg lg:text-2xl font-semibold">
                Imani (Faith)
              </div>
              <div className="lg:text-lg text-md">
                A nurturing nook that grounds and reassures. Ideal for reflection, self-discovery, or mindful planning, Imani encourages openness and inner balance.
              </div>
            </div>
            {/* card 4 */}
            <div className="rounded-xl shadow-md bg-[#f8f8f8] flex flex-col gap-2 p-6 mb-10 sticky top-48" id="coaching">
              <div className="p-5 bg-[#f1f1ec] w-fit rounded-lg text-green-900 text-xl">
                <FaBrain />
              </div>
              <div className="w-full flex flex-col md:flex-row my-5">
                {/* 1 */}
                <Carousel
                  plugins={[Autoplay({delay: 2000,}),]}
                  className="w-full  z-0"
                  orientation="vertical"
                >
                  <CarouselContent className="-mt-1 h-[500px] ">
                    {images1.map((image, idx) => (
                      <CarouselItem key={image.id} className="relative">
                        <div className="p-1">
                          {/* <Card> */}
                            <CardContent className="flex items-center justify-center">
                              <Image src={image.src} className="rounded-2xl object-cover" alt="Nooks video" width={800} height={400} />
                            </CardContent>
                          {/* </Card> */}
                        </div>
                      </CarouselItem>
                    ))}
                  </CarouselContent>
                </Carousel>
              </div>
              <div className="text-lg lg:text-2xl font-semibold">
                Baraka (Blessing) 
              </div>
              <div className="lg:text-lg text-md">
                A bold yet serene space with a masculine touch. Designed for focus and strength, Baraka is perfect for deep work, strategic planning, or creative exploration.
              </div>

            </div>
            {/* card 5 */}
            <div className="rounded-xl shadow-md bg-[#f8f8f8] flex flex-col gap-2 p-6 mb-10 sticky top-64" id="nursing">
              <div className="p-5 bg-[#f1f1ec] w-fit rounded-lg text-green-900 text-xl">
                <FaBaby />
              </div>
              <div className="w-full flex flex-col md:flex-row my-5">
                {/* 1 */}
                <Carousel
                  plugins={[Autoplay({delay: 2000,}),]}
                  className="w-full "
                  orientation="vertical"
                >
                  <CarouselContent className="-mt-1 h-[500px] ">
                    {images1.map((image, idx) => (
                      <CarouselItem key={image.id} className="relative">
                        <div className="p-1">
                          {/* <Card> */}
                            <CardContent className="flex items-center justify-center">
                              <Image src={image.src} className="rounded-2xl object-cover" alt="Nooks video" width={800} height={400} />
                            </CardContent>
                          {/* </Card> */}
                        </div>
                      </CarouselItem>
                    ))}
                  </CarouselContent>
                </Carousel>
              </div>
              <div className="text-lg lg:text-2xl font-semibold">
                Shangwe (Joy)
              </div>
              <div className="lg:text-lg text-md">
                A restorative nook designed for rest and renewal. While it can support work and journaling, Shangwe is especially suited for quiet pauses, relaxation, and joyful unwinding.      
              </div>
              
            </div>
            {/* card 6 */}
            <div className="rounded-xl shadow-md bg-[#f8f8f8] flex flex-col gap-2 p-6 mb-10 sticky top-48" id="coaching">
              <div className="p-5 bg-[#f1f1ec] w-fit rounded-lg text-green-900 text-xl">
                <FaBrain />
              </div>
              <div className="w-full flex flex-col md:flex-row my-5">
                {/* 1 */}
                <Carousel
                  plugins={[Autoplay({delay: 2000,}),]}
                  className="w-full  z-0"
                  orientation="vertical"
                >
                  <CarouselContent className="-mt-1 h-[500px] ">
                    {images1.map((image, idx) => (
                      <CarouselItem key={image.id} className="relative">
                        <div className="p-1">
                          {/* <Card> */}
                            <CardContent className="flex items-center justify-center">
                              <Image src={image.src} className="rounded-2xl object-cover" alt="Nooks video" width={800} height={400} />
                            </CardContent>
                          {/* </Card> */}
                        </div>
                      </CarouselItem>
                    ))}
                  </CarouselContent>
                </Carousel>
              </div>
              <div className="text-lg lg:text-2xl font-semibold">
                Tumaini (Hope) 
              </div>
              <div className="lg:text-lg text-md">
                A dedicated space for personal therapy sessions and coaching. Tumaini’s supportive ambience encourages safe, open, and transformative conversations
              </div>
            </div>
          </div>
        </div>
        {/* inquiries */}
        <div className="w-full lg:w-1/2 p-10 bg-[#f5f5f1] border-white border-1 rounded-2xl ">
          <div className="flex flex-col items-center gap-4">
            <span className="text-4xl font-bold flex items-center gap-2 text-center">Reach out for custom enquiries</span>
            <div className='flex gap-4'>
              <button className='text-white px-6 py-3 rounded-full flex gap-2 items-center p-4 bg-green-900 hover:gap-3 transition-all duration-300 ease-in-out'>
                Book now
                <FaArrowRight />
              </button>
              <button className='text-green-900 px-6 py-3 rounded-full flex gap-2 items-center bg-green-100 hover:gap-3 transition-all duration-300 ease-in-out'>
                Our Nooks
                <FaArrowRight />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Nooks
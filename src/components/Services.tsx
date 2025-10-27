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
import Link from "next/link"

const images1 = [
  {
    id: 1,
    src:
      "https://res.cloudinary.com/dz7zc7qvb/image/upload/v1761428893/DSC06632_lfakca.jpg"
  },
  {
    id: 2,
    src:
      "https://res.cloudinary.com/dz7zc7qvb/image/upload/v1761428889/DSC06628_gftucz.jpg",
  },
  {
    id: 3,
    src:
      "https://res.cloudinary.com/dz7zc7qvb/image/upload/v1761428815/DSC06683_vfjnim.jpg",
  },
  {
    id: 4,
    src:
      "https://res.cloudinary.com/dz7zc7qvb/image/upload/v1761428887/DSC06648_y4k7rd.jpg",
  },
];

const images2 = [
  {
    id: 1,
    src:
      "https://res.cloudinary.com/dz7zc7qvb/image/upload/v1761428810/DSC06547_jfjw4g.jpg",
  },
  {
    id: 2,
    src:
      "https://res.cloudinary.com/dz7zc7qvb/image/upload/v1761428726/DSC06622_xcogyp.jpg",
  },
  {
    id: 3,
    src:
      "https://res.cloudinary.com/dz7zc7qvb/image/upload/v1761428815/DSC06807_x7e87w.jpg",
  },
];

const Services = () => {
  return (
    <section className="my-24 bg-[#f1f1ec] " id="services">
      <div className="flex flex-col justify-center items-center gap-8 md:p-8 p-4 py-10 lg:px-56 lg:py-24">
        {/* title */}
        <div className="text-4xl lg:text-5xl font-bold font-serif">
          What we offer
        </div>
        {/* description */}
        <div className="text-center text-sm lg:text-lg lg:w-2/3">
          At Nooks of Eden, we provide versatile, calming spaces designed to nurture wellbeing, foster connection, and encourage mindful living. Each nook is thoughtfully curated to adapt to your needs while maintaining an atmosphere of serenity, peace and ambience.f        </div>
        {/* cards */}
        <div>
          <div className="w-full">
            {/* card 1 */}
            <div className="rounded-xl shadow-md bg-[#f8f8f8] flex flex-col gap-2 md:p-6 p-4 mb-10 lg:sticky lg:top-0" id="spaces">
              <div className="p-5 bg-[#f1f1ec] w-fit rounded-lg text-green-900 text-xl">
                <FaCouch />
              </div>
              <div className="text-md lg:text-xl font-semibold">
                Personal Private Spaces
              </div>
              <div className="lg:text-lg text-sm">
                Cozy, private corners for individuals seeking moments of solitude, reflection, meditation, or journaling.
              </div>
              <div className="w-full flex flex-col md:flex-row my-5">
                {/* 1 */}
                <Carousel
                  plugins={[Autoplay({delay: 2000,}),]}
                  className="w-full max-w-md lg:z-0 rounded-2xl"
                  orientation="vertical"
                >
                  <CarouselContent className="-mt-1 w-full h-[400px] rounded-2xl ">
                    {images1.map((image, idx) => (
                      <CarouselItem key={image.id}>
                        <div className="p-1">
                          {/* <Card> */}
                            <CardContent className="flex items-center justify-center">
                              <Image src={image.src} className="object-cover border-2 border-red-500" alt="Nooks video" width={700} height={400} />
                            </CardContent>
                          {/* </Card> */}
                        </div>
                      </CarouselItem>
                    ))}
                  </CarouselContent>
                </Carousel>
                {/* 2 */}
                <Carousel
                  plugins={[Autoplay({delay: 2400,}),]}
                  className="w-full max-w-md lg:z-0 rounded-2xl"
                  orientation="vertical"
                >
                  <CarouselContent className="-mt-1 w-full h-[400px] rounded-2xl">
                    {images2.map((image, id) => (
                      <CarouselItem key={image.id}>
                        <div className="p-1">
                          {/* <Card> */}
                            <CardContent className="flex items-center justify-center">
                              <Image src={image.src} className="object-cover" alt="Nooks video" width={700} height={400} />
                            </CardContent>
                          {/* </Card> */}
                        </div>
                      </CarouselItem>
                    ))}
                  </CarouselContent>
                </Carousel>
              </div>
            </div>
            {/* card 2 */}
            <div className="rounded-xl shadow-md bg-[#f8f8f8] flex flex-col gap-2 p-6 mb-10 lg:sticky lg:top-16" id="meetings">
              <div className="p-5 bg-[#f1f1ec] w-fit rounded-lg text-green-900 text-xl">
                <FaUsers />
              </div>
              <div className="text-md lg:text-xl font-semibold">
                Small Group Meetings
              </div>
              <div className="lg:text-lg text-sm">
                Intimate settings perfect for brainstorming sessions, wellness circles, book clubs, or creative collaborations.
              </div>
              <div className="w-full flex flex-col md:flex-row my-5">
                {/* 1 */}
                <Carousel
                  plugins={[Autoplay({delay: 2000,}),]}
                  className="w-full max-w-sm z-0"
                  orientation="vertical"
      
                >
                  <CarouselContent className="-mt-1 lg:h-[400px] lg:w-[700px] h-[300px] rounded-2xl">
                    {images1.map((image, idx) => (
                      <CarouselItem key={image.id}>
                        <div className="p-1">
                          {/* <Card> */}
                            <CardContent className="flex items-center justify-center">
                              <Image src={image.src} className="rounded-2xl object-cover" alt="Nooks video" width={700} height={300} />
                            </CardContent>
                          {/* </Card> */}
                        </div>
                      </CarouselItem>
                    ))}
                  </CarouselContent>
                </Carousel>
                {/* 2 */}
                <Carousel
                  plugins={[Autoplay({delay: 2400,}),]}
                  className="w-full max-w-sm z-0"
                  orientation="vertical"
                >
                  <CarouselContent className="-mt-1 lg:h-[400px] lg:w-[700px] h-[300px] rounded-2xl">
                    {images2.map((image, id) => (
                      <CarouselItem key={image.id}>
                        <div className="p-1">
                          {/* <Card> */}
                            <CardContent className="flex items-center justify-center">
                              <Image src={image.src} className="rounded-2xl object-cover" alt="Nooks video" width={700} height={300} />
                            </CardContent>
                          {/* </Card> */}
                        </div>
                      </CarouselItem>
                    ))}
                  </CarouselContent>
                </Carousel>
              </div>
            </div>
            {/* card 3 */}
            <div className="rounded-xl shadow-md bg-[#f8f8f8] flex flex-col gap-2 p-6 mb-10 lg:sticky lg:top-32" id="games">
              <div className="p-5 bg-[#f1f1ec] w-fit rounded-lg text-green-900 text-xl">
                <IoGameController />
              </div>
              <div className="text-md lg:text-xl font-semibold">
                Game Dates & Connection Spaces 
              </div>
              <div className="lg:text-lg text-sm">
                Warm, inviting environments for friends to bond, unwind, and share joyful experiences.
              </div>
              <div className="w-full flex flex-col md:flex-row my-5">
                {/* 1 */}
                <Carousel
                  plugins={[Autoplay({delay: 2000,}),]}
                  className="w-full max-w-sm z-0"
                  orientation="vertical"
                >
                  <CarouselContent className="-mt-1 lg:h-[400px] lg:w-[700px] h-[300px] rounded-2xl">
                    {images1.map((image, idx) => (
                      <CarouselItem key={image.id}>
                        <div className="p-1">
                          {/* <Card> */}
                            <CardContent className="flex items-center justify-center">
                              <Image src={image.src} className="rounded-2xl object-cover" alt="Nooks video" width={700} height={300} />
                            </CardContent>
                          {/* </Card> */}
                        </div>
                      </CarouselItem>
                    ))}
                  </CarouselContent>
                </Carousel>
                {/* 2 */}
                <Carousel
                  plugins={[Autoplay({delay: 2400,}),]}
                  className="w-full max-w-sm z-0"
                  orientation="vertical"
                >
                  <CarouselContent className="-mt-1 lg:h-[400px] lg:w-[700px] h-[300px] rounded-2xl">
                    {images2.map((image, id) => (
                      <CarouselItem key={image.id}>
                        <div className="p-1">
                          {/* <Card> */}
                            <CardContent className="flex items-center justify-center">
                              <Image src={image.src} className="rounded-2xl object-cover" alt="Nooks video" width={700} height={300} />
                            </CardContent>
                          {/* </Card> */}
                        </div>
                      </CarouselItem>
                    ))}
                  </CarouselContent>
                </Carousel>
              </div>
            </div>
            {/* card 4 */}
            <div className="rounded-xl shadow-md bg-[#f8f8f8] flex flex-col gap-2 p-6 mb-10 lg:sticky lg:top-48" id="coaching">
              <div className="p-5 bg-[#f1f1ec] w-fit rounded-lg text-green-900 text-xl">
                <FaBrain />
              </div>
              <div className="text-md lg:text-xl font-semibold">
                Coaching & Therapy Sessions 
              </div>
              <div className="lg:text-lg text-sm">
                Safe, supportive spaces for personal coaching, therapy, and guided self-discovery.
              </div>
              <div className="w-full flex flex-col md:flex-row my-5">
                {/* 1 */}
                <Carousel
                  plugins={[Autoplay({delay: 2000,}),]}
                  className="w-full max-w-sm z-0"
                  orientation="vertical"
                >
                  <CarouselContent className="-mt-1 lg:h-[400px] lg:w-[700px] h-[300px] rounded-2xl">
                    {images1.map((image, idx) => (
                      <CarouselItem key={image.id}>
                        <div className="p-1">
                          {/* <Card> */}
                            <CardContent className="flex items-center justify-center">
                              <Image src={image.src} className="rounded-2xl object-cover" alt="Nooks video" width={700} height={300} />
                            </CardContent>
                          {/* </Card> */}
                        </div>
                      </CarouselItem>
                    ))}
                  </CarouselContent>
                </Carousel>
                {/* 2 */}
                <Carousel
                  plugins={[Autoplay({delay: 2400,}),]}
                  className="w-full max-w-sm z-0"
                  orientation="vertical"
                >
                  <CarouselContent className="-mt-1 lg:h-[400px] lg:w-[700px] h-[300px] rounded-2xl">
                    {images2.map((image, id) => (
                      <CarouselItem key={image.id}>
                        <div className="p-1">
                          {/* <Card> */}
                            <CardContent className="flex items-center justify-center">
                              <Image src={image.src} className="rounded-2xl object-cover" alt="Nooks video" width={700} height={300} />
                            </CardContent>
                          {/* </Card> */}
                        </div>
                      </CarouselItem>
                    ))}
                  </CarouselContent>
                </Carousel>
              </div>
            </div>
            {/* card 5 */}
            <div className="rounded-xl shadow-md bg-[#f8f8f8] flex flex-col gap-2 p-6 mb-10 lg:stickylg:top-64" id="nursing">
              <div className="p-5 bg-[#f1f1ec] w-fit rounded-lg text-green-900 text-xl">
                <FaBaby />
              </div>
              <div className="text-md lg:text-xl font-semibold">
                Resting Nooks for Caregivers & Nursing Mothers
              </div>
              <div className="lg:text-lg text-sm">
                Peaceful, restorative areas designed for rest, relaxation, and quiet moments of care.              </div>
              <div className="w-full flex flex-col md:flex-row my-5">
                {/* 1 */}
                <Carousel
                  plugins={[Autoplay({delay: 2000,}),]}
                  className="w-full max-w-sm"
                  orientation="vertical"
                >
                  <CarouselContent className="-mt-1 lg:h-[400px] lg:w-[700px] h-[300px] rounded-2xl">
                    {images1.map((image, idx) => (
                      <CarouselItem key={image.id}>
                        <div className="p-1">
                          {/* <Card> */}
                            <CardContent className="flex items-center justify-center">
                              <Image src={image.src} className="rounded-2xl object-cover" alt="Nooks video" width={700} height={300} />
                            </CardContent>
                          {/* </Card> */}
                        </div>
                      </CarouselItem>
                    ))}
                  </CarouselContent>
                </Carousel>
                {/* 2 */}
                <Carousel
                  plugins={[Autoplay({delay: 2400,}),]}
                  className="w-full max-w-sm z-0"
                  orientation="vertical"
                >
                  <CarouselContent className="-mt-1 lg:h-[400px] lg:w-[700px] h-[300px] rounded-2xl">
                    {images2.map((image, id) => (
                      <CarouselItem key={image.id}>
                        <div className="p-1">
                          {/* <Card> */}
                            <CardContent className="flex items-center justify-center">
                              <Image src={image.src} className="rounded-2xl object-cover" alt="Nooks video" width={700} height={300} />
                            </CardContent>
                          {/* </Card> */}
                        </div>
                      </CarouselItem>
                    ))}
                  </CarouselContent>
                </Carousel>
              </div>
            </div>
          </div>
        </div>
        {/* tags */}
        <TagsCarousel />
        {/* inquiries */}
        <div className="w-full lg:w-1/2 md:p-10 p-4 bg-[#f5f5f1] border-white border-1 rounded-2xl ">
          <div className="flex flex-col items-center gap-4">
            <span className="text-4xl font-bold flex items-center gap-2 text-center">Reach out for custom enquiries</span>
            <div className='flex gap-4'>
              <button className='text-white text-sm lg:text-lg px-6 py-3 rounded-full flex gap-2 items-center p-4 bg-green-900 hover:gap-3 transition-all duration-300 ease-in-out'>
                <Link href="/book">Book now</Link>
                <FaArrowRight />
              </button>
              <button className='text-green-900 text-sm lg:text-lg px-6 py-3 rounded-full flex gap-2 items-center bg-green-100 hover:gap-3 transition-all duration-300 ease-in-out'>
                <Link href="#nooks">Our Nooks</Link>
                <FaArrowRight />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Services

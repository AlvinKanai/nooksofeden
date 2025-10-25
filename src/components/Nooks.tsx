import * as React from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import { Card, CardContent } from "@/components/ui/card";
import Autoplay from "embla-carousel-autoplay";
import Image from "next/image";
import { FaStar } from "react-icons/fa";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { BadgeCheck, Hammer, Ruler, Users } from "lucide-react";
import Link from "next/link";

const images1 = [
  {
    id: 1,
    src: "https://res.cloudinary.com/dz7zc7qvb/image/upload/v1756453318/Lounge_agqdhy.jpg",
  },
  {
    id: 2,
    src: "https://res.cloudinary.com/dz7zc7qvb/image/upload/v1756453318/Mwanga_gznwzr.jpg",
  },
  {
    id: 3,
    src: "https://res.cloudinary.com/dz7zc7qvb/image/upload/v1756453328/Imani_j55gp7.jpg",
  },
];

const images2 = [
  {
    id: 1,
    src: "https://res.cloudinary.com/dz7zc7qvb/image/upload/v1756453318/Lounge_agqdhy.jpg",
  },
  {
    id: 2,
    src: "https://res.cloudinary.com/dz7zc7qvb/image/upload/v1756453328/Imani_j55gp7.jpg",
  },
  {
    id: 3,
    src: "https://res.cloudinary.com/dz7zc7qvb/image/upload/v1756453318/Mwanga_gznwzr.jpg",
  },
];

const Nooks = () => {
  return (
    <section id="nooks" className="my-24 ">
      <div className="flex flex-col justify-center items-center gap-8 p-12 lg:px-56 lg:py-24">
        {/* title */}
        <div className="text-4xl lg:text-5xl font-bold font-serif">Explore our Nooks</div>
        {/* description */}
        <div className="text-center text-lg lg:w-2/3">
          At Nooks of Eden, every room is thoughtfully designed to blend
          serenity, ambience, and function. Inspired by earth tones and natural
          textures, our spaces are equipped with cozy recliner seats, floor
          pillows, soft blankets, stress balls, concentration mazes, coloring
          activities, puzzles, and word searches all to encourage calm,
          creativity, and reflection.
        </div>
        {/* cards */}
        <div className="w-full">
          <div className="w-full">
            {/* card 1 */}
            <div className="rounded-xl shadow-sm bg-[#ecebe4] border-2 border-gray-300 gap-2 md:p-6 p-1 mb-10 lg:mx-64 sticky top-0" id="spaces">
              <div className="flex flex-col gap-2">
                {/* divider */}
                <div className="p-2 w-full flex justify-between items-center">
                  <div className="w-4/5 h-0.5 bg-gray-200"></div>
                  <div className="flex gap-2"> 
                    <div className="w-6 h-6 rounded-full bg-gray-200 "></div>
                    <div className="w-6 h-6 rounded-full bg-gray-200 "></div>
                  </div>
                </div>
                {/* carousel & content */}
                <div className="w-full flex flex-col md:flex-row my-5">
                  {/* carousel */}
                  <div className="">
                    <Carousel
                      plugins={[Autoplay({ delay: 2000 })]}
                      className="w-full z-0"
                      orientation="vertical"
                    >
                      <CarouselContent className="-mt-1 h-[400px]">
                        {images1.map((image, idx) => (
                          <CarouselItem key={image.id} className="relative">
                            <div className="p-1">
                              {/* <Card> */}
                              <CardContent className="flex items-center justify-center">
                                <Image
                                  src={image.src}
                                  className="rounded-lg object-cover w-full lg:w-80 lg:h-80"
                                  alt="Nooks video"
                                  width={100}
                                  height={100}
                                />
                              </CardContent>
                              {/* </Card> */}
                            </div>
                          </CarouselItem>
                        ))}
                      </CarouselContent>
                    </Carousel>
                  </div>
                  {/* content */}
                  <div className="flex flex-col gap-2 p-4 lg:w-1/2">
                    <div className="text-lg lg:text-2xl font-semibold">
                      Mwanga(Light)
                    </div>
                    <div className="lg:text-lg text-md">
                      A bright and uplifting nook that sparks creativity and
                      clarity. Perfect for journaling, planning, or reflection,
                      Mwanga inspires fresh ideas and mindful moments.
                    </div>
                    {/* testimonial */}
                    <div className="mt-4 p-4 rounded-lg border-2 border-gray-200 bg-[#f3f3f1]">
                      <div className="flex flex-col gap-4">
                        <div>
                          “Every detail from concept to execution was flawless.
                          The space feels both elevated and deeply personal.”
                        </div>
                        <div className="flex gap-4">
                          <Avatar className="rounded-full">
                            <AvatarImage
                              src="https://github.com/evilrabbit.png"
                              alt="@evilrabbit"
                            />
                            <AvatarFallback>ER</AvatarFallback>
                          </Avatar>
                          <div>~ Sarah K</div>
                        </div>
                        <div className="flex gap-2 text-green-900">
                          <FaStar />
                          <FaStar />
                          <FaStar />
                          <FaStar />
                          <FaStar />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                  {/* Tag strip */}
                <div className="relative mt-2 sm:mt-1">
                  <div className="flex items-center justify-center gap-3 sm:gap-2 flex-wrap text-neutral-700">
                    <Divider />

                    <Tag
                      icon={<BadgeCheck size={16} />}
                      text="Creativity"
                    />
                    <span className="hidden sm:inline-block w-[2px] h-[20px] bg-white" />
                    <Tag icon={<Users size={16} />} text="Reflection" />
                    <span className="hidden sm:inline-block w-[2px] h-[20px] bg-white" />

                    <Tag
                      icon={<Hammer size={16} />}
                      text="Journaling"
                    />
                    <span className="hidden sm:inline-block w-[2px] h-[20px] bg-white" />

                    <Tag icon={<Ruler size={16} />} text="Meditation" />
                    <Divider />
                  </div>
                </div>
              </div>
            </div>
            {/* card 2 */}
            <div
              className="rounded-xl shadow-sm bg-[#ecebe4] border-2 border-gray-300 gap-2 md:p-6 mb-10 lg:mx-64 sticky top-0 p-1"
              id="spaces"
            >
              <div className="flex flex-col gap-2">
                {/* divider */}
                <div className="p-2 w-full flex justify-between items-center">
                  <div className="w-4/5 h-0.5 bg-gray-200"></div>
                  <div className="flex gap-2"> 
                    <div className="w-6 h-6 rounded-full bg-gray-200 "></div>
                    <div className="w-6 h-6 rounded-full bg-gray-200 "></div>
                  </div>
                </div>
                {/* carousel & content */}
                <div className="w-full flex flex-col md:flex-row my-5">
                  {/* carousel */}
                  <div className="">
                    <Carousel
                      plugins={[Autoplay({ delay: 2000 })]}
                      className="w-full z-0"
                      orientation="vertical"
                    >
                      <CarouselContent className="-mt-1 h-[400px]">
                        {images1.map((image, idx) => (
                          <CarouselItem key={image.id} className="relative">
                            <div className="p-1">
                              {/* <Card> */}
                              <CardContent className="flex items-center justify-center">
                                <Image
                                  src={image.src}
                                  className="rounded-lg object-cover w-full lg:w-80 lg:h-80"
                                  alt="Nooks video"
                                  width={100}
                                  height={100}
                                />
                              </CardContent>
                              {/* </Card> */}
                            </div>
                          </CarouselItem>
                        ))}
                      </CarouselContent>
                    </Carousel>
                  </div>
                  {/* content */}
                  <div className="flex flex-col gap-2 p-4 lg:w-1/2">
                    <div className="text-lg lg:text-2xl font-semibold">
                      Amani (Peace)
                    </div>
                    <div className="lg:text-lg text-md">
                      A soothing sanctuary that embodies calm. Amani offers a
                      restful space for quiet work, relaxation, or peaceful
                      concentration.
                    </div>
                    {/* testimonial */}
                    <div className="mt-4 p-4 rounded-lg border-2 border-gray-200 bg-[#f3f3f1]">
                      <div className="flex flex-col gap-4">
                        <div>
                          “Every detail from concept to execution was flawless.
                          The space feels both elevated and deeply personal.”
                        </div>
                        <div className="flex gap-4">
                          <Avatar className="rounded-full">
                            <AvatarImage
                              src="https://github.com/evilrabbit.png"
                              alt="@evilrabbit"
                            />
                            <AvatarFallback>ER</AvatarFallback>
                          </Avatar> 
                          <div>~ Sarah K</div>
                        </div>
                        <div className="flex gap-2 text-green-900">
                          <FaStar />
                          <FaStar />
                          <FaStar />
                          <FaStar />
                          <FaStar />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                  {/* Tag strip */}
                <div className="relative mt-2 sm:mt-4">
                  <div className="flex items-center justify-center gap-3 sm:gap-2 flex-wrap text-neutral-700">
                    <Divider />

                    <Tag
                      icon={<BadgeCheck size={16} />}
                      text="Planning"
                    />
                    <span className="hidden sm:inline-block w-[2px] h-[20px] bg-white" />
                    <Tag icon={<Users size={16} />} text="Focursed work" />
                    <span className="hidden sm:inline-block w-[2px] h-[20px] bg-white" />

                    <Tag
                      icon={<Hammer size={16} />}
                      text="Creativity"
                    />
                    <span className="hidden sm:inline-block w-[2px] h-[20px] bg-white" />

                    <Tag icon={<Ruler size={16} />} text="Relaxation" />
                    <Divider />
                  </div>
                </div>
              </div>
            </div>
            {/* card 3 */}
            <div className="rounded-xl shadow-sm bg-[#ecebe4] border-2 border-gray-300 gap-2 md:p-6 p-1 mb-10 lg:mx-64 sticky top-0" id="spaces">
              <div className="flex flex-col gap-2">
                {/* divider */}
                <div className="p-2 w-full flex justify-between items-center">
                  <div className="w-4/5 h-0.5 bg-gray-200"></div>
                  <div className="flex gap-2"> 
                    <div className="w-6 h-6 rounded-full bg-gray-200 "></div>
                    <div className="w-6 h-6 rounded-full bg-gray-200 "></div>
                  </div>
                </div>
                {/* carousel & content */}
                <div className="w-full flex flex-col md:flex-row my-5">
                  {/* carousel */}
                  <div className="">
                    <Carousel
                      plugins={[Autoplay({ delay: 2000 })]}
                      className="w-full z-0"
                      orientation="vertical"
                    >
                      <CarouselContent className="-mt-1 h-[400px]">
                        {images1.map((image, idx) => (
                          <CarouselItem key={image.id} className="relative">
                            <div className="p-1">
                              {/* <Card> */}
                              <CardContent className="flex items-center justify-center">
                                <Image
                                  src={image.src}
                                  className="rounded-lg object-cover w-full lg:w-80 lg:h-80"
                                  alt="Nooks video"
                                  width={100}
                                  height={100}
                                />
                              </CardContent>
                              {/* </Card> */}
                            </div>
                          </CarouselItem>
                        ))}
                      </CarouselContent>
                    </Carousel>
                  </div>
                  {/* content */}
                  <div className="flex flex-col gap-2 p-4 lg:w-1/2">
                    <div className="text-lg lg:text-2xl font-semibold">
                      Imani (Faith)
                    </div>
                    <div className="lg:text-lg text-md">
                      A nurturing nook that grounds and reassures. Ideal for
                      reflection, self-discovery, or mindful planning, Imani
                      encourages openness and inner balance.
                    </div>
                    {/* testimonial */}
                    <div className="mt-4 p-4 rounded-lg border-2 border-gray-200 bg-[#f3f3f1]">
                      <div className="flex flex-col gap-4">
                        <div>
                          “Every detail from concept to execution was flawless.
                          The space feels both elevated and deeply personal.”
                        </div>
                        <div className="flex gap-4">
                          <Avatar className="rounded-full">
                            <AvatarImage
                              src="https://github.com/evilrabbit.png"
                              alt="@evilrabbit"
                            />
                            <AvatarFallback>ER</AvatarFallback>
                          </Avatar> 
                          <div>~ Sarah K</div>
                        </div>
                        <div className="flex gap-2 text-green-900">
                          <FaStar />
                          <FaStar />
                          <FaStar />
                          <FaStar />
                          <FaStar />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                  {/* Tag strip */}
                <div className="relative mt-2 sm:mt-4">
                  <div className="flex items-center justify-center gap-3 sm:gap-2 flex-wrap text-neutral-700">
                    <Divider />

                    <Tag
                      icon={<BadgeCheck size={16} />}
                      text="Rest & Relaxtion"
                    />
                    <span className="hidden sm:inline-block w-[2px] h-[20px] bg-white" />
                    <Tag icon={<Users size={16} />} text="Prefect for work" />
                    <span className="hidden sm:inline-block w-[2px] h-[20px] bg-white" />

                    <Tag
                      icon={<Hammer size={16} />}
                      text="Cozy Retreat"
                    />
                    <span className="hidden sm:inline-block w-[2px] h-[20px] bg-white" />

                    <Tag icon={<Ruler size={16} />} text="Journaling" />
                    <Divider />
                  </div>
                </div>
              </div>
            </div>
            {/* card 4 */}
            <div className="rounded-xl shadow-sm bg-[#ecebe4] border-2 border-gray-300 gap-2 md:p-6 p-1 mb-10 lg:mx-64 sticky top-0" id="spaces">
              <div className="flex flex-col gap-2">
                {/* divider */}
                <div className="p-2 w-full flex justify-between items-center">
                  <div className="w-4/5 h-0.5 bg-gray-200"></div>
                  <div className="flex gap-2"> 
                    <div className="w-6 h-6 rounded-full bg-gray-200 "></div>
                    <div className="w-6 h-6 rounded-full bg-gray-200 "></div>
                  </div>
                </div>
                {/* carousel & content */}
                <div className="w-full flex flex-col md:flex-row my-5">
                  {/* carousel */}
                  <div className="">
                    <Carousel
                      plugins={[Autoplay({ delay: 2000 })]}
                      className="w-full z-0"
                      orientation="vertical"
                    >
                      <CarouselContent className="-mt-1 h-[400px]">
                        {images1.map((image, idx) => (
                          <CarouselItem key={image.id} className="relative">
                            <div className="p-1">
                              {/* <Card> */}
                              <CardContent className="flex items-center justify-center">
                                <Image
                                  src={image.src}
                                  className="rounded-lg object-cover w-full lg:w-80 lg:h-80"
                                  alt="Nooks video"
                                  width={100}
                                  height={100}
                                />
                              </CardContent>
                              {/* </Card> */}
                            </div>
                          </CarouselItem>
                        ))}
                      </CarouselContent>
                    </Carousel>
                  </div>
                  {/* content */}
                  <div className="flex flex-col gap-2 p-4 lg:w-1/2">
                    <div className="text-lg lg:text-2xl font-semibold">
                      Baraka (Blessing)
                    </div>
                    <div className="lg:text-lg text-md">
                      A bold yet serene space with a masculine touch. Designed
                      for focus and strength, Baraka is perfect for deep work,
                      strategic planning, or creative exploration.
                    </div>
                    {/* testimonial */}
                    <div className="mt-4 p-4 rounded-lg border-2 border-gray-200 bg-[#f3f3f1]">
                      <div className="flex flex-col gap-4">
                        <div>
                          “Every detail from concept to execution was flawless.
                          The space feels both elevated and deeply personal.”
                        </div>
                        <div className="flex gap-4">
                          <Avatar className="rounded-full">
                            <AvatarImage
                              src="https://github.com/evilrabbit.png"
                              alt="@evilrabbit"
                            />
                            <AvatarFallback>ER</AvatarFallback>
                          </Avatar> 
                          <div>~ Sarah K</div>
                        </div>
                        <div className="flex gap-2 text-green-900">
                          <FaStar />
                          <FaStar />
                          <FaStar />
                          <FaStar />
                          <FaStar />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                  {/* Tag strip */}
                <div className="relative mt-2 sm:mt-4">
                  <div className="flex items-center justify-center gap-3 sm:gap-2 flex-wrap text-neutral-700">
                    <Divider />

                    <Tag
                      icon={<BadgeCheck size={16} />}
                      text="Masculine energy"
                    />
                    <span className="hidden sm:inline-block w-[2px] h-[20px] bg-white" />
                    <Tag icon={<Users size={16} />} text="Great for planning" />
                    <span className="hidden sm:inline-block w-[2px] h-[20px] bg-white" />

                    <Tag
                      icon={<Hammer size={16} />}
                      text="Perfect for work"
                    />
                    <span className="hidden sm:inline-block w-[2px] h-[20px] bg-white" />

                    <Tag icon={<Ruler size={16} />} text="Reflection" />
                    <Divider />
                  </div>
                </div>
              </div>
            </div>
            {/* card 5 */}
            <div className="rounded-xl shadow-sm bg-[#ecebe4] border-2 border-gray-300 gap-2 md:p-6 p-1 mb-10 lg:mx-64 sticky top-0" id="spaces">
              <div className="flex flex-col gap-2">
                {/* divider */}
                <div className="p-2 w-full flex justify-between items-center">
                  <div className="w-4/5 h-0.5 bg-gray-200"></div>
                  <div className="flex gap-2"> 
                    <div className="w-6 h-6 rounded-full bg-gray-200 "></div>
                    <div className="w-6 h-6 rounded-full bg-gray-200 "></div>
                  </div>
                </div>
                {/* carousel & content */}
                <div className="w-full flex flex-col md:flex-row my-5">
                  {/* carousel */}
                  <div className="">
                    <Carousel
                      plugins={[Autoplay({ delay: 2000 })]}
                      className="w-full z-0"
                      orientation="vertical"
                    >
                      <CarouselContent className="-mt-1 h-[400px]">
                        {images1.map((image, idx) => (
                          <CarouselItem key={image.id} className="relative">
                            <div className="p-1">
                              {/* <Card> */}
                              <CardContent className="flex items-center justify-center">
                                <Image
                                  src={image.src}
                                  className="rounded-lg object-cover w-full lg:w-80 lg:h-80"
                                  alt="Nooks video"
                                  width={100}
                                  height={100}
                                />
                              </CardContent>
                              {/* </Card> */}
                            </div>
                          </CarouselItem>
                        ))}
                      </CarouselContent>
                    </Carousel>
                  </div>
                  {/* content */}
                  <div className="flex flex-col gap-2 p-4 lg:w-1/2">
                    <div className="text-lg lg:text-2xl font-semibold">
                      Shangwe (Joy)
                    </div>
                    <div className="lg:text-lg text-md">
                      A restorative nook designed for rest and renewal. While it
                      can support work and journaling, Shangwe is especially
                      suited for quiet pauses, relaxation, and joyful unwinding.
                    </div>
                    {/* testimonial */}
                    <div className="mt-4 p-4 rounded-lg border-2 border-gray-200 bg-[#f3f3f1]">
                      <div className="flex flex-col gap-4">
                        <div>
                          “Every detail from concept to execution was flawless.
                          The space feels both elevated and deeply personal.”
                        </div>
                        <div className="flex gap-4">
                          <Avatar className="rounded-full">
                            <AvatarImage
                              src="https://github.com/evilrabbit.png"
                              alt="@evilrabbit"
                            />
                            <AvatarFallback>ER</AvatarFallback>
                          </Avatar> 
                          <div>~ Sarah K</div>
                        </div>
                        <div className="flex gap-2 text-green-900">
                          <FaStar />
                          <FaStar />
                          <FaStar />
                          <FaStar />
                          <FaStar />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                  {/* Tag strip */}
                <div className="relative mt-2 sm:mt-4">
                  <div className="flex items-center justify-center gap-3 sm:gap-2 flex-wrap text-neutral-700">
                    <Divider />

                    <Tag
                      icon={<BadgeCheck size={16} />}
                      text="Great for rest"
                    />
                    <span className="hidden sm:inline-block w-[2px] h-[20px] bg-white" />
                    <Tag icon={<Users size={16} />} text="Journalling" />
                    <span className="hidden sm:inline-block w-[2px] h-[20px] bg-white" />

                    <Tag
                      icon={<Hammer size={16} />}
                      text="Meditation"
                    />
                    <span className="hidden sm:inline-block w-[2px] h-[20px] bg-white" />

                    <Tag icon={<Ruler size={16} />} text="Creativity" />
                    <Divider />
                  </div>
                </div>
              </div>
            </div>
            {/* card 6 */}
            <div className="rounded-xl shadow-sm bg-[#ecebe4] border-2 border-gray-300 gap-2 md:p-6 p-2 mb-10 lg:mx-64 sticky top-0" id="spaces">
              <div className="flex flex-col gap-2">
                {/* divider */}
                <div className="p-2 w-full flex justify-between items-center">
                  <div className="w-4/5 h-0.5 bg-gray-200"></div>
                  <div className="flex gap-2"> 
                    <div className="w-6 h-6 rounded-full bg-gray-200 "></div>
                    <div className="w-6 h-6 rounded-full bg-gray-200 "></div>
                  </div>
                </div>
                {/* carousel & content */}
                <div className="w-full flex flex-col md:flex-row my-5">
                  {/* carousel */}
                  <div className="">
                    <Carousel
                      plugins={[Autoplay({ delay: 2000 })]}
                      className="w-full z-0"
                      orientation="vertical"
                    >
                      <CarouselContent className="-mt-1 h-[400px]">
                        {images1.map((image, idx) => (
                          <CarouselItem key={image.id} className="relative">
                            <div className="p-1">
                              {/* <Card> */}
                              <CardContent className="flex items-center justify-center">
                                <Image
                                  src={image.src}
                                  className="rounded-lg object-cover w-full lg:w-80 lg:h-80"
                                  alt="Nooks video"
                                  width={100}
                                  height={100}
                                />
                              </CardContent>
                              {/* </Card> */}
                            </div>
                          </CarouselItem>
                        ))}
                      </CarouselContent>
                    </Carousel>
                  </div>
                  {/* content */}
                  <div className="flex flex-col gap-2 p-4 lg:w-1/2">
                    <div className="text-lg lg:text-2xl font-semibold">
                      Tumaini (Hope)
                    </div>
                    <div className="lg:text-lg text-md">
                      A dedicated space for personal therapy sessions and
                      coaching. Tumaini’s supportive ambience encourages safe,
                      open, and transformative conversations.
                    </div>
                    {/* testimonial */}
                    <div className="mt-4 p-4 rounded-lg border-2 border-gray-200 bg-[#f3f3f1]">
                      <div className="flex flex-col gap-4 m-2">
                        <div>
                          “Every detail from concept to execution was flawless.
                          The space feels both elevated and deeply personal.”
                        </div>
                        <div className="flex gap-4">
                          <Avatar className="rounded-full">
                            <AvatarImage
                              src="https://github.com/evilrabbit.png"
                              alt="@evilrabbit"
                            />
                            <AvatarFallback>ER</AvatarFallback>
                          </Avatar> 
                          <div>~ Sarah K</div>
                        </div>
                        <div className="flex gap-2 text-green-900">
                          <FaStar />
                          <FaStar />
                          <FaStar />
                          <FaStar />
                          <FaStar />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                {/* Tag strip */}
                <div className="relative mt-2 sm:mt-4">
                  <div className="flex items-center justify-center gap-3 sm:gap-2 flex-wrap text-neutral-700">
                    <Divider />

                    <Tag
                      icon={<BadgeCheck size={16} />}
                      text="Private Nook"
                    />
                    <span className="hidden sm:inline-block w-[2px] h-[20px] bg-white" />
                    <Tag icon={<Users size={16} />} text="Therapy Sessions" />
                    <span className="hidden sm:inline-block w-[2px] h-[20px] bg-white" />

                    <Tag
                      icon={<Hammer size={16} />}
                      text="Coaching sessions"
                    />
                    <span className="hidden sm:inline-block w-[2px] h-[20px] bg-white" />

                    <Tag icon={<Ruler size={16} />} text="Planning and reflection" />
                    <Divider />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-6 flex items-center gap-4">
          <a
            className="inline-flex items-center gap-3 bg-[#123824] text-white px-6 py-3 rounded-full shadow-md text-sm md:text-base"
            href="#"
          >
            <Link href="/book">Contact us</Link>
            <svg
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M5 12h14M13 5l7 7-7 7"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>

          <a
            className="inline-flex items-center gap-3 bg-[#edf6d8] text-[#2b422f] px-6 py-3 rounded-full text-sm md:text-base"
            href="#"
          >
            <Link href="#services">Our Services</Link>
            <svg
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M5 12h14M13 5l7 7-7 7"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>

          <div className="flex-1 border-t border-white/60 ml-6" />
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

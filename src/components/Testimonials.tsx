"use client";
import * as React from "react";
import { useState } from "react";
import CountUp from "react-countup";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import Image from "next/image";
import { FaStar } from "react-icons/fa"

const testimonials = [
  {
    image: "https://res.cloudinary.com/dz7zc7qvb/image/upload/f_auto,q_auto,w_200,h_200,c_fill/v1761543878/8734_nz9w5i.jpg",
    title: "Gladice Wanjiku",
    description: "Nooks of Eden is a hidden gem! The tranquility and beauty of the place are unmatched. I had a wonderful time and will definitely be back.",
  },
  {
    image: "https://res.cloudinary.com/dz7zc7qvb/image/upload/f_auto,q_auto,w_200,h_200,c_fill/v1761543859/60667_afpcha.jpg",
    title: "Danstan Lang'at",
    description: "The perfect getaway from the hustle and bustle of the city. The staff is incredibly friendly and the amenities are top-notch.",
  },
  {
    image: "https://res.cloudinary.com/dz7zc7qvb/image/upload/f_auto,q_auto,w_200,h_200,c_fill/v1761543894/38086167_8600477_rfit6h.jpg",
    title: "Jennifer Oluoch",
    description: "I came here for a solo retreat and it was everything I hoped for and more. The serene environment is perfect for reflection and relaxation.",
  },
  {
    image: "https://res.cloudinary.com/dz7zc7qvb/image/upload/f_auto,q_auto,w_200,h_200,c_fill/v1761543861/52081_frziwm.jpg",
    title: "Fredrick Musyoka",
    description: "Nooks of Eden exceeded my expectations! The attention to detail in the design and the quality of service made my stay unforgettable.",
  },
  {
    image: "https://res.cloudinary.com/dz7zc7qvb/image/upload/f_auto,q_auto,w_200,h_200,c_fill/v1761543876/281548_nxeawq.jpg",
    title: "Rebecca Quinn",
    description: "I was impressed by the attention to detail in the design of the nooks. Each one is unique and beautifully crafted. A truly luxurious experience.",
  },
];

const Testimonials = () => {
  const [startCounter, setStartCounter] = useState(false);

  const plugin = React.useRef(
    Autoplay({ delay: 2000, stopOnInteraction: true })
  );

  const handleMouseEnter = () => {
    setStartCounter(true);
  };
  return (
    <section className="my-6 bg-[#ecebe4] w-full">
      <div className="flex flex-col justify-center items-center gap-4 p-6 lg:px-56 lg:py-36">
        <h1 className="text-center text-3xl capitalize font-serif lg:text-5xl">
          Trusted by our clients
        </h1>
        {/* description */}
        <div className="text-center text-sm lg:text-lg lg:w-2/3">
          Our commitment to excellence has earned us the trust and satisfaction of our valued clients. Here's what they have to say about their experiences with us.
        </div>
        <div
          className="gap-8 flex flex-col items-center w-full"
          onMouseEnter={handleMouseEnter}
        >
          <Carousel
            plugins={[plugin.current]}
            className="mt-12 w-full"
            onMouseEnter={() => plugin.current.play()}
            onMouseLeave={() => plugin.current.stop()}
          >
            <CarouselContent>
              {testimonials.map((testimonial, index) => (
                <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3 flex flex-col w-3/5 md:w-full">
                  <div className="p-2 border-white border-2 rounded-xl h-full">
                    <div className="flex flex-col gap-4 p-6 bg-[#f6f4ed] rounded-lg h-full">
                      <Image src={testimonial.image} className="rounded-xl object-cover w-16 h-16" alt={`${testimonial.title} testimonial`} width={64} height={64} loading="lazy" />
                      <div className="text-xl font-semibold text-green-900">
                        {testimonial.title}
                      </div>
                      <div className="text-md">{testimonial.description}</div>
                      <div className="flex justify-between items-center">
                        <div className="w-2/3 h-0.5 bg-green-800"></div>
                        <div className="flex gap-2">
                          <div className="text-green-900"><FaStar /></div>
                          <div className="text-green-900"><FaStar /></div>
                          <div className="text-green-900"><FaStar /></div>
                          <div className="text-green-900"><FaStar /></div>
                          <div className="text-green-900"><FaStar /></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
          {/* counter */}
          <div className="mt-4 border-2 border-white rounded-xl w-full md:w-4/5">
            <div className="px-4 lg:px-24 py-16 gap-6 lg:gap-24 grid grid-cols-2 lg:grid-cols-4 justify-center items-center rounded-xl bg-[#f6f4ed]">
              {/* 1 */}
              <div className="flex flex-col items-center justify-center text-center gap-2">
                <h2 className="text-2xl lg:text-4xl font-bold text-green-900 font-serif">
                  {startCounter && (
                    <CountUp start={0} end={5} duration={2} delay={0} />
                  )}
                  +
                </h2>
                <p className="text-lg">Nooks</p>
              </div>

              {/* 2 */}
              <div className="flex flex-col items-center justify-center text-center gap-2">
                <h2 className="text-2xl lg:text-4xl font-bold text-green-900 font-serif">
                  {startCounter && (
                    <CountUp start={0} end={2} duration={2} delay={0} />
                  )}
                  +
                </h2>
                <p className="text-lg">Years of experience</p>
              </div>
              {/* 3 */}
              <div className="flex flex-col items-center justify-center text-center gap-2">
                <h2 className="text-2xl lg:text-4xl font-bold text-green-900 font-serif">
                  {startCounter && (
                    <CountUp start={0} end={1000} duration={2} delay={0} />
                  )}
                  +
                </h2>
                <p className="text-lg">Happy Clients</p>
              </div>

              {/* 4 */}
              <div className="flex flex-col items-center justify-center text-center gap-2">
                <h2 className="text-2xl lg:text-4xl font-bold text-green-900 font-serif">
                  {startCounter && (
                    <CountUp start={0} end={5} duration={2} delay={0} />
                  )}
                  /5
                </h2>
                <p className="text-lg">Rating</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
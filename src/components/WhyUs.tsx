import * as React from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import { FaRecycle, FaHeart, FaUsers, FaConciergeBell, FaCity } from "react-icons/fa";

const reasons = [
  {
    icon: <FaRecycle />,
    title: "Versatile Spaces",
    description: "From private meditation corners and therapy spaces to dynamic group meeting areas, you'll find the perfect setting for any activity.",
  },
  {
    icon: <FaHeart />,
    title: "Curated for Wellbeing",
    description: "We've considered every detail, to create an environment that promotes mental clarity and nurtures your overall wellbeing.",
  },
  {
    icon: <FaUsers />,
    title: "Foster Collaboration",
    description: "Whether it's a book club discussion or a game date with friends, we provide an inviting atmosphere for meaningful interactions.",
  },
  {
    icon: <FaConciergeBell />,
    title: "All-Inclusive Amenities",
    description: "Enjoy complimentary coffee and tea, a fully equipped kitchen and a range of resources like a library and puzzles, to enhance your stay.",
  },
  {
    icon: <FaCity />,
    title: "Sanctuary in the City",
    description: "We offer a peaceful retreat where you can find the space and serenity you need to focus, create, and connect without leaving the city.",
  },
];

const WhyUs = () => {
  const plugin = React.useRef(
    Autoplay({ delay: 2000, stopOnInteraction: true })
  );

  return (
    <div className="my-6">
      <div className="flex flex-col justify-center items-center gap-8 p-12 lg:px-56 lg:py-24">
        {/* title */}
        <div className="text-4xl lg:text-5xl font-bold text-center">
          Why Nooks of Eden?
        </div>
        {/* description */}
        <div className="text-center text-lg lg:w-2/3">
          At Nooks of Eden, we offer more than just spaces. We provide sanctuaries designed for focus, connection and rejuvenation. Whether you're seeking a quiet corner for reflection, a vibrant space for collaboration or a peaceful haven to recharge, our nooks are thoughtfully curated to meet your needs.
        </div>
        {/* reasons */}
        <Carousel
          plugins={[plugin.current]}
          className="w-full mt-12"
          onMouseEnter={() => plugin.current.play()}
          onMouseLeave={() => plugin.current.stop()}
        >
          <CarouselContent>
            {reasons.map((reason, index) => (
              <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3 flex flex-col">
                <div className="p-2 border-gray-200 border-2 rounded-xl h-full">
                  <div className="flex flex-col gap-4 p-6 bg-[#f1f1ec] rounded-lg h-full">
                    <div className="bg-white p-4 w-fit rounded-lg text-2xl text-[#BA6D4E]">
                      {reason.icon}
                    </div>
                    <div className="text-2xl font-semibold text-[#BA6D4E]">
                      {reason.title}
                    </div>
                    <div className="text-lg">{reason.description}</div>
                    <div className="flex justify-between items-center">
                      <div className="w-2/3 h-0.5 bg-[#ffcdb9]"></div>
                      <div className="flex gap-2">
                        <div className="p-3 rounded-full bg-[#ffcdb9] w-3 h-3"></div>
                        <div className="p-3 rounded-full bg-[#ffcdb9] w-3 h-3"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </div>
    </div>
  );
};

export default WhyUs;
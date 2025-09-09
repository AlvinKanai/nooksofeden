
import * as React from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import { FaYinYang, FaKitchenSet, FaMugHot, FaTree, FaBrain, FaGamepad, FaPeopleArrows, FaPen, FaPuzzlePiece, FaBook } from "react-icons/fa6";
import { FaParking, FaRestroom, FaUsers, FaEnvira, FaChessBoard, FaCouch, FaUserFriends, FaHandHoldingHeart, FaCoffee, FaDollarSign } from "react-icons/fa";

const tags1 = [
  { icon: <FaYinYang />, text: "Calm Corners" },
  { icon: <FaKitchenSet />, text: "Kitchen Access" },
  { icon: <FaMugHot />, text: "Complimentary Coffee" },
  { icon: <FaTree />, text: "Outdoor Backyard Lounge" },
  { icon: <FaBrain />, text: "Therapy Space" },
  { icon: <FaGamepad />, text: "Game dates" },
  { icon: <FaPeopleArrows />, text: "Connection spaces" },
  { icon: <FaPen />, text: "Stationery" },
  { icon: <FaPuzzlePiece />, text: "Mindful Puzzles" },
  { icon: <FaBook />, text: "Library" },
];

const tags2 = [
  { icon: <FaParking />, text: "Ample parking" },
  { icon: <FaRestroom />, text: "Lounge area" },
  { icon: <FaUsers />, text: "Therapy sessions" },
  { icon: <FaEnvira />, text: "Serene environment" },
  { icon: <FaChessBoard />, text: "Board games" },
  { icon: <FaCouch />, text: "Cozzy Lounge" },
  { icon: <FaUserFriends />, text: "Private Spaces" },
  { icon: <FaUsers />, text: "Group Meetings" },
  { icon: <FaCoffee />, text: "Tea / Coffee station" },
  { icon: <FaHandHoldingHeart />, text: "Fair pricing" },
];

const TagsCarousel = () => {
  return (
    <div className="w-full flex flex-col gap-4">
      <Carousel
        plugins={[Autoplay({ delay: 2000, stopOnInteraction: false })]}
        opts={{
          align: "start",
          loop: true,
        }}
        className="w-full"
      >
        <CarouselContent>
          {tags1.map((tag, index) => (
            <CarouselItem key={index} className="basis-auto">
              <div className="py-2 px-4 flex gap-2 items-center bg-[#f5f5f1] border-white border-1 text-green-900 font-semibold rounded-full text-nowrap text-sm lg:text-md">
                {tag.icon}
                {tag.text}
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
      <Carousel
        plugins={[Autoplay({ delay: 2000, stopOnInteraction: false, direction: "backward" })]}
        opts={{
          align: "start",
          loop: true,
        }}
        className="w-full"
      >
        <CarouselContent>
          {tags2.map((tag, index) => (
            <CarouselItem key={index} className="basis-auto">
              <div className="py-2 px-4 flex gap-2 items-center bg-[#f5f5f1] border-white border-1 text-green-900 font-semibold rounded-full text-nowrap text-sm lg:text-md">
                {tag.icon}
                {tag.text}
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
    </div>
  );
};

export default TagsCarousel;

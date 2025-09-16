import * as React from "react";
import { AnimatedTestimonials } from "@/components/ui/animated-testimonials";

const reasons = [
  {
    quote: "From private meditation corners and therapy spaces to dynamic group meeting areas, you'll find the perfect setting for any activity.",
    name: "Versatile Spaces",
    designation: "",
    src: "https://res.cloudinary.com/dz7zc7qvb/image/upload/v1756453318/DSC06603_ajg6xm.jpg",
  },
  {
    quote:
    "We've considered every detail, to create an environment that promotes mental clarity and nurtures your overall wellbeing.",
    name: "Curated for Wellbeing",
    designation: "",
    src: "https://res.cloudinary.com/dz7zc7qvb/image/upload/v1756453316/Baraka_qxq4pp.jpg",
  },
  {
    quote:
    "Whether it's a book club discussion or a game date with friends, we provide an inviting atmosphere for meaningful interactions.",
    name: "Foster Collaboration",
    designation: "",
    src: "https://res.cloudinary.com/dz7zc7qvb/image/upload/v1756453318/Lounge_agqdhy.jpg",
  },
  {
    quote:
    "Enjoy complimentary coffee and tea, a fully equipped kitchen and a range of resources like a library and puzzles, to enhance your stay.",
    name: "All-Inclusive Amenities",
    designation: "",
    src: "https://res.cloudinary.com/dz7zc7qvb/image/upload/v1756453317/Kitchen_dqa0gd.jpg",
  },
  {
    quote:
    "We offer a peaceful retreat where you can find the space and serenity you need to focus, create, and connect without leaving the city.",
    name: "Sanctuary in the City",
    designation: "",
    src: "https://res.cloudinary.com/dz7zc7qvb/image/upload/v1756453322/Outdoor_sitting_kvtsnn.jpg",
  },
];

const WhyUs = () => {
  return (
    <section className="my-6">
      <div className="flex flex-col justify-center items-center gap-8 p-12 lg:px-56">
        {/* title */}
        <div className="text-4xl lg:text-5xl font-bold text-center">
          Why Nooks of Eden?
        </div>
        {/* description */}
        <div className="text-center text-lg lg:w-2/3 text-gray-500">
          At Nooks of Eden, we offer more than just spaces. We provide sanctuaries designed for focus, connection and rejuvenation. Whether you're seeking a quiet corner for reflection, a vibrant space for collaboration or a peaceful haven to recharge, our nooks are thoughtfully curated to meet your needs.
        </div>
        {/* reasons */}
        <AnimatedTestimonials testimonials={reasons} />
      </div>
    </section>
  );
};

export default WhyUs;
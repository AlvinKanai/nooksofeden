'use client'

import Image from "next/image";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import WhyUs from "@/components/WhyUs";
import Testimonials from "@/components/Testimonials";
import Nooks from "@/components/Nooks";
import Faqs from "@/components/Faqs";
import Rates from "@/components/Rates";

export default function Home() {
  return (
    <div>
      <Hero />
      <Services />
      <WhyUs/>
      <Testimonials />
      <Nooks />
      <Faqs />
      <Rates />
    </div>
  );
}

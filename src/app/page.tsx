"use client";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import WhyUs from "@/components/WhyUs";
import Testimonials from "@/components/Testimonials";
import Nooks from "@/components/Nooks";
import Faqs from "@/components/Faqs";
import Rates from "@/components/Rates";
import Team from "@/components/TeamSection";

export default function Home() {
  return (
    <div>
      <Hero />
      <Services />
      <WhyUs />
      <Testimonials />
      <Nooks />
      <Faqs />
      <Rates />
      <Team />
    </div>
  );
}

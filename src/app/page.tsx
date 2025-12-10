"use client";
import Script from "next/script";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import WhyUs from "@/components/WhyUs";
import Testimonials from "@/components/Testimonials";
import Nooks from "@/components/Nooks";
import Faqs from "@/components/Faqs";
// import Team from "@/components/TeamSection";

export default function Home() {
  return (
    <div>
      <Script
        id="video-structured-data-home"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            {
              "@context": "https://schema.org",
              "@type": "VideoObject",
              "name": "Nooks of Eden Overview",
              "description": "A quick look at the serene retreats and wellness spaces at Nooks of Eden in Kilimani, Nairobi.",
              "thumbnailUrl": "https://res.cloudinary.com/dz7zc7qvb/video/upload/q_auto:low,f_auto/v1761804105/General_-_Made_with_Clipchamp_1_lyxpl5.jpg",
              "uploadDate": "2024-01-01",
              "duration": "PT0M30S",
              "contentUrl": "https://res.cloudinary.com/dz7zc7qvb/video/upload/q_auto:low,f_auto/v1761804105/General_-_Made_with_Clipchamp_1_lyxpl5.mp4",
              "embedUrl": "https://res.cloudinary.com/dz7zc7qvb/video/upload/q_auto:low,f_auto/v1761804105/General_-_Made_with_Clipchamp_1_lyxpl5.mp4",
              "isFamilyFriendly": true,
              "publisher": {
                "@type": "Organization",
                "name": "Nooks of Eden",
                "logo": {
                  "@type": "ImageObject",
                  "url": "https://nooksofeden.com/logo.png",
                  "width": 512,
                  "height": 512
                }
              }
            },
            {
              "@context": "https://schema.org",
              "@type": "VideoObject",
              "name": "Imani Nook Walkthrough",
              "description": "A calm walkthrough of the Imani (Faith) nook, designed for reflection, therapy sessions, and mindful work.",
              "thumbnailUrl": "https://res.cloudinary.com/dz7zc7qvb/video/upload/q_auto:low,f_auto/v1761803984/Imani_-_Made_with_Clipchamp_igxwpk.jpg",
              "uploadDate": "2024-01-01",
              "duration": "PT0M30S",
              "contentUrl": "https://res.cloudinary.com/dz7zc7qvb/video/upload/q_auto:low,f_auto/v1761803984/Imani_-_Made_with_Clipchamp_igxwpk.mp4",
              "embedUrl": "https://res.cloudinary.com/dz7zc7qvb/video/upload/q_auto:low,f_auto/v1761803984/Imani_-_Made_with_Clipchamp_igxwpk.mp4",
              "isFamilyFriendly": true,
              "publisher": {
                "@type": "Organization",
                "name": "Nooks of Eden",
                "logo": {
                  "@type": "ImageObject",
                  "url": "https://nooksofeden.com/logo.png",
                  "width": 512,
                  "height": 512
                }
              }
            }
          ])
        }}
      />
      <Hero />
      <Services />
      <WhyUs />
      <Testimonials />
      <Nooks />
      <Faqs />
      {/* <Rates /> */}
      {/* <Team /> */}
    </div>
  );
}

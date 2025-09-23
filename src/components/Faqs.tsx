"use client";

import Image from "next/image";
import { FaArrowRight } from 'react-icons/fa'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

export default function FAQHero() {

  return (
    <section className="relative py-24 md:py-36 bg-[#ecebe4] w-full">
      <div className="container mx-auto max-w-6xl px-4">
        <div className="text-center">
          <h1 className="text-4xl lg:text-5xl font-bold ">
            Your Questions, Answered Clearly
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg md:text-base text-gray-600">
            Find answers to common questions about our spaces, bookings, and what
            to expect during your visit. If you don't find what you're looking
            for, please get in touch!
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          {/* LEFT: Quote card */}
          <div className="relative mx-auto lg:mx-0 w-full max-w-[640px]">
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <div className="relative h-80 md:h-[420px] bg-black backdrop-blur-md">
                <Image
                  src="https://res.cloudinary.com/dz7zc7qvb/image/upload/v1756453318/Lounge_agqdhy.jpg"
                  alt="quote bg"
                  fill
                  style={{ objectFit: "cover", filter: "brightness(0.55)" }}
                />

                {/* Overlay content */}
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-8">
                  <span className="text-white font-bold text-5xl">"</span>
                  <div className="text-white text-2xl md:text-3xl">
                    "Solitude is the furnace
                    <br /> of transformation"
                  </div>

                  <div className="mt-6 flex items-center gap-3 text-sm text-white">
                    <div className="w-8 h-8 rounded-full overflow-hidden border-2 border-gray-200 contain-layout">
                      <Image
                        src="https://res.cloudinary.com/dz7zc7qvb/image/upload/v1756453318/Lounge_agqdhy.jpg"
                        alt="avatar"
                        width={32}
                        height={32}
                      />
                    </div>
                    <div className="text-lg text-white">Henri Nouwel</div>
                  </div>
                </div>
              </div>
            </div>

            {/* shadow reflection */}
            <div className="mt-4 h-3 rounded-b-2xl bg-gradient-to-b from-transparent to-gray-900/10 filter blur-[12px]" />
          </div>

          {/* RIGHT: Accordion */}
          <div>
            <div className="space-y-4">
              <Accordion
                type="single"
                collapsible
                className="w-full text-lg mb-4"
                defaultValue="item-1"
              >
                <AccordionItem value="item-1" className="border-2 border-gray-300 rounded-lg p-2 mb-2 bg-[#f3f2f0]">
                  <AccordionTrigger>How do I make a booking?</AccordionTrigger>
                  <AccordionContent className="flex flex-col gap-4 text-balance">
                    <p>
                      You can book your preferred nook by filling out our online booking form or contacting us directly via phone, email, or WhatsApp. Once we receive your request, we’ll confirm your booking and send you payment details.
                    </p>
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-2"className="border-2 border-gray-300 rounded-lg p-2 mb-2 bg-[#f3f2f0]" >
                  <AccordionTrigger>What are your rates?</AccordionTrigger>
                  <AccordionContent className="flex flex-col gap-4 text-balance">
                    <p>
                      Our pricing is KES 1,000 per hour, with a discount of KES 500 per hour for bookings longer than 3 hours. We also offer flexible packages:                      
                    </p>
                    <p>
                      Half-Day (4 hrs) : KES 3,500  
                      <br/>
                      Full Day (8 hrs) : KES 7,500
                      <br/> 
                      Weekly Pass : KES 37,500 (based on KES 7,500/day) 
                      <br/>
                      Monthly Pass : KES 150,000"
                    </p>
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-3" className="border-2 border-gray-300 rounded-lg p-2 mb-2 bg-[#f3f2f0]">
                  <AccordionTrigger>What amenities are included?</AccordionTrigger>
                  <AccordionContent className="flex flex-col gap-4 text-balance">
                    <p>
                      We’ve created a comfort-first experience for our guests. Your booking includes:
                    </p>
                    <p>
                      Recliner seats, floor pillows, cozy blankets & throws
                      <br/>
                      Mindful tools: stress balls, concentration mazes, puzzles, coloring sheets, and word searches.
                      <br/>
                      Kitchen access: You’re welcome to bring your own lunch; we provide a fridge & microwave
                      <br/>
                      Complimentary coffee & tea station
                      <br/>
                      Outdoor backyard lounge: Enjoy your lunch or a peaceful coffee break in our serene outdoor seating area
                    </p>
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-4" className="border-2 border-gray-300 rounded-lg p-2 mb-2 bg-[#f3f2f0]">
                  <AccordionTrigger>What's your cancellation policy?</AccordionTrigger>
                  <AccordionContent className="flex flex-col gap-4 text-balance">
                    <p>
                      We understand that plans change.                                                                  
                    </p>
                    <p>
                      Free cancellation: Cancellation 24 hours prior to your booking.
                      <br/>
                      50% charge: Cancellation less than 24 hours in advance.
                      <br/>
                      No-shows: Fully charged 
                    </p>
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-5" className="border-2 border-gray-300 rounded-lg p-2 mb-2 bg-[#f3f2f0]" >
                  <AccordionTrigger>Is Wi-Fi available?</AccordionTrigger>
                  <AccordionContent className="flex flex-col gap-4 text-balance">
                    <p>
                      Yes, all nooks are equipped with high speed Wi-Fi for work, research, or personal use.
                    </p>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
              {/* buttons */}
              <div className='flex gap-4'>
                <button className='text-white px-6 py-3 rounded-full flex gap-2 items-center p-4 bg-green-900 hover:gap-3 transition-all duration-300 ease-in-out'>
                  Book now
                  <FaArrowRight />
                </button>
                <button className='text-white px-6 py-3 rounded-full flex gap-2 items-center bg-[#e9b6a2] hover:gap-3 transition-all duration-300 ease-in-out'>
                  Our Services
                  <FaArrowRight />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

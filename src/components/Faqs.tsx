"use client";

import Image from "next/image";
import { RxArrowRight } from "react-icons/rx";
import SetmoreButton from './SetmoreButton';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import Link from "next/link";

export default function FAQHero() {

  return (
    <section className="w-full bg-[#ecebe4]">
      <div className="flex flex-col justify-center items-center gap-4 md:p-8 p-4 py-10 lg:px-56 lg:py-24">
        <h1 className="text-3xl text-center lg:text-5xl font-serif">
          Your Questions, Answered Clearly
        </h1>
        <div className="text-center text-sm lg:text-lg lg:w-2/3">
          Find answers to common questions about our nooks, booking process, amenities, and more. We're here to help you make the most of your serene experience at Nooks of Eden.
        </div>

        <div className="mt-6 flex flex-col md:flex-row gap-4 items-start w-full md:w-4/5">
          {/* LEFT: Quote card */}
          <div className="relative mx-auto lg:mx-0 w-full max-w-[640px]">
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <div className="relative h-80 md:h-[500px] bg-black backdrop-blur-md">
                <Image
                  src="https://res.cloudinary.com/dz7zc7qvb/image/upload/v1761428725/DSC06679_tlgy2a.jpg"
                  alt="quote bg"
                  fill
                  style={{ objectFit: "cover", filter: "brightness(0.55)" }}
                />

                {/* Overlay content */}
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-8">
                  <span className="text-white font-bold font-serif text-5xl">"</span>
                  <div className="text-white font-serif text-3xl md:text-4xl">
                    Solitude is the furnace
                    <br /> of transformation
                  </div>
                  <div className="text-md text-white mt-6">Henri Nouwel</div>
                </div>
              </div>
            </div>

            {/* shadow reflection */}
            <div className="mt-4 h-3 rounded-b-2xl bg-gradient-to-b from-transparent to-gray-900/10 filter blur-[12px]" />
          </div>

          {/* RIGHT: Accordion */}
          <div className="w-full">
            <div className="space-y-4">
              <Accordion
                type="single"
                collapsible
                className="w-full mb-4"
                defaultValue="item-1"
              >
                <AccordionItem value="item-1" className="rounded-2xl p-2 mb-2 border-2 border-white bg-[#f6f4ed]">
                  <AccordionTrigger className="text-md font-medium font-green-900 hover:no-underline">How do I make a booking?</AccordionTrigger>
                  <AccordionContent className="flex flex-col gap-4 text-balance text-md">
                    <p>
                      Booking a nook is easy! Simply visit our booking page, select your preferred nook, date, and time, and complete the reservation form.
                    </p>
                    <p>
                      You'll receive a confirmation email with all the details.
                    </p>
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-2" className="rounded-2xl p-2 mb-2 border-2 border-white bg-[#f6f4ed]" >
                  <AccordionTrigger className="text-md hover:no-underline">What are your rates?</AccordionTrigger>
                  <AccordionContent className="flex flex-col gap-4 text-balance text-md">
                    <p>
                      Our pricing is designed to be flexible and affordable, catering to various needs. Here are our standard rates:
                    </p>
                    <p>
                      Hourly Rate: Kes. 1000 (min 2 hours)
                      <br />
                      Half-Day Rate (4 hours): Kes. 3,500
                      <br />
                      Full-Day Rate (8 hours): Kes. 7,500
                    </p>

                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-3" className="rounded-2xl p-2 mb-2 border-2 border-white bg-[#f6f4ed]">
                  <AccordionTrigger className="text-md hover:no-underline">What amenities are included?</AccordionTrigger>
                  <AccordionContent className="flex flex-col gap-4 text-balance text-md">
                    <p>
                      We’ve created a comfort-first experience for our guests. Your booking includes:
                    </p>
                    <ul className="list-disc list-inside">
                      <li>High-speed Wi-Fi</li>
                      <li>Complimentary tea and coffee</li>
                      <li>Kitchen access to bring your own lunch</li>
                      <li>Quiet ambiance for focus and relaxation</li>
                      <li>Mindful tools such as stress balls, puzzles and word search</li>
                      <li>Outdoor backyard lounge to enjoy your lunch or a peaceful coffee break</li>
                      <li>Comfortable seating with recliner seats, floor pillows and cozy blankets</li>
                    </ul>
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-4" className="rounded-2xl p-2 mb-2 border-2 border-white bg-[#f6f4ed]">
                  <AccordionTrigger className="text-md hover:no-underline">What's your cancellation policy?</AccordionTrigger>
                  <AccordionContent className="flex flex-col gap-4 text-balance text-md">
                    <p>
                      We understand that plans can change. Our cancellation policy is as follows:
                    </p>
                    <p>
                      Cancellations made more than 24 hours before the booking time will receive a full refund.
                      <br />
                      Cancellations made within 24 hours of the booking time will incur a 50% cancellation fee.
                      <br />
                      No-shows will be charged the full booking amount.
                    </p>

                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-5" className="rounded-2xl p-2 mb-2 border-2 border-white bg-[#f6f4ed]" >
                  <AccordionTrigger className="text-md hover:no-underline">Is Wi-Fi available?</AccordionTrigger>
                  <AccordionContent className="flex flex-col gap-4 text-balance text-md">
                    <p>
                      Yes, we provide high-speed Wi-Fi in all our nooks to ensure you stay connected during your visit.
                    </p>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
              {/* buttons */}
              <div className='flex gap-4 mt-6'>
                {/* <Link href="/book" className='text-white border-white border-2 shadow-md text-sm lg:text-lg px-6 py-3 rounded-full flex gap-2 items-center p-4 bg-green-900 hover:gap-3 transition-all duration-300 ease-in-out'>
                  Get Started
                  <RxArrowRight />
                </Link> */}
                <SetmoreButton className='text-white border-white border-2 shadow-md text-sm lg:text-lg px-6 py-3 rounded-full flex gap-2 items-center p-4 bg-green-900 hover:gap-3 transition-all duration-300 ease-in-out' />
                <Link href='https://api.whatsapp.com/send/?phone=254740763453&text&type=phone_number&app_absent=0' target='_blank' className='text-green-900 shadow-md text-sm lg:text-lg px-6 py-3 rounded-full flex gap-2 items-center bg-[#f6f4ed] border-2 border-white  hover:gap-3 transition-all duration-300 ease-in-out'>
                  Contact Us
                  <RxArrowRight />
                </Link>

              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

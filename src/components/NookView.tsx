// components/NookView.tsx
"use client";

import Link from "next/link";
import { CgEditBlackPoint } from "react-icons/cg";
import SetmoreButton from './SetmoreButton';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { FaStar } from "react-icons/fa";
import type { Nook } from "@/lib/nooks";

export default function NookView({ nook }: { nook: Nook }) {
  const {
    id,
    title,
    description,
    tocIds,
    heroMedia,
    gallery,
    introBody,
    contentBody,
    review,
  } = nook;

  return (
    <section>
      <div className="flex flex-col justify-center items-center gap-8 md:mx-10 lg:mx-36 mx-4">
        <div className="bg-linear-180 from-[#ecebe4e7] to-[#f7f4f200] rounded-4xl p-4 py-10 md:p-7 lg:p-28">
          {/* header */}
          <div className="w-full flex flex-col lg:flex-row gap-4 justify-between items-center mb-4">
            <div className="flex flex-col items-start w-full lg:w-1/2">
              <h1 className="text-3xl lg:text-4xl font-serif text-center">
                {title}
              </h1>
              <div className="text-sm lg:text-lg text-justify text-gray-700 mt-4">
                {description}
              </div>
            </div>

            {/* toc */}
            <div className="bg-[#f7f5ef] border-2 border-white p-6 flex flex-col gap-2 rounded-2xl w-full lg:w-1/3">
              <div className="border-b-2 border-gray-200 py-2">
                <Link href={`#${tocIds.intro}`}>Introduction</Link>
              </div>
              <div className="border-b-2 border-gray-200 py-2">
                <Link href={`#${tocIds.content}`}>Content</Link>
              </div>
              <div className="py-2">
                <Link href={`#${tocIds.book}`}>Book {title.split(" ")[0]}</Link>
              </div>
            </div>
          </div>

          {/* Card 1: hero media */}
          <div
            className="w-full bg-white rounded-3xl border-2 border-gray-300 p-1 my-4"
            id="spaces"
          >
            <div className="flex flex-col gap-2 m-1 bg-[#ecebe4] rounded-xl p-1">
              <div className="p-2 w-full flex justify-between items-center">
                <div className="w-4/5 h-0.5 bg-[#e0dfd8]" />
                <div className="flex gap-2">
                  <div className="w-4 lg:w-6 h-4 lg:h-6 rounded-full bg-[#e0dfd8]" />
                  <div className="w-4 lg:w-6 h-4 lg:h-6 rounded-full bg-[#e0dfd8]" />
                </div>
              </div>
              <div className="w-full my-2">{heroMedia}</div>
            </div>
          </div>

          {/* Introduction */}
          <div
            id={tocIds.intro}
            className="w-full flex flex-col lg:flex-row justify-between items-start gap-4 py-4 lg:py-16 border-b-2 border-gray-300"
          >
            <div className="my-2 flex items-center justify-center lg:w-1/3">
              <button className="border-2 text-sm lg:text-lg border-white bg-[#f6f4ed] text-center text-green-900 px-6 py-3 rounded-full flex justify-center gap-2 items-center hover:gap-3 transition-all">
                <CgEditBlackPoint /> Introduction
              </button>
            </div>
            {introBody}
          </div>

          {/* Content */}
          <div
            id={tocIds.content}
            className="w-full flex flex-col lg:flex-row justify-between items-start gap-4 py-4 lg:py-16"
          >
            <div className="my-2 flex items-center justify-center lg:w-1/3">
              <button className="border-2 text-sm lg:text-lg border-white bg-[#f6f4ed] text-center text-green-900 px-6 py-3 rounded-full flex justify-center gap-2 items-center hover:gap-3 transition-all">
                <CgEditBlackPoint /> Content
              </button>
            </div>
            {contentBody}
          </div>

          {/* Card 2: gallery */}
          <div
            className="w-full bg-white rounded-3xl border-2 border-gray-300 p-1 my-4 mb-4 lg:mb-16"
            id="spaces"
          >
            <div className="flex flex-col gap-2 m-1 bg-[#ecebe4] rounded-xl p-1">
              <div className="p-2 w-full flex justify-between items-center">
                <div className="w-4/5 h-0.5 bg-[#e0dfd8]" />
                <div className="flex gap-2">
                  <div className="w-4 lg:w-6 h-4 lg:h-6 rounded-full bg-[#e0dfd8]" />
                  <div className="w-4 lg:w-6 h-4 lg:h-6 rounded-full bg-[#e0dfd8]" />
                </div>
              </div>
              <div className="w-full my-2">{gallery}</div>
            </div>
          </div>

          {/* Book section */}
          <div
            id={tocIds.book}
            className="w-full flex flex-col lg:flex-row justify-between items-start gap-4 py-4 lg:py-16 border-t-2 border-gray-300"
          >
            <div className="my-2 flex items-center justify-center lg:w-1/3">
              <button className="border-2 text-sm lg:text-lg border-white bg-[#f6f4ed] text-center text-green-900 px-6 py-3 rounded-full flex justify-center gap-2 items-center hover:gap-3 transition-all">
                <CgEditBlackPoint /> Book {title.split(" ")[0]}
              </button>
            </div>

            <div className="text-sm lg:text-lg lg:w-2/3">
              <div className="flex flex-col gap-2">
                {/* review */}
                <div className="flex flex-col gap-4 bg-[#f6f4ed] p-6 rounded-xl mb-4">
                  <div className="text-md">{review.text}</div>
                  <div className="w-full my-2 h-0.5 bg-gray-200" />
                  <div className="flex gap-4">
                    <Avatar className="rounded-full">
                      <AvatarImage src={review.avatarUrl} alt="Avatar" />
                      <AvatarFallback>NR</AvatarFallback>
                    </Avatar>
                    <div className="text-md">
                      <div className="font-bold">{review.name}</div>
                      <div className="text-sm text-gray-600">{review.role}</div>
                    </div>
                  </div>
                  <div className="flex gap-4 items-center text-gray-700">
                    <div className="flex gap-2 text-green-900">
                      <FaStar />
                      <FaStar />
                      <FaStar />
                      <FaStar />
                      <FaStar />
                    </div>
                    <div className="h-0.5 bg-gray-200 w-full" />
                  </div>
                </div>

                <div className="text-sm lg:text-lg">
                  To experience the ambiance of the {title.split(" ")[0]} nook,
                  simply book your session through our website.
                </div>

                <div className="flex gap-4 my-4">
                  {/* <Link
                    href="/book"
                    className="text-white text-sm lg:text-lg px-6 py-3 rounded-full flex gap-2 items-center p-4 bg-green-900 border-white border-2 shadow-md hover:gap-3 transition-all"
                  >
                    Book now
                  </Link> */}
                  <SetmoreButton className="text-white text-sm lg:text-lg px-6 py-3 rounded-full flex gap-2 items-center p-4 bg-green-900 border-white border-2 shadow-md hover:gap-3 transition-all">
                    Book now
                  </SetmoreButton>
                  <Link
                    href="/our-nooks"
                    className="text-green-900 shadow-md border-2 border-white text-sm lg:text-lg px-6 py-3 rounded-full flex gap-2 items-center bg-[#f6f4ed] hover:gap-3 transition-all"
                  >
                    See more nooks
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

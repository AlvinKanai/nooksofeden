import { RxArrowRight } from "react-icons/rx";

const WhyUs = () => {
  return (
    <section className="w-full">
      <div className="flex flex-col justify-center items-center gap-8 md:p-8 p-4 py-10 lg:px-56 lg:py-24">

        {/* reasons */}
        <div className="flex flex-col md:flex-row gap-6 md:gap-12 md:justify-between items-start w-full">
          {/* Description & CTA */}
          <div className="flex flex-col w-full gap-4 md:w-1/2 lg:w-2/5 lg:sticky top-24" >
            <div className="text-3xl lg:text-5xl font-serif">
              Why Nooks of Eden?
            </div>
            <div className="text-md lg:text-lg">
              At Nooks of Eden, we believe that the right environment can transform your experience. Here are some compelling reasons to choose us for your next retreat or gathering:
            </div>
            <div className='flex gap-4'>
              <a href="#nooks" className='text-white border-white border-2 shadow-md text-sm lg:text-lg px-6 py-3 rounded-full flex gap-2 items-center p-4 bg-green-900 hover:gap-3 transition-all duration-300 ease-in-out'>
                Explore nooks
                <RxArrowRight />
              </a>
            </div>
          </div>
          {/* Sticky scroll with reasons */}
          <div className="flex flex-col gap-4 w-full md:w-1/2 lg:w-2/5">
            {/* 1 */}
            <div className="w-full bg-white rounded-3xl border-2 border-gray-300 p-2 sticky top-36">
              <div className="flex flex-col gap-2 p-2 bg-[#ecebe4] rounded-xl">
                <div className="text-sm lg:text-lg font-semibold p-2">
                  Versatile Spaces
                </div>
                <div className="text-sm lg:text-lg p-2">
                  From private meditation corners and therapy spaces to dynamic group meeting areas, you'll find the perfect setting for any activity.
                </div>
                <div className="p-2 w-full flex justify-between items-center">
                  <div className="w-4/5 h-0.5 bg-[#e0dfd8]"></div>
                  <div className="flex gap-2"> 
                    <div className="w-4 lg:w-6 h-4 lg:h-6 rounded-full bg-[#e0dfd8]"></div>
                    <div className="w-4 lg:w-6 h-4 lg:h-6 rounded-full bg-[#e0dfd8]"></div>                  
                  </div>
                </div>
              </div>
            </div>
            {/* 2 */}
            <div className="w-full bg-white rounded-3xl border-2 border-gray-300 p-2 sticky top-48">
              <div className="flex flex-col gap-2 p-2 bg-[#ecebe4] rounded-xl">
                <div className="text-sm lg:text-lg font-semibold p-2">
                  All-inclusive Amenities
                </div>
                <div className="text-sm lg:text-lg p-2">
                  Enjoy complimentary coffee and tea, a fully equipped kitchen and a range of resources like a library and puzzles, to enhance your stay.
                </div>
                <div className="p-2 w-full flex justify-between items-center">
                  <div className="w-4/5 h-0.5 bg-[#e0dfd8]"></div>
                  <div className="flex gap-2"> 
                    <div className="w-4 lg:w-6 h-4 lg:h-6 rounded-full bg-[#e0dfd8]"></div>
                    <div className="w-4 lg:w-6 h-4 lg:h-6 rounded-full bg-[#e0dfd8]"></div>                  
                  </div>
                </div>
              </div>
            </div>
            {/* 3 */}
            <div className="w-full bg-white rounded-3xl border-2 border-gray-300 p-2 sticky top-60">
              <div className="flex flex-col gap-2 p-2 bg-[#ecebe4] rounded-xl">
                <div className="text-sm lg:text-lg font-semibold p-2">
                  Sanctuary in the City
                </div>
                <div className="text-sm lg:text-lg p-2">
                  We offer a peaceful retreat where you can find the space and serenity you need to focus, create, and connect without leaving the city.
                </div>
                <div className="p-2 w-full flex justify-between items-center">
                  <div className="w-4/5 h-0.5 bg-[#e0dfd8]"></div>
                  <div className="flex gap-2"> 
                    <div className="w-4 lg:w-6 h-4 lg:h-6 rounded-full bg-[#e0dfd8]"></div>
                    <div className="w-4 lg:w-6 h-4 lg:h-6 rounded-full bg-[#e0dfd8]"></div>                  
                  </div>
                </div>
              </div>
            </div>
            {/* 4 */}
            <div className="w-full bg-white rounded-3xl border-2 border-gray-300 p-2 sticky top-72">
              <div className="flex flex-col gap-2 p-2 bg-[#ecebe4] rounded-xl">
                <div className="text-sm lg:text-lg font-semibold p-2">
                  Curated for Wellbeing
                </div>
                <div className="text-sm lg:text-lg p-2">
                  We've considered every detail, to create an environment that promotes mental clarity and nurtures your overall wellbeing.
                </div>
                <div className="p-2 w-full flex justify-between items-center">
                  <div className="w-4/5 h-0.5 bg-[#e0dfd8]"></div>
                  <div className="flex gap-2"> 
                    <div className="w-4 lg:w-6 h-4 lg:h-6 rounded-full bg-[#e0dfd8]"></div>
                    <div className="w-4 lg:w-6 h-4 lg:h-6 rounded-full bg-[#e0dfd8]"></div>                  
                  </div>
                </div>
              </div>
            </div>
            {/* 5 */}
            <div className="w-full bg-white rounded-3xl border-2 border-gray-300 p-2 sticky top-80">
              <div className="flex flex-col gap-2 p-2 bg-[#ecebe4] rounded-xl">
                <div className="text-sm lg:text-lg font-semibold p-2">
                  Foster Collaboration
                </div>
                <div className="text-sm lg:text-lg p-2">
                  Whether it's a book club discussion or a game date with friends, we provide an inviting atmosphere for meaningful interactions.
                </div>
                <div className="p-2 w-full flex justify-between items-center">
                  <div className="w-4/5 h-0.5 bg-[#e0dfd8]"></div>
                  <div className="flex gap-2"> 
                    <div className="w-4 lg:w-6 h-4 lg:h-6 rounded-full bg-[#e0dfd8]"></div>
                    <div className="w-4 lg:w-6 h-4 lg:h-6 rounded-full bg-[#e0dfd8]"></div>                  
                  </div>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default WhyUs;
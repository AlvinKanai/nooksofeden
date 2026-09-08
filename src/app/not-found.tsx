import Link from "next/link"

const NotFoundPage = () => {
  return (
    <section className="w-full">
      <div className="flex flex-col justify-center items-center gap-4 md:p-8 p-4 py-10 lg:px-72 lg:py-24">
        <div className="">
          <h1 className="text-9xl font-bold text-green-900/15 animate-bounce">404</h1>
        </div>
        <div className="text-center flex flex-col gap-4">
          <div className="text-3xl lg:text-5xl font-serif">Oops! The page you're looking for doesn't exist.</div>
          <div className="text-md lg:text-lg text-gray-600">It seems you've ventured into uncharted territory. Let's get you back on track!</div>
        </div>
        <div className="w-fit">
            <Link href="/" className='text-white border-white border-2 shadow-md text-sm lg:text-lg px-6 py-3 rounded-full flex gap-2 items-center p-4 bg-green-900 hover:gap-3 transition-all duration-300 ease-in-out'>
              Go to Homepage
            </Link>
          </div>
      </div>
    </section>
  )
}

export default NotFoundPage
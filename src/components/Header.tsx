import Image from 'next/image';
import Link from 'next/link';
import { FaFacebook, FaInstagram, FaTiktok, FaWhatsapp } from 'react-icons/fa';

const Header = () => {
  return (
    <div>
      <div className='flex justify-between items-center p-10 lg:px-72'>

        {/* logo */}
        <div className="">
          <Link href="/">
            <Image src="https://res.cloudinary.com/dz7zc7qvb/image/upload/v1756455389/Logo_le9sml.png" alt="Nooks of Eden Logo" width={300} height={70} />
          </Link>  
        </div>
        {/* socials */}
        <div className="hidden md:flex lg:gap-6 text-2xl md:text-xl text-gray-700">
          <div className="border-r-1 border-l-1 px-4">
            <a href='https://www.instagram.com/nooksofeden' target='_blank'>
              <FaInstagram />
            </a>            
          </div>
          <div className="border-r-1 pr-4">
            <a href='https://www.tiktok.com/@nooks.of.eden' target='_blank'>
              <FaTiktok />
            </a> 
          </div>
          <div className="border-r-1 pr-4">
            <a href='https://www.facebook.com/nooksofeden/' target='_blank'>
              <FaFacebook />
            </a>
          </div>
          <div className="border-r-1 pr-4">
            <a href='https://api.whatsapp.com/send/?phone=254740763453&text&type=phone_number&app_absent=0' target='_blank'> 
              <FaWhatsapp />
            </a>
          </div>
        </div>

      </div>
    </div>
  )
}

export default Header
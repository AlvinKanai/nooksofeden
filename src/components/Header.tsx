import Image from 'next/image';
import Link from 'next/link';
import { PiTiktokLogoDuotone, PiWhatsappLogoDuotone, PiInstagramLogoDuotone   } from "react-icons/pi";
import { TbBrandFacebook } from "react-icons/tb";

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
        <div className="hidden md:flex md:gap-10 text-2xl text-green-900">
          <div className="">
            <a href='https://www.instagram.com/nooksofeden' target='_blank'>
              <PiInstagramLogoDuotone />
            </a>            
          </div>
          <div className="">
            <a href='https://www.tiktok.com/@nooks.of.eden' target='_blank'>
              <PiTiktokLogoDuotone />
            </a> 
          </div>
          <div className="">
            <a href='https://www.facebook.com/nooksofeden/' target='_blank'>
              <TbBrandFacebook />
            </a>
          </div>
          <div className="">
            <a href='https://api.whatsapp.com/send/?phone=254740763453&text&type=phone_number&app_absent=0' target='_blank'> 
              <PiWhatsappLogoDuotone />
            </a>
          </div>
        </div>

      </div>
    </div>
  )
}

export default Header
import vitcorLogo from '../assets/Victor.gif'
import { FaInstagram, FaFacebook } from 'react-icons/fa'
const Footer = ()=>{
    return(
        <>
            <div className="bg-gray-700 w-full grid lg:grid-cols-6 h-75 mt-6 md:grid-cols-3">
                <div className="Logo flex justify-center items-center">
                    <img src={vitcorLogo} alt='Logo' className='w-30'/>
                </div>
                <div className='About flex flex-col pt-14 lg:pr-0 md:pr-4 lg:pl-0 md:pl-4 sm:pl-10'>
                    <p className='text-white text-xs'>ABOUT US</p>
                    <p className='text-orange-500 font-bold'>_____</p> <br />
                    <p><a className='text-white text-xs font-thin hover:text-gray-500 transition-all duration-150' href="#">ABOUT US</a></p>
                    <p><a className='text-white text-xs font-thin hover:text-gray-500 transition-all duration-150' href="#">SHAFT NUMBER</a></p>
                    <p><a className='text-white text-xs font-thin hover:text-gray-500 transition-all duration-150' href="#">TECHNOLOGIES</a></p>
                    <p><a className='text-white text-xs font-thin hover:text-gray-500 transition-all duration-150' href="#">LASER ENGRAVED CODE</a></p>
                    <p><a className='text-white text-xs font-thin hover:text-gray-500 transition-all duration-150' href="#">HOLOGRAM STICKER</a></p>
                </div>
                <div className='AboutBadminton flex flex-col pt-14 bg-gray-700 lg:pl-0 md:pl-4 sm:pl-10'>
                    <p className='text-white text-xs'>ABOUT BADMINTON</p>
                    <p className='text-orange-500 font-bold'>_____</p> <br />
                    <p><a className='text-white text-xs font-thin hover:text-gray-500 transition-all duration-150' href="#">KNOWLEDG</a></p>
                    <p><a className='text-white text-xs font-thin hover:text-gray-500 transition-all duration-150' href="#">PRODUCTS</a></p>
                    <p><a className='text-white text-xs font-thin hover:text-gray-500 transition-all duration-150' href="#">PROFESSIONALS</a></p>
                    <p><a className='text-white text-xs font-thin hover:text-gray-500 transition-all duration-150' href="#">COACHING</a></p>
                    <p><a className='text-white text-xs font-thin hover:text-gray-500 transition-all duration-150' href="#">RULES</a></p>
                </div>
                <div className='CustomerService flex flex-col pt-14 bg-gray-700 lg:pl-0 md:pl-4 sm:pl-10'>
                    <p className='text-white text-xs'>CUSTOMER SERVICE</p>
                    <p className='text-orange-500 font-bold'>_____</p> <br />
                    <p><a className='text-white text-xs font-thin hover:text-gray-500 transition-all duration-150' href="#">LOCAL CONTACTS</a></p>
                    <p><a className='text-white text-xs font-thin hover:text-gray-500 transition-all duration-150' href="#">CONTACT US</a></p>
                    <p><a className='text-white text-xs font-thin hover:text-gray-500 transition-all duration-150' href="#">FAQ</a></p>
                </div>
                <div className='terms flex flex-col pt-14 bg-gray-700 lg:pl-0 md:pl-4 sm:pl-10'>
                    <p className='text-white text-xs'>TERMS</p>
                    <p className='text-orange-500 font-bold'>_____</p> <br />
                    <p><a className='text-white text-xs font-thin hover:text-gray-500 transition-all duration-150' href="#">PRIVACY</a></p>
                </div>
                <div className="socialMedia flex flex-col items-end justify-center space-y-5 pr-1 bg-gray-700 lg:pl-0 md:pl-4 sm:pl-10">
                    <div className="icons flex space-x-4">
                        <a href="#"><FaFacebook className='text-white text-2xl hover:text-gray-500 transition-all duration-150'/></a>
                        <a href="#"><FaInstagram className='text-white text-2xl hover:text-gray-500 transition-all duration-150'/></a>
                    </div>
                    <div className="rights">
                        <p className='text-white text-xs'>©2026 VICTOR RACKETS IND. CORP.All rights reserved</p>
                    </div>
                </div>
            </div> 
        </>
    )
}

export default Footer
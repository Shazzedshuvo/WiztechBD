import React from 'react';
import { FaFacebookF, FaTwitter, FaInstagram, FaWhatsapp, FaTiktok } from 'react-icons/fa';
import { IoMailOutline } from "react-icons/io5";
import { FiPhone } from "react-icons/fi";


const GradientTitle = ({ text }) => (
  <h1
    className="
      text-[264px] 
      font-semibold 
      tracking-wider 
      text-center 
      p-0 
      m-0 
      bg-clip-text 
      text-transparent
    "
    style={{

      backgroundImage: 'linear-gradient(90deg, #8A7384 28.67%, #CAC3C3 46.17%)',
  
      fontFamily: 'Alexandria, sans-serif',
      lineHeight: '100%',
      letterSpacing: '0.04em',
    }}
  >
    {text}
  </h1>
);


export const Fottar = () => {
  return (
  
    <footer 
      className="w-full pt-[60px] pb-4 px-10 relative overflow-hidden"
      style={{
    
        background: 'linear-gradient(180deg, #251621 0%, #42233A 100%)',
        borderTopLeftRadius: '40px',
        borderTopRightRadius: '40px',
        minHeight: '604px', 
      }}
    >

      <div 
        className="absolute left-0 right-0 z-0"
        style={{ 
 
            bottom: '-10px', 
            height: '339px',
            width: '100%',
        }}
      >
        <GradientTitle text="WiztecBD" />
      </div>


      <div className="relative z-10 text-white max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
 
          <div>
            <h3 className="text-xl font-bold mb-4">About Us</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><a href="#" className="hover:text-white transition duration-200">Resources</a></li>
              <li><a href="#" className="hover:text-white transition duration-200">Company</a></li>
              <li><a href="#" className="hover:text-white transition duration-200">Property</a></li>
              <li><a href="#" className="hover:text-white transition duration-200">Contact Us</a></li>
            </ul>
          </div>


          <div>
            <h3 className="text-xl font-bold mb-4">Contact Us</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li className="flex items-center">
                <IoMailOutline className="mr-2" />
                <span>hello.abc@gmail.com</span>
              </li>
              <li className="flex items-center">
                <FiPhone className="mr-2" />
                <span>+012233455667</span>
              </li>
            </ul>
          </div>


          <div>
            <h3 className="text-xl font-bold mb-4">Follow Us</h3>
            <div className="flex space-x-3">
              <a href="#" className="p-2 border border-gray-500 rounded-full hover:bg-white hover:text-[#42233A] transition duration-200">
                <FaFacebookF className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 border border-gray-500 rounded-full hover:bg-white hover:text-[#42233A] transition duration-200">
                <FaTwitter className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 border border-gray-500 rounded-full hover:bg-white hover:text-[#42233A] transition duration-200">
                <FaInstagram className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 border border-gray-500 rounded-full hover:bg-white hover:text-[#42233A] transition duration-200">
                <FaWhatsapp className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 border border-gray-500 rounded-full hover:bg-white hover:text-[#42233A] transition duration-200">
                <FaTiktok className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>


        <div className="mt-8 pt-4 text-right text-xs text-gray-400">
          <p>© 2025 Havenix. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};
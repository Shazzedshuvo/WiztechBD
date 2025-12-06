"use client";

import { useState } from "react";
import Link from "next/link";
import { AiOutlineHeart } from "react-icons/ai";
import { HiMenu, HiOutlineX } from "react-icons/hi";
import { usePathname } from "next/navigation";
import Image from "next/image";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const PRIMARY_COLOR = "#6c0443";

  const navLinks = [
    { name: "Buy", href: "/buy" },
    { name: "Rent", href: "/rent" },
    { name: "Sell", href: "/sell" },
    { name: "Agents", href: "/agents" },
    { name: "Blogs", href: "/blogs" },
    { name: "Contact Us", href: "/contact" },
  ];

  return (
    <nav className="bg-white sticky top-0 z-50 max-w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          <Link
            href="/"
            className="flex-shrink-0 flex items-center gap-1 cursor-pointer"
          >
          
        <div className="w-[176.37px]">  
           <Image
                    src="/logo.png"
           
                       alt="Background Image"
                       width={800} 
                       height={500} 
           
                     /></div>
            
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex space-x-8 items-center text-gray-700">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;

              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className="font-normal text-base transition duration-200 hover:text-[#6c0443]"
                  style={{
                    color: isActive ? PRIMARY_COLOR : "gray",
                  }}
                >
                  {link.name}
                </Link>
              );
            })}
          </div>
          <div className="hidden md:flex items-center space-x-4">
            <button
              className={`flex items-center gap-1 text-gray-700 hover:text-[#6c0443] transition`}
            >
              <AiOutlineHeart size={20} className="text-gray-600" />
              <span className="font-normal text-sm">Favourite</span>
            </button>

            <Link
              href="/login"
              className="text-white px-5 py-2.5 rounded-full font-medium shadow-md transition duration-300 hover:opacity-90"
              style={{ backgroundColor: PRIMARY_COLOR }}
            >
              Login Now
            </Link>
          </div>

          {/* Mobile Menu */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-600 hover:text-[#6c0443]"
            >
              {!isOpen ? <HiMenu size={32} /> : <HiOutlineX size={32} />}
            </button>
          </div>
        </div>
      </div>
      {isOpen && (
        <div className="md:hidden bg-white shadow-lg absolute w-full left-0">
          <div className="px-4 pt-2 pb-6 space-y-2">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;

              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className="block px-3 py-2 rounded-md text-base font-medium hover:text-[#6c0443] hover:bg-gray-50"
                  style={{
                    color: isActive ? PRIMARY_COLOR : "gray",
                  }}
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </Link>
              );
            })}

            <div className="border-t border-gray-100 my-2 pt-2">
              <button className="flex items-center gap-2 w-full text-left px-3 py-2 text-gray-700 hover:text-[#6c0443] hover:bg-gray-50">
                <AiOutlineHeart size={20} />
                Favourite
              </button>

              <div className="mt-4 px-3">
                <Link
                  href="/login"
                  className="block w-full text-center text-white px-4 py-3 rounded-full font-medium hover:opacity-90"
                  style={{ backgroundColor: PRIMARY_COLOR }}
                  onClick={() => setIsOpen(false)}
                >
                  Login Now
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;

"use client";

import React from "react";
import Image from "next/image";
import { FaGoogle, FaApple, FaEnvelope } from "react-icons/fa";

const Rigistar = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div 
        className="flex bg-white shadow-2xl rounded-xl overflow-hidden"
        style={{ width: 1296.13, height: 912.16 }} 
      >
        <div className="w-full lg:w-1/2 p-12 flex flex-col justify-center">
          <div className="text-center mb-8 ">
            <Image 
              src="/logo.png"
              alt="WiztecBD Logo"
              width={176} 
              height={50} 
              className="mx-auto"
            />
            <h1 className="text-4xl font-bold text-gray-800 mt-4">Create New Account</h1>
            <p className="text-xl text-gray-500 mt-2">Let's login to grab amazing deal</p>
          </div>
          <div className="space-y-6 mt-10">
            <button className="w-full flex items-center justify-center border border-gray-300 rounded-lg py-4 hover:bg-gray-50 transition duration-150">
              <FaGoogle className="w-6 h-6 text-gray-600 mr-4" />
              <span className="text-lg font-medium text-gray-700">Continue with Google</span>
            </button>

            <button className="w-full flex items-center justify-center border border-gray-300 rounded-lg py-4 hover:bg-gray-50 transition duration-150">
              <FaApple className="w-6 h-6 text-gray-600 mr-4" />
              <span className="text-lg font-medium text-gray-700">Continue with Apple</span>
            </button>

            <button className="w-full flex items-center justify-center rounded-lg py-4 bg-[#2196F3] hover:bg-blue-600 transition duration-150">
              <FaEnvelope className="w-6 h-6 text-white mr-4" />
              <span className="text-lg font-medium text-white">Continue with Email/Phone</span>
            </button>
          </div>
          <div className="text-center mt-10">
            <p className="text-lg text-gray-500">
              Don't have an account?{" "}
              <a href="#" className="font-medium text-purple-600 hover:text-purple-700 transition duration-150">
                Sign Up
              </a>
            </p>
          </div>
        </div>
       <div className="hidden lg:flex w-7/12 relative">
                 <div className="relative w-full h-[700px]">
  <Image
    src="/1.png"
    alt="Background"
    fill
    className="object-cover rounded-r-lg"
  />

  <div
    className="absolute text-white opacity-100 text-right font-normal text-[24px] leading-[120%] top-[32px] left-[285px] pr-20 w-[400px] flex flex-col"
  >
    Browse thousands of properties to buy, sell, or rent
    with trusted agents.
  </div>
</div>

               </div>
       

      </div>
    </div>
  );
};

export default Rigistar;

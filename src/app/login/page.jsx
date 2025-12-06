"use client";

import React from "react";
import Image from "next/image";
import { FaGoogle, FaApple } from "react-icons/fa";
import Link from "next/link";

const Login = () => {
  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-4">
      <div className="flex w-full max-w-6xl shadow-2xl rounded-lg overflow-hidden">
        {/* LEFT SIDE FORM */}
        <div className="w-full lg:w-5/12 p-12 flex flex-col justify-center bg-white border-r border-gray-100">
          {/* Logo & Heading */}
          <div className="mb-8 text-center lg:text-left">
            <div className="flex items-center justify-center lg:justify-start mb-4">
              <div className="relative w-36 h-12">
                <Image
                  src="/logo.png"
                  alt="Logo"
                  fill
                  className="object-contain"
                />
              </div>
            </div>
            <h1 className="text-3xl font-bold text-gray-800">Welcome Back</h1>
            <p className="text-gray-500 mt-1">
              Let's login to grab amazing deals
            </p>
          </div>

          {/* Social Buttons */}
          <div className="space-y-4 mb-6">
            <button className="w-full flex items-center justify-center px-4 py-3 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition">
              <FaGoogle className="w-5 h-5 mr-2" />
              Continue with Google
            </button>

            <button className="w-full flex items-center justify-center px-4 py-3 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition">
              <FaApple className="w-5 h-5 mr-2" />
              Continue with Apple
            </button>
          </div>

          {/* Divider */}
          <div className="flex items-center my-6">
            <div className="flex-grow border-t border-gray-300"></div>
            <span className="mx-4 text-gray-500 text-sm">Or</span>
            <div className="flex-grow border-t border-gray-300"></div>
          </div>

          {/* Login Form */}
          <form className="space-y-4">
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Email
              </label>
              <input
                id="email"
                type="email"
                placeholder="row***k@gmail.com"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
                defaultValue="rownok@gmail.com"
              />
            </div>

            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  type="password"
                  placeholder="**********"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 pr-10"
                />
              </div>
            </div>

            <div className="flex items-center justify-between text-sm pt-2">
              <div className="flex items-center">
                <input
                  id="remember-me"
                  type="checkbox"
                  defaultChecked
                  className="h-4 w-4 text-purple-600 border-gray-300 rounded"
                />
                <label htmlFor="remember-me" className="ml-2 text-gray-700">
                  Remember me
                </label>
              </div>
              <a
                href="#"
                className="font-medium text-purple-600 hover:text-purple-500"
              >
                Forgot Password?
              </a>
            </div>

            <button
              type="submit"
              className="w-full py-3 px-4 rounded-lg shadow-sm text-lg font-medium text-white bg-[#6C0443] focus:ring-2 focus:ring-purple-500 hover:bg-[#7C0650] transition"
            >
              Login
            </button>
          </form>

          {/* Sign Up Link */}
          <div className="text-center mt-6 text-sm">
            <p className="text-gray-600">
              Don't have an account?{" "}
              <Link
                href="/register"
                className="font-medium text-purple-700 hover:text-purple-600"
              >
                Sign Up
              </Link>
            </p>
          </div>
        </div>

        <div className="hidden lg:flex w-7/12 relative">
<div className="relative w-full h-[700px]">
  {/* Background Image */}
  <Image
    src="/1.png"
    alt="Background"
    fill
    className="object-cover rounded-r-lg"
  />

  {/* Overlay Text Box */}
  <div
    className="
      absolute 
      text-white
      opacity-100
      text-right
      font-normal
      text-[24px]
      leading-[120%]
      top-[32px]
      left-[285px]
      pr-20
      flex
      w-[400px]       /* width added so text wraps */
      flex-col
    "
  >
    Browse thousands of properties to buy, sell, or rent with trusted agents.
  </div>
</div>



        </div>
      </div>
    </div>
  );
};

export default Login;

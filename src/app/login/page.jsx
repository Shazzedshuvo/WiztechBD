"use client";

import React from "react";
import Image from "next/image";
import { FaGoogle, FaApple } from "react-icons/fa";
import Link from "next/link";

export const Login = () => {
  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-4">
      <div className="flex w-full max-w-6xl shadow-2xl rounded-lg overflow-hidden">
        {/* LEFT SIDE FORM */}
        <div className="w-full lg:w-5/12 p-12 flex flex-col justify-center bg-white border-r border-gray-100">
          <div className="mb-8">
            <div className="flex items-center space-x-2 mb-2">
             
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zM7 9a1 1 0 000 2h6a1 1 0 100-2H7z"
                ></path>
            
              <div className="w-[176.37px]"><Image
         src="/logo.png"

            alt="Background Image"
            width={800} // <-- WIDTH SET
            height={500} // <-- HEIGHT SET

          /></div>
            </div>
            <h1 className="text-3xl font-bold text-gray-800">Wellcome Back</h1>
            <p className="text-gray-500 mt-1">
              Let&apos;s login to grab amazing deal
            </p>
          </div>

          <div className="space-y-4 mb-6">
            <button className="w-full flex items-center justify-center px-4 py-3 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50">
              <FaGoogle className="w-5 h-5 mr-2" />
              Continue with Google
            </button>

            <button className="w-full flex items-center justify-center px-4 py-3 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50">
              <FaApple className="w-5 h-5 mr-2" />
              Continue with Apple
            </button>
          </div>

          <div className="flex items-center my-6">
            <div className="flex-grow border-t border-gray-300"></div>
            <span className="mx-4 text-gray-500 text-sm">Or</span>
            <div className="flex-grow border-t border-gray-300"></div>
          </div>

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
              className="w-full py-3 px-4 rounded-lg shadow-sm text-lg font-medium text-white bg-[#6C0443] focus:ring-2 focus:ring-purple-500"
            >
              Login
            </button>
          </form>

          <div className="text-center mt-6 text-sm">
            <p className="text-gray-600">
              Don&apos;t have an account?{" "}
              <Link
                href="/register"
                className="font-medium text-purple-700 hover:text-purple-600"
              >
                Sign Up
              </Link>
            </p>
          </div>
        </div>

        {/* RIGHT SIDE — IMAGE + PNG STACKED */}
        {/* RIGHT SIDE — FIXED WIDTH & HEIGHT */}
        <div className="hidden lg:flex w-7/12 relative items-center justify-center">
          {/* Background Image */}
          <Image
         src="/s1.png"

            alt="Background Image"
            width={800} // <-- WIDTH SET
            height={500} // <-- HEIGHT SET
            className="object-cover w-full h-full absolute top-0 left-0"
          />
        </div>
      </div>
    </div>
  );
};

export default Login;

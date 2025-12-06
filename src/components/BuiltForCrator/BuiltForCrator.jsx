"use client";

import React from "react";

export const BuiltForCreator = () => {
  return (
    // Main Container with Background Gradient
    <div className="w-full min-h-screen relative overflow-hidden text-white bg-[#150011] font-sans selection:bg-[#E53E7F] selection:text-white">
      <div className="absolute top-[-10%] left-[-10%] w-[40vw] h-[40vw] bg-[#590038] rounded-full blur-[120px] opacity-40 pointer-events-none"></div>
      <div className="absolute top-[20%] right-[-10%] w-[35vw] h-[35vw] bg-[#4a1038] rounded-full blur-[100px] opacity-30 pointer-events-none"></div>

      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 pointer-events-none"></div>
      <div className="max-w-6xl w-full z-10 mx-auto pt-24 px-4 relative flex flex-col items-center">
        
        {/* Badge */}
        <div className="mb-8">
          <span className="text-[10px] md:text-xs uppercase tracking-[0.2em] font-bold px-4 py-1.5 rounded-full text-gray-200 bg-white/5 backdrop-blur-md border border-white/10 shadow-[0_0_15px_rgba(255,255,255,0.1)]">
            BUILD FOR YOU
          </span>
        </div>
        <h1 className="text-5xl md:text-7xl font-extrabold mb-6 text-center leading-[1.1] tracking-tight">
          <span className="bg-clip-text text-transparent bg-gradient-to-b from-white to-white/70">
            Built for Creators.
          </span>
          <br />
          <span className="bg-clip-text text-transparent bg-gradient-to-b from-white to-white/70">
            Powered for Profit
          </span>
        </h1>
        <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-2xl mx-auto text-center leading-relaxed font-light">
          Create and sell courses, consulting services, and communities - with Zero marketing cost and a built-in sales network.
        </p>
        <div className="relative z-20 w-full max-w-[520px] h-[64px] rounded-full bg-[#363645] p-1.5 flex items-center shadow-2xl ring-1 ring-white/10 mb-2">
          <input
            type="email"
            placeholder="Enter Your Email Here"
            className="flex-1 bg-transparent border-none outline-none text-white px-6 text-sm placeholder:text-gray-400 h-full"
          />
          <button className="h-full px-8 rounded-full bg-gradient-to-r from-[#693FFF] via-[#C02EE5] to-[#E53E7F] text-white shadow-lg transition-transform duration-200 hover:scale-[1.02] flex flex-col justify-center items-center leading-none min-w-[160px]">
            <span className="text-sm font-semibold mb-0.5">Start for Free</span>
            <span className="text-[9px] font-normal opacity-90">No credit card Required</span>
          </button>
        </div>
        <p className="text-[10px] text-gray-400 mt-3 text-center">
          By proceeding you agree to our Platform Terms & Privacy Notice
        </p>
        <div className="w-full mt-20 relative">
          <div className="w-full rounded-[30px] border border-white/10 bg-[#1E0B1A]/60 backdrop-blur-xl p-8 md:p-10 shadow-2xl relative overflow-visible">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
              <h2 className="text-2xl md:text-3xl font-bold text-white">
                Sell from day one - even with zero audience
              </h2>
              <button className="text-xs font-medium py-2 px-5 rounded-full border border-gray-500 text-white hover:bg-white hover:text-black transition-colors">
                Open calculator
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
              <div className="bg-[#12020E]/40 border border-white/10 rounded-[24px] p-6 flex flex-col justify-between h-[160px]">
                <p className="text-[10px] uppercase tracking-wider text-gray-400 font-semibold">CO-SELLERS IN NETWORK</p>
                <div>
                    <p className="text-4xl font-bold text-white ">21,500+</p>
                    <p className="text-xs text-gray-400 mt-1">People who can co-promote</p>
                </div>
              </div>
              <div className="bg-[#12020E]/40 border border-white/10 rounded-[24px] p-6 flex flex-col justify-between h-[160px]">
                <p className="text-[10px] uppercase tracking-wider text-gray-400 font-semibold">EXPECTED BUYERS / MONTH</p>
                <div>
                    <p className="text-4xl font-bold text-white">86</p>
                    <p className="text-xs text-gray-400 mt-1">With zero personal audience</p>
                </div>
              </div>
              <div className="bg-[#12020E]/40 border border-white/10 rounded-[24px] p-6 flex flex-col justify-between h-[160px]">
                <p className="text-[10px] uppercase tracking-wider text-gray-400 font-semibold">EST. MRR AT US$9/MO</p>
                <div>
                    <p className="text-4xl font-bold text-white">US$774</p>
                    <p className="text-xs text-gray-400 mt-1">From membership sales</p>
                </div>
              </div>
              <div className="bg-[#12020E]/40 border border-white/10 rounded-[24px] p-6 flex flex-col justify-between h-[160px]">
                <p className="text-[10px] uppercase tracking-wider text-gray-400 font-semibold">EARN W/O A PRODUCT</p>
                <div>
                    <p className="text-4xl font-bold text-white">US$300</p>
                    <p className="text-xs text-gray-400 mt-1">Just by co-selling</p>
                </div>
              </div>
            </div>
            <div className="relative bg-[#FFF4D6] rounded-xl p-5 mt-4">
              

              <p className="text-sm text-[#5A4F3D] text-center md:text-left leading-snug pt-2 md:pt-0">
                Unlike Kajabi, Teachable, or Skool, Growhubs helps you find and convert clients inside the platform so you can sell from day one without paying for ads.
              </p>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};
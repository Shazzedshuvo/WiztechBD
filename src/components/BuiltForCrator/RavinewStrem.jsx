"use client";

import Image from "next/image";
import React from "react";
import { MdOutlineOndemandVideo, MdPlayArrow } from "react-icons/md";
import { FiUsers, FiMic, FiCalendar, FiBriefcase } from "react-icons/fi";
import { BsChatDots } from "react-icons/bs";
import { IoShirtOutline } from "react-icons/io5";

export const RavinewStrem = () => {
  const navItems = [
    { name: "Courses", icon: <MdOutlineOndemandVideo size={20} />, active: true },
    { name: "Communities", icon: <FiUsers size={18} />, active: false },
    { name: "Coaching & Consulting", icon: <BsChatDots size={18} />, active: false },
    { name: "Merchandise", icon: <IoShirtOutline size={18} />, active: false },
    { name: "Podcasts", icon: <FiMic size={18} />, active: false },
    { name: "Events", icon: <FiCalendar size={18} />, active: false },
    { name: "Brokerage", icon: <FiBriefcase size={18} />, active: false },
  ];

  return (
    <div className="min-h-screen w-full bg-white flex flex-col items-center overflow-x-hidden font-sans pb-20">
      
      <div className="w-full max-w-6xl mx-auto pt-10 pb-8 text-center border-b border-dashed border-blue-300/30 mb-8 relative">
        <p className="text-gray-500 uppercase tracking-widest text-sm mb-6 font-medium">
          Trusted by +10,000 Consultants & Organisations
        </p>
        <div className="flex justify-center items-center gap-10 md:gap-16 opacity-50 grayscale flex-wrap px-4">
           <span className="text-2xl font-bold font-serif">ATHLEVELS</span>
           <span className="text-2xl font-bold">KODNET</span>
           <span className="text-2xl font-bold">UiA</span>
           <span className="text-2xl font-bold">PlannIT</span>
           <span className="text-2xl font-bold">TERMO</span>
        </div>
      </div>

      <div className="flex flex-col items-center justify-center gap-6 px-4">
        <div className="rounded-full px-6 py-2 bg-gradient-to-r from-[#FCC3FF] to-[#F75EFF] shadow-sm">
          <p className="text-xs md:text-sm font-bold uppercase tracking-wide text-black/80">
            Diversify revenue stream
          </p>
        </div>

        <div className="max-w-3xl text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold text-[#1a1a1a] leading-tight">
            Maximise earnings with limitless revenue streams.
          </h1>
        </div>
        <p className="max-w-2xl text-center text-gray-500 text-lg md:text-xl font-medium leading-relaxed">
          Create and sell courses, consulting services, and communities - with Zero marketing cost and a built-in sales network.
        </p>
      </div>

      {/* Navigation  */}
      <div className="mt-12 w-full max-w-[1000px] overflow-x-auto no-scrollbar px-4">
        <div className="bg-white border border-gray-200 rounded-full p-2 flex items-center justify-between min-w-max shadow-sm mx-auto">
          {navItems.map((item, idx) => (
            <button
              key={idx}
              className={`flex items-center gap-2 px-5 py-3 rounded-full text-sm font-semibold transition-all duration-200 ${
                item.active
                  ? "bg-[#3D0C26] text-white shadow-md"
                  : "bg-transparent text-gray-500 hover:bg-gray-50"
              }`}
            >
              {item.icon}
              {item.name}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-12 w-full max-w-[1240px] px-4">
        <div className="relative w-full min-h-[550px] bg-[#5D2E46] rounded-[40px] md:rounded-tl-[200px] md:rounded-bl-[200px] md:rounded-tr-[50px] md:rounded-br-[50px] overflow-hidden flex flex-col md:flex-row shadow-2xl">
          
          {/* Left Content */}
          <div className="flex-1 p-10 md:pl-32 md:pr-10 flex flex-col justify-center gap-6 text-white z-10">
            <h2 className="text-3xl md:text-4xl font-bold">Courses</h2>
            <p className="text-base md:text-lg text-gray-200 leading-relaxed max-w-md">
              Turn your knowledge into structured, sellable products. <br/><br/>
              Build online, drip, academic, or challenge-based courses with built-in tools for gamification, accountability, and engagement. <br/><br/>
              Every course is optimized to deliver value and generate recurring income.
            </p>
            <button className="bg-[#2A0019] hover:bg-[#3d0024] transition text-white px-8 py-3 rounded-full font-medium w-fit mt-2 border border-white/10">
              Learn More
            </button>
          </div>

          {/* Right Image Section */}
          <div className="relative flex-1 h-[400px] md:h-auto overflow-hidden">
            <div className="absolute inset-0 md:left-[-50px] bg-[#5D2E46] z-0"></div>
            <div className="relative h-full w-full md:rounded-tl-[200px] md:rounded-bl-[200px] overflow-hidden border-l-8 border-[#724059]">
              <Image
                src="/image2.png"
                alt="Course Instructor"
                fill
                className="object-cover"
              />
              <div className="absolute top-1/2 left-10 md:left-20 transform -translate-y-1/2 bg-[#1E88F9] text-white px-6 py-3 rounded-xl shadow-lg font-semibold text-sm z-20 hover:scale-105 transition">
                Subscribe for $5.00/mo
              </div>
              <div className="absolute bottom-10 right-10 bg-white/90 backdrop-blur-md p-4 rounded-2xl shadow-xl w-[280px] z-20 border border-white">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600 font-bold text-xs">
                    PT 01
                  </div>
                  <div className="flex-1">
                    <p className="text-xs font-bold text-gray-900">Lady Dentaa Amoateng MBE</p>
                    <div className="flex text-[10px] text-gray-500 gap-2 mt-0.5">
                      <span>54 min</span>
                      <span className="text-gray-300">|</span>
                      <span>Oct 17, 2026</span>
                    </div>
                  </div>
                  <div className="w-8 h-8 bg-blue-50 rounded-full flex items-center justify-center text-blue-500">
                    <MdPlayArrow size={20} />
                  </div>
                </div>
                <div className="mt-3 w-full h-1 bg-gray-200 rounded-full overflow-hidden">
                  <div className="h-full w-1/3 bg-blue-500 rounded-full"></div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>

    </div>
  );
};
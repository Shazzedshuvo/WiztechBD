import React from "react";
import { FaPlay } from "react-icons/fa";

const Play = (props) => <FaPlay {...props} />;

const MOCK_TESTIMONIALS = [
  {
    id: 1,
    name: "Iva Ryan",
    title: "Marketing manager at Adobe",
    quote:
      "I recently had the opportunity to use the platform, and I must say, the feature that allows you to set your own commission is a game changer!",
    earnings: "$2M",
    tags: ["Content Creator", "Youtuber", "Group Expert"],
    image: "/imagelogo.png",
  },
];

const TestimonialCard = ({ testimonial }) => {
  return (
    <div className="
      bg-white rounded-[32px] shadow-[0px_8px_28px_0px_#14142B1A]
      flex flex-col lg:flex-row p-6 
      w-full max-w-[1225px] 
      h-auto lg:h-[530px] 
      mx-auto relative gap-10
    ">
      
      {/* Left Section */}
      <div className="
        w-full lg:w-[454px] 
        h-[300px] lg:h-[487px] 
        rounded-[32px] bg-gray-100 
        flex items-center justify-center mx-auto
      ">
        <div className="relative w-20 h-20 flex items-center justify-center rounded-full bg-gradient-to-r from-[#FAC1FD] to-[#F75EFF] opacity-80">
          <Play className="w-8 h-8 text-white ml-0.5" />
        </div>
      </div>

      {/* Right Section */}
      <div className="w-full lg:w-[457px] flex flex-col gap-4 relative lg:ml-16">
        <div className="flex flex-col gap-4">

          {/* Profile */}
          <div className="flex items-center gap-4 mt-2">
            <img
              src={testimonial.image}
              alt={testimonial.name}
              className="w-[64px] h-[64px] object-cover rounded-full"
            />
            <div className="flex flex-col gap-1">
              <span
                className="text-[22px] md:text-[24px] font-semibold text-gray-900"
                style={{ fontFamily: "Clash Display Variable" }}
              >
                {testimonial.name}
              </span>
              <span
                className="text-[14px] md:text-[16px] font-normal leading-[28px] text-gray-600"
                style={{ fontFamily: "Montserrat" }}
              >
                {testimonial.title}
              </span>
            </div>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-3 mt-4">
            {testimonial.tags.map((tag, index) => (
              <span
                key={index}
                className="px-4 py-2 text-[14px] md:text-[16px] font-medium border border-[#695F4C] rounded-full text-gray-700"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Quote */}
          <p className="text-[18px] md:text-[20px] font-semibold text-gray-800 leading-normal mt-6">
            {testimonial.quote}
          </p>
        </div>

        {/* Earnings */}
        <div className="
          mt-6 lg:mt-0
          lg:absolute lg:top-[418.5px] lg:left-[520.5px] 
          flex flex-col items-center justify-center text-center
        ">
          <span
            className="text-[42px] md:text-[52px] font-bold"
            style={{ fontFamily: "Clash Display Variable", lineHeight: "110%" }}
          >
            {testimonial.earnings}
          </span>
          <span
            className="text-[16px] md:text-[20px] font-medium text-gray-600 uppercase tracking-wide"
            style={{ fontFamily: "Silka", lineHeight: "150%" }}
          >
            EARNED IN HELENUIL
          </span>
        </div>
      </div>
    </div>
  );
};

export const Testimonials = () => {
  return (
    <div className="
      w-full py-20 md:py-32 flex flex-col items-center gap-10 lg:gap-16 
      bg-[linear-gradient(180deg,#2A0019_0%,rgba(60,76,90,0.83)_100%)] 
      min-h-[90vh] overflow-hidden mt-6 px-4
    ">
      
      {/* Heading badge */}
      <div className="
        w-[144px] h-[43px] flex items-center justify-center 
        rounded-full text-white font-medium text-center 
        bg-gradient-to-r from-[#FAC1FD] to-[#F75EFF]
      ">
        Testimonials
      </div>

      {/* Title Section */}
      <div className="w-full max-w-[750px] flex flex-col items-center justify-center gap-[16px] text-center px-2">
        <h2
          className="text-[36px] md:text-[52px] font-bold text-white leading-[110%]"
          style={{ fontFamily: "Clash Display Variable" }}
        >
          Trusted by Creators & Proven by Results
        </h2>
        <p className="text-white text-[18px] md:text-[20px]">
          See how others grow with Growhubs — real stories, real success.
        </p>
      </div>

      <TestimonialCard testimonial={MOCK_TESTIMONIALS[0]} />
    </div>
  );
};

export default Testimonials;

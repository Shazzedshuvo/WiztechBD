"use client";

import { PiBedDuotone, PiBathtubDuotone } from "react-icons/pi";
import { LuSquareDashedBottom } from "react-icons/lu";

const PropertyCard = ({ data, onClick }) => {
  return (
    <div
      onClick={onClick}
      className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-gray-100 flex flex-col h-full group cursor-pointer"
    >

      <div className="relative h-64 overflow-hidden">
        <img
          src={data.image}
          alt={data.title}
          className="w-full h-full object-cover transition duration-700 group-hover:scale-110"
        />
      </div>


      <div className="p-5 flex flex-col flex-grow">
        <div className="flex items-center gap-4 text-gray-500 text-sm mb-4">
          <div className="flex items-center gap-1.5">
            <PiBedDuotone className="w-5 h-5 text-[#8E79A5]" />
            <span>Bed- {String(data.beds).padStart(2, "0")}</span>
          </div>

          <div className="flex items-center gap-1.5">
            <PiBathtubDuotone className="w-5 h-5 text-[#8E79A5]" />
            <span>Bathroom- {String(data.baths).padStart(2, "0")}</span>
          </div>

          <div className="flex items-center gap-1.5">
            <LuSquareDashedBottom className="w-5 h-5 text-[#8E79A5]" />
            <span>{data.area}</span>
          </div>
        </div>

        <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-1">
          {data.title}
        </h3>

        <div className="mt-auto">
          <p className="text-xl font-bold text-gray-900">${data.price}</p>
          <span className="text-sm text-gray-500">{data.address}</span>
        </div>
      </div>
    </div>
  );
};

export default PropertyCard;
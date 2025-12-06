"use client";

import { useState, useEffect } from "react";
import { FiX, FiMapPin } from "react-icons/fi";
import { PiBedDuotone, PiBathtubDuotone } from "react-icons/pi";
import { LuSquareDashedBottom } from "react-icons/lu";

const PropertyModal = ({ property, onClose }) => {
  const [activeImage, setActiveImage] = useState(property.image);


  const galleryImages = [
    property.image,
    "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2053",
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070",
    "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2070",
  ];


  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => (document.body.style.overflow = "auto");
  }, []);

  return (
    <div className="fixed inset-0 z-[100] p-4 flex items-center justify-center bg-black/60 backdrop-blur-sm transition-opacity animate-in fade-in">
      <div className="bg-white rounded-2xl w-full max-w-5xl max-h-[90vh] overflow-y-auto relative flex flex-col shadow-2xl">
        

        <button
          onClick={onClose}
          className="absolute top-4 right-4 bg-white p-2 rounded-full shadow-md z-10 hover:bg-gray-100 transition"
        >
          <FiX className="w-5 h-5" />
        </button>

        <div className="p-6">

          <div className="w-full h-[300px] md:h-[450px] rounded-xl overflow-hidden mb-4 bg-gray-100">
            <img src={activeImage} alt="Main" className="w-full h-full object-cover" />
          </div>


          <div className="flex gap-2 overflow-x-auto pb-4 scrollbar-hide">
            {galleryImages.map((img, i) => (
              <button
                key={i}
                onClick={() => setActiveImage(img)}
                className={`w-24 h-16 flex-shrink-0 rounded-lg overflow-hidden border-2 transition ${
                  activeImage === img ? "border-[#58264A]" : "border-transparent opacity-70"
                }`}
              >
                <img src={img} alt="Thumb" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>


          <div className="border-t pt-6 mt-2">
            <div className="flex flex-col md:flex-row justify-between items-start">
                <div>
                    <h2 className="text-2xl md:text-3xl font-bold text-gray-900">{property.title}</h2>
                    <div className="flex items-center text-gray-600 mt-2 gap-1">
                        <FiMapPin className="w-4 h-4" />
                        <span>{property.address}</span>
                    </div>
                </div>
                <div className="mt-4 md:mt-0">
                    <p className="text-3xl text-[#58264A] font-bold">
                        ${property.price} <span className="text-sm text-gray-500 font-normal">/week</span>
                    </p>
                </div>
            </div>


            <div className="flex gap-6 mt-8 p-5 bg-gray-50 rounded-xl border border-gray-100">
              <div className="flex items-center gap-2 font-medium">
                <PiBedDuotone className="w-6 h-6 text-[#58264A]" /> {property.beds} Beds
              </div>
              <div className="flex items-center gap-2 font-medium">
                <PiBathtubDuotone className="w-6 h-6 text-[#58264A]" /> {property.baths} Baths
              </div>
              <div className="flex items-center gap-2 font-medium">
                <LuSquareDashedBottom className="w-6 h-6 text-[#58264A]" /> {property.area}
              </div>
            </div>
            
            <div className="mt-6">
                <h3 className="font-bold text-lg mb-2">Amenities</h3>
                <div className="flex flex-wrap gap-2">
                    {property.amenities.map((item, idx) => (
                        <span key={idx} className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">
                            {item}
                        </span>
                    ))}
                </div>
            </div>
          </div>
        </div>
      </div>
      

      <div className="absolute inset-0 -z-10" onClick={onClose}></div>
    </div>
  );
};

export default PropertyModal;
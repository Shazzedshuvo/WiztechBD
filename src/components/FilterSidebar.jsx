"use client";

import { FiRefreshCcw, FiMinus } from "react-icons/fi";
import FilterGroup from "./FilterGroup";

const MAX_PRICE = 10000;

const FilterSidebar = ({ filters, setFilters, onReset }) => {
  const updateFilter = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const handleInputChange = (e, key) => {
    const val = e.target.value;
    if (val === "") {
      updateFilter(key, "");
    } else {
      const numVal = parseInt(val, 10);
      updateFilter(key, isNaN(numVal) ? 0 : numVal);
    }
  };

  const safeMin = Number(filters.minPrice) || 0;
  const safeMax = Number(filters.maxPrice) || MAX_PRICE;

  const minPercent = Math.min((safeMin / MAX_PRICE) * 100, 100);
  const maxPercent = Math.min((safeMax / MAX_PRICE) * 100, 100);

  const activeLeft = Math.min(minPercent, maxPercent);
  const activeRight = 100 - Math.max(minPercent, maxPercent);

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="bg-white p-5 rounded-xl shadow-md border border-gray-100 flex justify-between items-center sticky top-0 z-20 backdrop-blur-md bg-opacity-90">
        <h3 className="font-bold text-gray-800 text-lg tracking-tight">
          Property Preference
        </h3>

        <button
          onClick={onReset}
          className="bg-gray-100 p-2 rounded-full hover:bg-gray-200 transition-all shadow-sm hover:shadow group"
        >
          <FiRefreshCcw className="w-4 h-4 text-gray-600 group-hover:rotate-180 transition-transform duration-500" />
        </button>
      </div>

      {/* Rent Budget Box */}
      <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100 transition hover:shadow-lg">
        <div className="flex justify-between items-center mb-6">
          <h3 className="font-bold text-lg text-gray-900">Rent Budget</h3>
          <FiMinus className="w-5 h-5 text-gray-400" />
        </div>

        {/* Range Slider */}
        <div className="relative w-full h-6 mb-6 flex items-center">
          <div className="absolute w-full h-2 bg-gray-200 rounded-full"></div>

          <div
            className="absolute h-2 bg-[#58264A] rounded-full transition-all duration-150"
            style={{ left: `${activeLeft}%`, right: `${activeRight}%` }}
          ></div>

          <input
            type="range"
            min="0"
            max={MAX_PRICE}
            value={safeMin}
            onChange={(e) => {
              const val = Math.min(Number(e.target.value), safeMax - 100);
              updateFilter("minPrice", val);
            }}
            className="absolute w-full h-full opacity-0 z-20 cursor-pointer pointer-events-none [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:w-6 [&::-webkit-slider-thumb]:h-6"
            style={{ pointerEvents: "none" }}
          />

          <input
            type="range"
            min="0"
            max={MAX_PRICE}
            value={safeMax}
            onChange={(e) => {
              const val = Math.max(Number(e.target.value), safeMin + 100);
              updateFilter("maxPrice", val);
            }}
            className="absolute w-full h-full opacity-0 z-20 cursor-pointer pointer-events-none [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:w-6 [&::-webkit-slider-thumb]:h-6"
            style={{ pointerEvents: "none" }}
          />
        </div>

        {/* Price Inputs */}
        <div className="flex gap-4">
          <div className="bg-gray-50 p-3 rounded-lg w-1/2 border border-transparent focus-within:border-[#58264A] transition shadow-sm">
            <p className="text-xs text-gray-400 mb-1">Min Price</p>
            <div className="flex items-center">
              <span className="text-gray-500 font-bold mr-1">$</span>
              <input
                type="number"
                min="0"
                value={filters.minPrice}
                onChange={(e) => handleInputChange(e, "minPrice")}
                className="font-bold text-gray-700 bg-transparent w-full focus:outline-none"
                placeholder="0"
              />
            </div>
          </div>

          <div className="bg-gray-50 p-3 rounded-lg w-1/2 border border-transparent focus-within:border-[#58264A] transition shadow-sm">
            <p className="text-xs text-gray-400 mb-1">Max Price</p>
            <div className="flex items-center">
              <span className="text-gray-500 font-bold mr-1">$</span>
              <input
                type="number"
                min="0"
                value={filters.maxPrice}
                onChange={(e) => handleInputChange(e, "maxPrice")}
                className="font-bold text-gray-700 bg-transparent w-full focus:outline-none"
                placeholder={MAX_PRICE.toString()}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Other Groups */}
      <FilterGroup
        title="Suburb"
        items={[
          "Eshelby Drive, Cranbrook",
          "2-6 Eshelby Dr, Cannonvale",
          "59/3 Eshelby Drive Cannonvale",
          "Downtown New York",
        ]}
        selectedItems={filters.suburbs}
        onChange={(val) => updateFilter("suburbs", val)}
      />

      <FilterGroup
        title="Property Type"
        items={["House", "Land", "Apartment", "Town House", "Villa", "Acreage"]}
        selectedItems={filters.types}
        onChange={(val) => updateFilter("types", val)}
      />

      <FilterGroup
        title="Amenities"
        items={["Pet-friendly", "Parking", "Private Pool", "Gym", "Garden"]}
        selectedItems={filters.amenities}
        onChange={(val) => updateFilter("amenities", val)}
        seeMore
      />
    </div>
  );
};

export default FilterSidebar;

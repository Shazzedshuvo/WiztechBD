"use client";

import { useState, useMemo, useEffect } from "react";
import FilterSidebar from "@/components/FilterSidebar";
import PropertyCard from "@/components/PropertyCard";
import PropertyModal from "@/components/PropertyModal";
import propertiesData from "@/data/properties.json";

import {
  FiSliders,
  FiChevronDown,
  FiChevronLeft,
  FiChevronRight,
} from "react-icons/fi";


const ITEMS_PER_PAGE = 4;

export default function PropertyPage() {
  const [showFilters, setShowFilters] = useState(false);
  const [selectedProperty, setSelectedProperty] = useState(null);


  const [currentPage, setCurrentPage] = useState(1);
  const [sortOrder, setSortOrder] = useState("default");

  const [filters, setFilters] = useState({
    minPrice: 0,
    maxPrice: 5000,
    suburbs: [],
    types: [],
    amenities: [],
  });


  const resetFilters = () => {
    setFilters({
      minPrice: 0,
      maxPrice: 5000,
      suburbs: [],
      types: [],
      amenities: [],
    });
    setSortOrder("default");
    setCurrentPage(1);
  };


  useEffect(() => {
    setCurrentPage(1);
  }, [filters, sortOrder]);


  const processedData = useMemo(() => {
    let result = [...propertiesData];


    result = result.filter((property) => {
      const matchPrice =
        property.price >= filters.minPrice && property.price <= filters.maxPrice;

      const matchSuburb =
        filters.suburbs.length === 0 || filters.suburbs.includes(property.suburb);

      const matchType =
        filters.types.length === 0 || filters.types.includes(property.type);

      const matchAmenities =
        filters.amenities.length === 0 ||
        filters.amenities.every((amenity) =>
          property.amenities.includes(amenity)
        );

      return matchPrice && matchSuburb && matchType && matchAmenities;
    });


    if (sortOrder === "asc") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortOrder === "desc") {
      result.sort((a, b) => b.price - a.price);
    } else if (sortOrder === "newest") {
      result.sort((a, b) => new Date(b.date) - new Date(a.date));
    }

    return result;
  }, [filters, sortOrder]);


  const totalPages = Math.ceil(processedData.length / ITEMS_PER_PAGE);
  const paginatedData = processedData.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );


  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen font-sans text-gray-800">
      

      {selectedProperty && (
        <PropertyModal
          property={selectedProperty}
          onClose={() => setSelectedProperty(null)}
        />
      )}

      <div className="max-w-[1400px] mx-auto px-4 py-8">
        

        <div className="lg:hidden mb-4">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="w-full bg-white border p-3 rounded-lg flex justify-between items-center shadow text-gray-700 font-medium"
          >
            <span className="flex items-center gap-2">
              <FiSliders /> Filters
            </span>
            <FiChevronDown
              className={`${showFilters ? "rotate-180" : ""} transition`}
            />
          </button>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          

          <div
            className={`lg:w-1/4 flex-shrink-0 ${
              showFilters ? "block" : "hidden lg:block"
            }`}
          >
            <FilterSidebar 
                filters={filters} 
                setFilters={setFilters} 
                onReset={resetFilters}
            />
          </div>


          <div className="lg:w-3/4 w-full">
            

            <div className="bg-white p-4 rounded-xl border border-gray-100 flex flex-col sm:flex-row justify-between items-center mb-6 shadow-sm">
              <h2 className="text-lg font-bold text-gray-900">
                Property{" "}
                <span className="text-sm font-normal text-gray-500">
                  --- Showing {processedData.length} result(s)
                </span>
              </h2>

              <div className="flex items-center gap-3 mt-2 sm:mt-0">
                <span className="text-sm text-gray-500">Sort By:</span>
                <div className="relative">
                  <select 
                    value={sortOrder}
                    onChange={(e) => setSortOrder(e.target.value)}
                    className="appearance-none bg-gray-50 border border-gray-200 rounded-lg pl-4 pr-8 py-2 text-sm focus:outline-none cursor-pointer hover:border-gray-400 transition"
                  >
                    <option value="default">Default</option>
                    <option value="asc">Low to High</option>
                    <option value="desc">High to Low</option>
                    <option value="newest">Newest</option>
                  </select>
                  <FiChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
                </div>
              </div>
            </div>


            {processedData.length === 0 ? (
                <div className="text-center py-20 bg-white rounded-xl border border-dashed">
                    <p className="text-gray-500 text-lg">No properties match your filters.</p>
                    <button onClick={resetFilters} className="mt-2 text-[#58264A] font-bold underline">Reset Filters</button>
                </div>
            ) : (

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {paginatedData.map((p) => (
                    <PropertyCard
                    key={p.id}
                    data={p}
                    onClick={() => setSelectedProperty(p)}
                    />
                ))}
                </div>
            )}


            {processedData.length > 0 && (
                <div className="mt-10 flex justify-between items-center select-none">

                <button 
                    onClick={() => handlePageChange(currentPage - 1)}
                    disabled={currentPage === 1}
                    className={`flex items-center gap-1 px-4 py-2 border rounded-lg text-sm font-medium transition ${
                        currentPage === 1 
                        ? "bg-gray-100 text-gray-400 cursor-not-allowed" 
                        : "bg-white hover:bg-gray-50 text-gray-700"
                    }`}
                >
                    <FiChevronLeft /> Previous
                </button>


                <div className="flex gap-2">
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                        <button
                            key={page}
                            onClick={() => handlePageChange(page)}
                            className={`w-9 h-9 rounded-lg font-medium transition ${
                                currentPage === page
                                ? "bg-[#58264A] text-white shadow-md"
                                : "bg-white border hover:bg-gray-50 text-gray-600"
                            }`}
                        >
                            {page}
                        </button>
                    ))}
                </div>


                <button 
                     onClick={() => handlePageChange(currentPage + 1)}
                     disabled={currentPage === totalPages}
                     className={`flex items-center gap-1 px-4 py-2 border rounded-lg text-sm font-medium transition ${
                        currentPage === totalPages 
                        ? "bg-gray-100 text-gray-400 cursor-not-allowed" 
                        : "bg-white hover:bg-gray-50 text-gray-700"
                    }`}
                >
                    Next <FiChevronRight />
                </button>
                </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
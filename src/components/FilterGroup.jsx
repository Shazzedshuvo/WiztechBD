"use client";
import { FiMinus, FiCheck } from "react-icons/fi";

const FilterGroup = ({ title, items, selectedItems, onChange, seeMore }) => {
  
  const handleToggle = (item) => {
    if (selectedItems.includes(item)) {
      onChange(selectedItems.filter((i) => i !== item));
    } else {
      onChange([...selectedItems, item]);
    }
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
      <div className="flex justify-between items-center mb-4">
        <h3 className="font-bold text-lg text-gray-900">{title}</h3>
        <FiMinus className="w-5 h-5 text-gray-400" />
      </div>

      <div className="space-y-3">
        {items.map((item, idx) => {
          const isActive = selectedItems.includes(item);

          return (
            <label
              key={idx}
              className="flex items-center gap-3 cursor-pointer group select-none"
              onClick={(e) => {
                e.preventDefault();
                handleToggle(item);
              }}
            >
              
              <div
                className={`w-5 h-5 border-2 rounded flex items-center justify-center transition ${
                  isActive
                    ? "bg-[#58264A] border-[#58264A]"
                    : "border-gray-300"
                }`}
              >
                {isActive && <FiCheck className="w-3 h-3 text-white" />}
              </div>

              <span className="text-sm font-medium text-gray-700 group-hover:text-[#58264A]">
                {item}
              </span>
            </label>
          );
        })}

        {seeMore && (
          <button className="text-[#58264A] text-sm font-bold underline mt-2 block">
            See More
          </button>
        )}
      </div>
    </div>
  );
};

export default FilterGroup;
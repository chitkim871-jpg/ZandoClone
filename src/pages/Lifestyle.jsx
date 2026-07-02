import { useState } from "react";
import CategoryCard from "../components/CategoryCard";

export default function Lifestyle() {
  const [activeCategory, setActiveCategory] = useState("Toys");
  // Filter button
  const categories = [
    { name: "Toys", count: 103 },
    { name: "Blind Boxes", count: 38 },
    { name: "Board Games", count: 11 },
  ];

  // Sortby
  const sortOptions = [
    "Recommend",
    "New Items",
    "Price: Low to High",
    "Price: High to Low",
    "Best Selling",
    "Customer Rating",
  ];

  return (
    <div className="min-h-screen bg-[#f5f5f5] flex justify-center pt-6 ">
      <div className="w-[1322px] bg-white">
        <div className="flex items-center justify-between h-[60px]">
          {/* Left */}
          <div className="flex items-center gap-3">
            <h1 className="text-[16px] font-normal">
              Toys & Collectibles
              <span className="ml-1">(148 Items)</span>
            </h1>

            <button className="h-9 px-5 border border-gray-300 rounded text-[16px]">
              ☰ Filter
            </button>

            {categories.map((category) => (
              <button
                key={category.name}
                onClick={() => setActiveCategory(category.name)}
                className={`h-9 px-5 rounded border transition-colors ${
                  activeCategory === category.name
                    ? "bg-black text-white border-black"
                    : "bg-white text-black border-gray-300 hover:bg-gray-100"
                }`}
              >
                {category.name} ({category.count})
              </button>
            ))}
          </div>

          {/* Sortby */}
          <div className="relative group w-56">
            <button className="h-9 px-5 border border-gray-300 rounded text-[16px] bg-white hover:bg-gray-50 transition-all duration-2000">
              ⇅ Sort by: Recommend
            </button>

            <div className="absolute right-0 top-full mt-1 hidden group-hover:block w-56 bg-white border border-gray-300 rounded-md shadow-lg z-50">
              {sortOptions.map((option) => (
                <button
                  key={option}
                  className="block w-full px-4 py-2 text-left text-[15px] hover:bg-gray-100 "
                >
                  {option}
                </button>
              ))}
            </div>
          </div>
        </div>

        <CategoryCard />
      </div>

      
    </div>
  );
}

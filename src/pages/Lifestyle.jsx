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

  const categoryItems = [
    {
      id: 1,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/75126041368/JOTOYS%20(8)-cr-450x672.jpg",
      name: "Regular Sweatshirt",
      price: 5.99,
      originalPrice: 19.95,
      discount: 70,
      brand: "JOTOYS",
      colors: ["#000000", "#8BC34A"],
    },
    {
      id: 2,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/75126041369/JOTOYS%20(7)-cr-450x672.jpg",
      name: "Mini Karo Skirt",
      price: 3.32,
      originalPrice: 16.59,
      discount: 60,
      brand: "TEN11",
      colors: ["#ffffff", "#000000"],
    },
    {
      id: 3,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/75126041369/JOTOYS%20(7)-cr-450x672.jpg",
      name: "Denim Cargo Jeans",
      price: 7.98,
      originalPrice: 26.59,
      discount: 60,
      brand: "ZANDO",
      colors: ["#2F4F4F", "#A9A9A9"],
    },
    {
      id: 4,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/75126041370/JOTOYS%20(8)-cr-450x672.jpg",
      name: "Regular T-Shirts With Print",
      price: 4.38,
      originalPrice: 14.59,
      discount: 60,
      brand: "TEN11",
      colors: ["pink", "black"],
    },
  ];

  
  return (
    <div className="min-h-screen bg-[#f5f5f5] flex justify-center">
      <div className="w-[1322px]">
        <div className="flex items-center justify-between h-[60px] pl-10 pr-10">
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
        <div className="flex flex-wrap gap-2 p-4">
          {categoryItems.map((item) => (
            <CategoryCard key={item.id} product={item} />
          ))}
        </div>
        
      </div>

      
    </div>
  );
}
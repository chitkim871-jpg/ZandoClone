"use client";

import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Footer from "../components/Footer";

export default function FilterBar() {
  const scrollRef = useRef(null);

  const categories = [
    "TEN11 (128)",
    "ZANDO (94)",
    "GATONI (90)",
    "361° Sport (28)",
    "ROUTINE (28)",
    "SLY (25)",
    "LIDER (16)",
    "RVB (10)",
    "FNOS (11)",
  ];

  const scroll = (direction) => {
    if (!scrollRef.current) return;

    scrollRef.current.scrollBy({
      left: direction === "left" ? -200 : 200,
      behavior: "smooth",
    });
  };

  return (
    <>
      <div className="w-full  bg-white">
        <div className="max-w-7xl mx-auto flex items-center gap-4 py-3 px-6">
          {/* Result Count */}
          <span className="hidden md:block text-sm font-regular whitespace-nowrap">
            New In (449 Items)
          </span>

          {/* Filter Button */}
          <button className="border border-black px-4 py-2 text-sm flex items-center gap-2 hover:bg-gray-100 transition">
            <span>≡</span>
            <span>Filter</span>
          </button>

          {/* Category Slider */}
          <div className="flex items-center flex-1 overflow-hidden">
            <button
              onClick={() => scroll("left")}
              className="p-2 rounded-full hover:bg-gray-100 transition"
            >
              <ChevronLeft size={18} />
            </button>
                  {/* filter scollbar */}    
            <div
              ref={scrollRef}
              className="flex gap-2 flex-1 overflow-hidden px-2 rounded-xl corner-scrollbar-1"
            >
              {categories.map((cat, index) => (
                <button
                  key={index}
                  className="border border-gray-300 px-4 py-2 text-sm whitespace-nowrap hover:border-black transition flex-shrink-0"
                >
                  {cat}
                </button>
              ))}
            </div>

            <button
              onClick={() => scroll("right")}
              className="p-2 rounded-full hover:bg-gray-100 transition"
            >
              <ChevronRight size={18} />
            </button>
          </div>

          {/* Sort */}
          <button className="border border-gray-300 px-4 py-2 text-sm whitespace-nowrap hover:border-black transition">
            ↕ Sort by: Recommend
          </button>
        </div>
      </div>

      <Footer />
    </>
  );
}
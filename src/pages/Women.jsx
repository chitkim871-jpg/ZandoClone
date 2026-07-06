import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Footer from "../components/Footer";
import CategoryCard from "../components/CategoryCard";

export default function Women() {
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
    "INSANE Clo (11)",
    "Ripofff (9)",
    "KMC.STU (9)",
    "HEALING MESH (7)",
    "ABOUT BROTHERHOOD (6)",
    "TRIGGER CLUB(6)",
    "LASOL(6)",
  ];

  const scroll = (direction) => {
    if (!scrollRef.current) return;

    scrollRef.current.scrollBy({
      left: direction === "left" ? -200 : 200,
      behavior: "smooth",
    });
  };


  const categoryItems = [
    {
      id: 1,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/75126041368/JOTOYS%20(8)-cr-450x672.jpg",
      name: "Regular Sweatshirt",
      price: 5.99,
      originalPrice: 19.95,
      brand: "JOTOYS",
      colors: ["#000000", "#8BC34A"],
    },
    {
      id: 2,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/75126041368/JOTOYS%20(8)-cr-450x672.jpg",
      name: "Mini Karo Skirt",
      price: 3.32,
      originalPrice: 16.59,
      brand: "TEN11",
      colors: ["#ffffff", "#000000"],
    },

    {
      id: 3,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/75126041369/JOTOYS%20(7)-cr-450x672.jpg",
      name: "Denim Cargo Jeans",
      price: 7.98,
      originalPrice: 26.59,
      discount: 60,
      brand: "ZANDO",
      colors: ["#2F4F4F", "#A9A9A9"],
    },
    {
      id: 4,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/75126041370/JOTOYS%20(8)-cr-450x672.jpg",
      name: "Regular T-Shirts With Print",
      price: 4.38,
      originalPrice: 14.59,
      discount: 60,
      brand: "TEN11",
      colors: ["pink", "black"],
    },
    {
      id: 5,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/75126041368/JOTOYS%20(8)-cr-450x672.jpg",
      name: "Regular Sweatshirt",
      price: 5.99,
      originalPrice: 19.95,
      discount: 70,
      brand: "JOTOYS",
      colors: ["#000000", "#8BC34A"],
    },
    {
      id: 6,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/75126041369/JOTOYS%20(7)-cr-450x672.jpg",
      name: "Mini Karo Skirt",
      price: 3.32,
      originalPrice: 16.59,
      discount: 60,
      brand: "TEN11",
      colors: ["#ffffff", "#000000"],
    },
    {
      id: 7,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/75126041369/JOTOYS%20(7)-cr-450x672.jpg",
      name: "Denim Cargo Jeans",
      price: 7.98,
      originalPrice: 26.59,
      discount: 60,
      brand: "ZANDO",
      colors: ["#2F4F4F", "#A9A9A9"],
    },
    {
      id: 8,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/75126041370/JOTOYS%20(8)-cr-450x672.jpg",
      name: "Regular T-Shirts With Print",
      price: 4.38,
      originalPrice: 14.59,
      discount: 60,
      brand: "TEN11",
      colors: ["pink", "black"],
    },
  ];

  return (
    <>
      <div className="w-full bg-white ">
        <div className="max-w-7xl mx-auto flex items-center gap-4 py-4 px-6">
          {/* Result Count */}
          <span className="hidden md:block text-sm font-normal whitespace-nowrap">
            New In (449 Items)
          </span>


          {/* Filter Button */}
          <button className="border border-black rounded-md px-4 py-2 text-sm flex items-center gap-2 hover:bg-gray-300 transition">
            <span>≡</span>
            <span>Filter</span>
          </button>


          {/* Category Slider Container */}         
          <div className="flex items-center flex-1 overflow-hidden">
            <button onClick={() => scroll("left")} className="p-2"> <ChevronLeft size={18} /> </button>

            <div
              ref={scrollRef}
              className="flex gap-2 flex-1 overflow-x-auto scroll-smooth px-4 scrollbar-hide"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {categories.map((cat, index) => (
                <button
                  key={index}
                  // បានបន្ថែម rounded-md នៅទីនេះ
                  className="border border-gray-300 px-4 py-2 text-sm whitespace-nowrap hover:border-black transition flex-shrink-0 min-w-max rounded-md"
                >
                  {cat}
                </button>
              ))}
            </div>

            <button onClick={() => scroll("right")} className="p-2"> <ChevronRight size={17} /> </button>
          </div>

          {/* Sort */}
          <button className="border border-gray-300 rounded-md px-4 py-2 text-sm whitespace-nowrap hover:border-black transition">
            ↕ Sort by: Recommend
          </button>
        </div>
      </div>

      {/* Cards */}
      <div className="max-w-7xl mx-auto px-6 py-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {categoryItems.map((item) => (
          <CategoryCard key={item.id} product={item} />
        ))}
      </div>

      <Footer />
    </>
  );
}
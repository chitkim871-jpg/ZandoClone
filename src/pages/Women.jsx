import { useState, useRef } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Footer from "../components/Footer";

// Clean, professional local component mimicking production patterns
function ProductCard({ product }) {
  const { image, name, price, originalPrice, discount, brand, colors } = product || {};
  const hasDiscount = discount && discount > 0;

  return (
    <div className="overflow-hidden pl-1 flex flex-col w-full bg-white">
      {/* Product Image Wrapper */}
      <div className="relative w-[305px] h-[406px] overflow-hidden bg-gray-50">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-300"
        />

        {hasDiscount && (
          <div className="absolute top-2 left-2 bg-[#da292e] text-white px-3 py-1 rounded text-[16px]">
            -{discount}%
          </div>
        )}

        {/* Rotated Brand Tag */}
        <div
          className="absolute right-5 bottom-5 flex items-end select-none"
          style={{
            writingMode: 'vertical-rl',
            transform: 'rotate(180deg)'
          }}
        >
          <span className="text-[16px] font-normal tracking-widest text-black whitespace-nowrap">
            {brand}
          </span>
        </div>
      </div>

      {/* Product Details Section */}
      <div className="py-2 px-1 flex flex-col gap-1">

        {/* Price and Heart Layout Swap to match image */}
        <div className="flex items-center justify-between order-1">
          <div className="flex items-center gap-2">
            <span
              className={`
              font-[Helvetica,sans-serif]
              text-[17px]
              font-[700]
              font-semibold
              leading-[26.7155px]
              tracking-[-0.2px]
              not-italic
              ${hasDiscount ? "text-[#DA292E]" : "text-[#212121]"}
              `}
            >
              {price}
            </span>
            {originalPrice && (
              <span className="text-[17px] text-gray-600 line-through">
                {originalPrice}
              </span>
            )}
          </div>
          <button>
            <span
              className="material-symbols-outlined text-lg leading-none"
              style={{ color: "rgba(0, 0, 0, 0.85)" }}
            >
              favorite
            </span>
          </button>
        </div>

        {/* Product Title Description updated with exact styles */}
        <p
          className="order-2 w-[295px] h-[25px] -mt-1 overflow-hidden whitespace-nowrap text-ellipsis"
          style={{
            fontFamily: "Helvetica, sans-serif",
            fontSize: "16px",
            fontWeight: 400,
            lineHeight: "25.144px",
            fontStyle: "normal",
            letterSpacing: "-0.2px",
            color: "rgb(0, 0, 0)",
          }}
        >
          {name}
        </p>

        {/* Color Swatch Options */}
        {colors && colors.length > 0 && (
          <div className="flex items-center gap-1.5 mt-1 order-3">
            {colors.map((color, index) => (
              <span
                key={index}
                className="w-3.5 h-3.5 rounded-sm border border-gray-300 inline-block shadow-sm"
                style={{ backgroundColor: color }}
              />
            ))}

            {product.id === 1 && (
              <span className="text-[15px] text-gray-500 font-normal leading-none pl-0.5 select-none">
                +
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default function Women() {
  const scrollRef = useRef(null);

  // Interaction States (Changed selectedCategory to an Array for Multi-selection)
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [isSortOpen, setIsSortOpen] = useState(false);
  const [sortOption, setSortOption] = useState("Recommend");
  // Price Range States
  const [minPrice, setMinPrice] = useState(13);
  const [maxPrice, setMaxPrice] = useState(127);
  const minLimit = 3;
  const maxLimit = 127;

  const categories = [
    "TEN11 (128)", "ZANDO (94)", "GATONI (90)", "361° Sport (28)",
    "ROUTINE (28)", "SLY (25)", "LIDER (16)", "RVB (10)",
    "FNOS (11)", "INSANE Clo (11)", "Ripofff (9)", "KMC.STU (9)",
    "HEALING MESH (7)", "ABOUT BROTHERHOOD (6)", "TRIGGER CLUB(6)", "LASOL(6)",
  ];

  const sortOptions = [
    "Recommend",
    "New items",
    "Price (High First)",
    "Price (Low First)",
    "Discount (High First)",
    "Discount (Low First)"
  ];

  const scroll = (direction) => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({
      left: direction === "left" ? -200 : 200,
      behavior: "smooth",
    });
  };

  // Section 1: 16 Products
  const newInItems = [
    {
      id: 1,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-07/2212512005/PTAK3499-cr-450x672.jpg",
      name: "Basic Fitted Crop T-Shirt",
      price: "US $4.47",
      originalPrice: "US $5.59",
      discount: 20,
      brand: "TEN11",
      colors: ["#FEF9E7", "#85929E", "#FBFCFC", "#6E2C00"],
    },
    {
      id: 2,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-07/22226022130/STU_2973-cr-450x672.jpg",
      name: "Lace-Up Buckle Mini Skirt",
      price: "US $17.95",
      brand: "TEN11",
      colors: [],
    },
    {
      id: 3,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-07/22225121882/STU_2786-cr-450x672.jpg",
      name: "Wide Leg Denim Jeans",
      price: "US $20.59",
      brand: "TEN11",
      colors: [],
    },
    {
      id: 4,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-07/5262511025/STU_2709-cr-450x672.jpg",
      name: "Elastic Cuff Jogger Pants",
      price: "US $35.95",
      brand: "361° Sport",
      colors: ["#7F8C8D", "#000000"],
    },
    {
      id: 5,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-07/5232511026/STU_2587-cr-450x672.jpg",
      name: "Cropped Windbreaker Jacket",
      price: "US $47.95",
      brand: "361° Sport",
    },
    {
      id: 6,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-07/52202511001/STU_2551-cr-450x672.jpg",
      name: "High Waist Pleated Skirt",
      price: "US $19.99",
      brand: "361° Sport",
      colors: ["#000000"],
    },
    {
      id: 7,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-07/22226022126/STU_2865-cr-450x672.jpg",
      name: "Ribbed Smiley Tank Top",
      price: "US $8.95",
      brand: "TEN11",
      colors: [],
    },
    {
      id: 8,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-07/12226042829/STU_2954-cr-450x672.jpg",
      name: "Graphic Crop Tee",
      price: "US $10.59",
      brand: "ZANDO",
    },
    {
      id: 9,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-07/5232511029/STU_2448-cr-450x672.jpg",
      name: "Active Running Shorts",
      price: "US $23.95",
      brand: "361° Sport",
    },
    {
      id: 10,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-07/22226022122/STU_1617-cr-450x672.jpg",
      name: "Textured Wrap Mini Skort",
      price: "US $15.58",
      brand: "TEN11",
      colors: ["#FFFDD0", "#FFFFFF"],
    },
    {
      id: 11,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-07/12226022678/STU_1570-cr-450x672.jpg",
      name: "Polka Dot Midi Skirt",
      price: "US $16.95",
      brand: "ZANDO",
      colors: [],
    },
    {
      id: 12,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/10112606153/LASOL%20(2)-cr-450x672.jpg",
      name: "SHADOW TEE ABSTRAC",
      price: "US $15.59",
      brand: "Tag Space | LASOL",
    },
    {
      id: 13,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/10112606163/LASOL%20(1)-cr-450x672.jpg",
      name: "LINE TEE MINIMALIST STRAR",
      price: "US $15.00",
      brand: "FNOSTag Space | LASOL",
    },
    {
      id: 14,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/10112606165/LASOL%20(5)-cr-450x672.jpg",
      name: "OYAL JACKET ZIP ",
      price: "US $49.59",
      brand: "FNOSTag Space | LASOL",
    },
    {
      id: 15,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/10112606135/ISC%20(2)-cr-450x672.jpg",
      name: "Relaxed Fit Denim Trouser",
      price: "US $15.59",
      brand: "FNOSTag Space | INSANE Clo",
      colors: ["#0c0c0c", "#777171"],
    },
    {
      id: 16,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/10112606246/TGC%20(5)%20-%20Copy-cr-450x672.jpg",
      name: "RAGLAN GLITCH M..",
      price: "US $15.59",
      brand: "FNOSTag Space | INSANE Clo",
      colors: ["#0c0c0c", "#FFFFFF"],
    },
    
  ];

  // Section 2: 14 Products
  const midSectionItems = [
    {
      id: 17,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-05/12226032648/AV8A0116-cr-450x672.jpg",
      name: "Floral Mini Dress",
      price: "US $17.27",
      originalPrice: "US $21.95",
      discount: 20,
      brand: "ZANDO",
    },
    {
      id: 18,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-05/12226032654/AV8A9971-cr-450x672.jpg",
      name: "Beige Midi Skirt",
      price: "US $14.39",
      originalPrice: "US $17.95",
      discount: 20,
      brand: "ZANDO",
    },
    {
      id: 19,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-17/12226032649/STU_1254-cr-450x672.jpg",
      name: "Knitted Stripe Cardigan",
      price: "US $16.76",
      originalPrice: "US $20.95",
      discount: 20,
      brand: "ZANDO",
    },
    {
      id: 20,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-17/12226032719/PTAK0033-cr-450x672.jpg",
      name: "Stripe Blouse",
      price: "$13.56",
      originalPrice: "US $16.95",
      discount: 20,
      brand: "ZANDO",
    },
    {
      id: 21,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/1212604003/PTAK0291-cr-450x672.jpg",
      name: "Cropped Tank Top",
      price: "US $3.96",
      originalPrice: "US $04.95",
      discount: 20,
      brand: "ZANDO",
      colors: ["#1F2937", "#FFFFFF"],
    },
    {
      id: 22,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-05/22226022128/PTAK0078-cr-450x672.jpg",
      name: "Graphic Streetwear Tee",
      price: "US $14.59",
      brand: "TEN11",
    },
    {
      id: 23,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/10112606118/Washed-Dark-Grey-SEAM-Raglan-Tee%20(4)-cr-450x672.jpg",
      name: "WASHED DARK GR",
      price: "US $15.95",
      brand: "Tag Space| SLY",
    },
    {
      id: 24,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/10112606095/Solid-Tee%20(8)-cr-450x672.jpg",
      name: "SOLID TEE",
      price: "$13.95",
      brand: "Tag Space| SLY",
      colors: ["#1F2937", "#FFFFFF"],
    },
    {
      id: 25,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/10112606096/Longsleeve-Waffle-Monolith%20(5)-cr-450x672.jpg",
      name: "Premium Pique Polo",
      price: "US $27.95",
      brand: "TEN11Tag Space| SLY",
    },
    {
      id: 26,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-07/12226042816/STU_3182-cr-450x672.jpg",
      name: "Lace Trim Fitted Crop T-Shirt",
      price: "US $10.59",
      brand: "ZANDO",
      colors: ["#ADD8E6", "#1F2937"],
    },
    {
      id: 27,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-07-II/22226022088/PTAK3416-cr-450x672.jpg",
      name: "Long Sleeve Graphic Crop Top",
      price: "US $13.59",
      brand: "ZANDO",
      colors: [],
    },
    {
      id: 28,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-07-II/22226022091/STU_2985-cr-450x672.jpg",
      name: "Graphic Racerback Crop Tank Top",
      price: "US $10.59",
      brand: "SLY",
      colors: ["#8B4513"],
    },
    {
      id: 29,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-07-II/22226022105/PTAK3382-cr-450x672.jpg",
      name: "Lace Corset Bubble Mini Dress",
      price: "US $22.59",
      brand: "TEN11",
    },
    {
      id: 30,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-07-II/22226022460/STU_3090-cr-450x672.jpg",
      name: "High-Rise Flared Denim Jeans",
      price: "US $19.95",
      brand: "TEN11",
    },
    {
      id: 31,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-07/10112607021/SMM%20(5)-cr-450x672.jpg",
      name: "OVERSIZED GRAPHIC ST",
      price: "US $34.59",
      brand: "TEN11",
    },
    {
      id: 32,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-07/10112607020/SMM%20(2)-cr-450x672.jpg",
      name: "OVERSIZED GRAPHIC LONG",
      price: "US $34.59",
      brand: "TEN11",
      colors: ["#8B4513"],
    },
  ];

  // Section 3: Products
  const secondSectionItems = [
    {
      id: 31,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2025-06/22225041436/Look2p3-cr-450x672.jpg",
      name: "Mini Dress",
      price: "US $6.29",
      originalPrice: "US $20.95",
      discount: 70,
      brand: "TEN11",
      colors: ["#10b739", "#cb8282"],
    },
    {
      id: 32,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2025-06/22225031385/ZANDO2805202528290-cr-450x672.jpg",
      name: "BMaxi Dress",
      price: "US $11.98",
      originalPrice: "US $23.95",
      discount: 50,
      brand: "TEN11",
      colors: ["#020202", "#ffffff"],
    },
    {
      id: 33,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2025-06/3222503533/DSC09395-cr-450x672.jpg",
      name: "Maxi pleated Dress",
      price: "US $27.57",
      originalPrice: "US $45.95",
      discount: 40,
      brand: "GATONI",
    },
    {
      id: 34,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2025-06/22225041434/ZANDO140620256168-cr-450x672.jpg",
      name: "Regular Fitted Dress",
      price: "US $7.98",
      originalPrice: "US $15.95",
      discount: 50,
      brand: "ZANDO",
    },
    {
      id: 35,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2025-07/22225051492/ZANDO30.06.20250549-cr-450x672.jpg",
      name: "Mini Flared Dress",
      price: "US $9.44",
      originalPrice: "US $23.59",
      discount: 60,
      brand: "TEN11",
      colors: ["#1F2937", "#FFFFFF"],
    },
    {
      id: 36,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/10112606222/LIDER%20(3)-cr-450x672.jpg",
      name: "Mini Flared Dress",
      price: "US $9.44",
      originalPrice: "US $23.59",
      discount: 60,
      brand: "TEN11",
      colors: ["#1F2937", "#FFFFFF"],
    },
    {
      id: 37,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/10112606199/FBLS%20(1)-cr-450x672.jpg",
      name: "Mini Flared Dress",
      price: "US $9.44",
      originalPrice: "US $23.59",
      discount: 60,
      brand: "TEN11",
      colors: ["#1F2937", "#FFFFFF"],
    },
    {
      id: 38,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/12226042943/STU_1804-cr-450x672.jpg",
      name: "Mini Flared Dress",
      price: "US $9.44",
      originalPrice: "US $23.59",
      discount: 60,
      brand: "TEN11",
      colors: ["#1F2937", "#FFFFFF"],
    },
  ];

  // Helper to clean category titles ("TEN11 (128)" -> "ten11")
  const getBrandFromCategory = (catString) => {
    if (!catString) return "";
    return catString.split(" (")[0].trim().toLowerCase();
  };

  // Extract pure float values from currency strings (e.g. "US $17.95" -> 17.95)
  const cleanPriceValue = (priceStr) => {
    if (!priceStr) return 0;
    const cleanNum = priceStr.replace(/[^\d.]/g, "");
    return parseFloat(cleanNum) || 0;
  };

  // Toggles item within selected categories array
  const handleCategoryClick = (cat) => {
    if (selectedCategories.includes(cat)) {
      setSelectedCategories(selectedCategories.filter((item) => item !== cat));
    } else {
      setSelectedCategories([...selectedCategories, cat]);
    }
  };

  // Sorting Handler Logic
  const applySorting = (itemsList) => {
    const sorted = [...itemsList];
    switch (sortOption) {
      case "Price (High First)":
        return sorted.sort((a, b) => cleanPriceValue(b.price) - cleanPriceValue(a.price));
      case "Price (Low First)":
        return sorted.sort((a, b) => cleanPriceValue(a.price) - cleanPriceValue(b.price));
      case "Discount (High First)":
        return sorted.sort((a, b) => (b.discount || 0) - (a.discount || 0));
      case "Discount (Low First)":
        return sorted.sort((a, b) => (a.discount || 0) - (b.discount || 0));
      case "New items":
      case "Recommend":
      default:
        return sorted;
    }
  };

  // Match items against all current selected category brand filters
  const matchesFilter = (product) => {
    if (selectedCategories.length === 0) return true;
    const productBrand = product.brand ? product.brand.toLowerCase() : "";
    return selectedCategories.some((cat) => {
      const targetBrand = getBrandFromCategory(cat);
      return productBrand.includes(targetBrand);
    });
  };

  // Filter lists first, then run sort mutations
  const filteredNewInItems = applySorting(newInItems.filter(matchesFilter));
  const filteredMidSectionItems = applySorting(midSectionItems.filter(matchesFilter));
  const filteredSecondSectionItems = applySorting(secondSectionItems.filter(matchesFilter));

  return (
    <>
      {/* Filter and Category Slider Navigation */}
      <div className="w-full bg-white sticky top-0 z-10">
        <div className="max-w-7xl mx-auto flex items-center gap-3 py-4 px-4 sm:px-6 font-['Helvetica',sans-serif] text-[16px] font-normal leading-[25.144px] tracking-normal normal-case text-[#211e1e]">

          <span className="hidden md:block whitespace-nowrap leading-[25.144px] tracking-normal normal-case">
            New In ({filteredNewInItems.length + filteredMidSectionItems.length + filteredSecondSectionItems.length} Items)
          </span>

          {/* Filter Trigger Button */}
          <button
            onClick={() => setIsFilterOpen(true)}
            className="flex items-center justify-center gap-1.5 h-[40px] px-4 border-2 rounded-[4px] bg-white transition-colors select-none"
          >
            <svg width="16" height="12" viewBox="0 0 16 12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="text-black">
              <line x1="1" y1="2" x2="15" y2="2" />
              <line x1="3.5" y1="6" x2="12.5" y2="6" />
              <line x1="6" y1="10" x2="10" y2="10" />
            </svg>
            <span className="text-[16px] font-medium text-black leading-[25.144px]">
              Filter
            </span>
          </button>

          {/* Products categories horizontal scroll */}
          <div className="flex flex-1 items-center overflow-hidden">
            <button onClick={() => scroll("left")} className="mr-2 flex h-11 w-8 items-center justify-center hover:text-black transition-colors">
              <ChevronLeft size={25} />
            </button>
            <div ref={scrollRef} className="flex items-center gap-2 flex-1 overflow-x-auto scroll-smooth" style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}>
              {categories.map((cat) => {
                const isSelected = selectedCategories.includes(cat);
                return (
                  <button
                    key={cat}
                    onClick={() => handleCategoryClick(cat)}
                    className={`flex items-center justify-center h-11 px-4 whitespace-nowrap rounded-md text-[16px] font-normal leading-[25.144px] tracking-normal normal-case transition-all flex-shrink-0 border
                      ${isSelected
                        ? "bg-black text-white"
                        : "border-gray-200 bg-white text-black hover:border-black hover:bg-gray-50"
                      }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
            <button onClick={() => scroll("right")} className="ml-2 flex h-11 w-8 items-center justify-center hover:text-black transition-colors">
              <ChevronRight size={25} />
            </button>
          </div>

          {/* Sort By Trigger Button Area */}
          <div className="relative">
            <button
              onClick={() => setIsSortOpen(!isSortOpen)}
              className="flex items-center gap-2 h-[42px] px-4 border border-[#d9d9d9] rounded-[6px] bg-white text-[#000000] hover:border-black transition-colors duration-200 select-none"
            >
              <svg width="11" height="14" viewBox="0 0 11 14" fill="currentColor" className="text-black">
                <path d="M5.5 0L10.5 5H0.5L5.5 0Z" />
                <path d="M5.5 14L0.5 9H10.5L5.5 14Z" />
              </svg>
              <span className="text-[16px] font-normal text-black leading-[25.144px] tracking-normal normal-case">
                Sort by: {sortOption}
              </span>
            </button>

            {/* Backdrop & Dropdown Layout Overlay System for Sort */}
            {isSortOpen && (
              <>
                <div
                  className="fixed inset-0 z-20 bg-transparent"
                  onClick={() => setIsSortOpen(false)}
                />
                <div className="absolute right-0 top-[46px] w-[180px] bg-white border border-gray-200 rounded shadow-lg z-30 py-1 overflow-hidden">
                  {sortOptions.map((option) => (
                    <button
                      key={option}
                      onClick={() => {
                        setSortOption(option);
                        setIsSortOpen(false);
                      }}
                      className={`w-full text-left px-4 py-2 hover:bg-gray-50 transition-colors whitespace-nowrap
                        ${sortOption === option ? "font-semibold text-black bg-gray-50" : "font-normal text-gray-700"}`}
                      style={{
                        fontFamily: "Helvetica, sans-serif",
                        fontSize: "14px",
                        fontWeight: sortOption === option ? 600 : 400,
                        lineHeight: "22px",
                        letterSpacing: "-0.2px",
                        textTransform: "none",
                        color: "rgba(0, 0, 0, 0.85)"
                      }}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>

        </div>
      </div>

      {/* Slide-Over Drawer Filter Panel */}
      {isFilterOpen && (
        <div className="fixed inset-0 z-50 flex justify-end overflow-hidden">
          <div
            className="fixed inset-0 bg-black/30 transition-opacity"
            onClick={() => setIsFilterOpen(false)}
          />

          <div
            className="relative bg-white shadow-xl flex flex-col justify-between select-none z-10 transition-transform duration-300 transform translate-x-0"
            style={{
              width: "485px",
              height: "auto",
              maxHeight: "100vh",
              fontFamily: "Helvetica, sans-serif",
              fontWeight: 400,
              lineHeight: "25.144px",
              letterSpacing: "-0.2px",
              textTransform: "none",
              color: "rgba(0, 0, 0, 0.85)"
            }}
          >
            <div className="flex items-center justify-between px-10 py-4 border-b border-gray-100">
              <span className="font-semibold text-[20px] text-black">Filter</span>
              <button
                onClick={() => setIsFilterOpen(false)}
                className="text-black"
              >
                <X size={25} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-10 space-y-5 text-[16px]">

              <div>
                <h3 className="font-semibold text-black text-[26px] mb-4">Sort by</h3>
                <div className="space-y-1">
                  {sortOptions.map((option) => (
                    <label key={option} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        checked={sortOption === option}
                        onChange={() => setSortOption(option)}
                        className="accent-black"
                      />
                      <span>{option}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Interactive Price filter */}
              <div className="relative">
                <h3 className="font-semibold text-black text-[26px] mb-2">Price Range</h3>

                {/* Dynamically changing selected range text */}
                <div className="text-center font-semibold text-black text-[18px] my-2 select-none">
                  {minPrice}$ - {maxPrice}$
                </div>

                {/* 1. Added "group" to the container so children can listen for its hover state */}
                <div className="relative w-full h-6 flex items-center group cursor-pointer">

                  {/* Visual Track Line background - now turns black on hover using group-hover */}
                  <div className="absolute left-0 right-0 top-1/2  bg-gray-100 group-hover:bg-black h-[3px] rounded pointer-events-none transition-colors duration-200" />

                  {/* Dynamic Active Bar between the two inputs */}
                  <div
                    className="absolute top-1/2 group-hover:bg-black h-[3px] h-[3px] pointer-events-none"
                    style={{
                      left: `${((minPrice - minLimit) / (maxLimit - minLimit)) * 100}%`,
                      right: `${100 - ((maxPrice - minLimit) / (maxLimit - minLimit)) * 100}%`
                    }}
                  />

                  {/* HTML Range Inputs stacked over each other */}
                  <input
                    type="range"
                    min={minLimit}
                    max={maxLimit}
                    value={minPrice}
                    onChange={(e) => {
                      const value = Math.min(Number(e.target.value), maxPrice - 1);
                      setMinPrice(value);
                    }}
                    className="absolute w-full h-0 pointer-events-none appearance-none cursor-pointer z-20 accent-[#8e8e8e] [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-[#8e8e8e] [&::-webkit-slider-thumb]:appearance-none"
                  />
                  <input
                    type="range"
                    min={minLimit}
                    max={maxLimit}
                    value={maxPrice}
                    onChange={(e) => {
                      const value = Math.max(Number(e.target.value), minPrice + 1);
                      setMaxPrice(value);
                    }}
                    className="absolute w-full h-0 pointer-events-none appearance-none cursor-pointer z-20 accent-[#8e8e8e] [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-[#8e8e8e] [&::-webkit-slider-thumb]:appearance-none"
                  />
                </div>

                {/* Outer Range Limits */}
                <div className="flex justify-between text-[16px] text-black font-normal mt-1 select-none">
                  <span>{minLimit}$</span>
                  <span>{maxLimit}$</span>
                </div>
              </div>
              {/* Sizes Block Grid configuration */}
              <div className="">
                <h3 className="font-semibold text-black text-[26px] mb-3">Size</h3>
                <div className=" font-normal grid grid-cols-3 w-[141] h-[40] gap-1 text-center text-[16px]">
                  {["24", "26", "28", "29", "30", "31", "32", "34", "35.5", "36", "37", "37.5", "38", "38.5", "39", "40", "40.5", "Free size", "XXS", "XS", "S", "M", "L", "XL", "XXL"].map((size) => (
                    <div key={size} className="border border-gray-200 py-2 rounded hover:border-black cursor-pointer transition-colors bg-white text-black">
                      {size}
                    </div>
                  ))}
                </div>
              </div>

              {/* Color list palette block setup */}
              <div className="pt-4">
                <h3 className="font-semibold text-black text-[26px] mb-4">Color</h3>

                {/* Changed grid columns to 2 to perfectly accommodate larger text/sizes without squishing */}
                <div className="grid grid-cols-3 gap-3 text-[16px]">
                  {[
                    { name: "Black", hex: "#000000" },
                    { name: "Blue", hex: "#0000FF" },
                    { name: "Brown", hex: "#A52A2A" },
                    { name: "Cream", hex: "#FFFAF0" },
                    { name: "Gray", hex: "#CCCCCC" },
                    { name: "Green", hex: "#008000" },
                    { name: "Pink", hex: "#FF00" },
                    { name: "Printed", hex: "#linear-gradient" },
                    { name: "Red", hex: "#FF0000" },
                    { name: "White", hex: "#FFFFFF" },
                    { name: "Yellow", hex: "#FFFF00" }
                  ].map((color) => (
                    <div
                      key={color.name}
                      className="flex items-center gap-3 border border-gray-200 p-3 rounded cursor-pointer hover:border-black transition-colors bg-white font-medium"
                    >
                      {/* Increased color swatch from w-3 h-3 to w-6 h-6 */}
                      <span
                        className="w-4 h-4 border border-gray-300 flex-shrink-0 rounded-none"
                        style={{
                          background: color.hex.includes("linear")
                            ? "repeating-linear-gradient(45deg, #000, #000 3px, #fff 3px, #fff 6px)"
                            : color.hex
                        }}
                      />
                      <span className="text-black">{color.name}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* Bottom Actions Row Controls */}
            <div className="p-4 border-t border-gray-100 flex items-center gap-3 bg-white">
              <button
                onClick={() => {
                  setSelectedCategories([]);
                  setSortOption("Recommend");
                  setIsFilterOpen(false);
                }}
                className="flex-1 py-3 text-center bg-gray-100 hover:bg-gray-200 transition-colors text-black rounded text-[14px] font-medium"
              >
                Clear
              </button>
              <button
                onClick={() => setIsFilterOpen(false)}
                className="flex-1 py-3 text-center bg-black hover:bg-black/90 transition-colors text-white rounded text-[14px] font-medium"
              >
                APPLY
              </button>
            </div>

          </div>
        </div>
      )}

      {/* Section 1: New In Products */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-7 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-5 gap-y-8">
        {filteredNewInItems.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {/* Center Black Banner */}
      <div className="w-full bg-black text-white text-center py-5 text-xs tracking-widest font-bold my-6 uppercase select-none font-[Helvetica,sans-serif]">
        Shop US$40 Get Free Delivery!
      </div>

      {/* Section 2: Mid Section Products */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-7 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-5 gap-y-8 mb-16">
        {filteredMidSectionItems.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
      {/* Section 3: Second Section Products */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-7 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-5 gap-y-8 mb-16">
        {filteredSecondSectionItems.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      <Footer />
    </>
  );
}
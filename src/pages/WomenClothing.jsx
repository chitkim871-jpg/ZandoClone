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
export default function WomenClothing() {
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
    "Lifestyle (1985+)", " New in Top (1274)", " New In Bottom(599)", "T-Shirts(28)",
    "Top (344)", "Smart Casual (268)", "Dresses (266)", " Trousers (22)",
    " Short (132+)", "INSANE Clo (11)", "Ripofff (9)", "KMC.STU (9)",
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
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-04/22226022466/STU_5574-cr-450x672.jpg",
      name: "Hooded Zip-Up Dress",
      price: "US $15.83",
      originalPrice: "US $17.59",
      discount: 20,
      brand: "TEN11",
      
    },
    {
      id: 2,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-04/22225111855/STU_5491-cr-450x672.jpg",
      name: "Ruffle Mini Slip Dress",
      price: "US $14.67",
      originalPrice: "US $20.95",
      discount: 30,
      brand: "TEN11",
      colors: ["#ffffff",]
    },
    {
      id: 3,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-04/12225122556/STU_5791-cr-450x672.jpg",
      name: "Relaxed Midi Dress",
      price: "US $14.67",
      originalPrice: "US $19.59",
      discount: 20,
      brand: "ZANDO",
    },
    {
      id: 4,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-04/22226022440/STU_3293-cr-450x672.jpg",
      name: "Laced Mini Dress",
      price: "US $13.01",
      originalPrice: "US $18.59",
      discount: 30,
      brand: "TEN11",
    },
    {
      id: 5,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-04/22225111856/STU_2816-cr-450x672.jpg",
      name: "Maxi Dress",
      price: "US $8.80",
      originalPrice: "US $17.59",
      discount: 50,
      brand: "ZANDO",
    },
    {
      id: 6,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-04/12226012588/STU_2829%20copy-cr-450x672.jpg",
      name: "Mini Dress",
      price: "US $14.36",
      originalPrice: "US $17.59",
      discount: 50,
      brand: "ZANDO",
     
    },
    {
      id: 7,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/3222602695/H7_03673-cr-450x672.jpg",
      name: "Midi Dress",
      price: "US $32.87",
      brand: "GATONI",
      originalPrice: "US $46.95",
      discount: 30,
      colors: [],
    },
    {
      id: 8,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-04/3222602692/STU_2157-cr-450x672.jpg",
      name: "Graphic Crop Tee",
      price: "US $44.07",
      brand: "ZANDO",
      originalPrice: "US $46.95",
      discount: 30,
    },
    {
      id: 9,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-07/5232511029/STU_2448-cr-450x672.jpg",
      name: "Active Running Shorts",
      price: "US $US $7.48",
      brand: "GATONI",
      originalPrice: "US $46.95",
      discount: 30,
    },
    {
      id: 10,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-04/22225121855/image_2026-04-05_13-58-41-cr-450x672.jpg",
      name: "Mini Dress",
      price: "US $7.48",
      brand: "TEN11",
      originalPrice: "US $14.95",
      discount: 50,
      
    },
    {
      id: 11,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-04/12226012580/STU_9617-cr-450x672.jpg",
      name: "Floral Maxi Dress",
      price: "US $12.57",
      brand: "ZANDO",
      colors: [],
      originalPrice: "US $17.95",
      discount: 50,
    },
    {
      id: 12,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-04/12226012581/STU_9501-cr-450x672.jpg",
      name: "SHADOW TEE ABSTRAC",
      price: "US $12.57",
      brand: "Tag Space | LASOL",
      originalPrice: "US $20.95",
      discount: 40,
    },
    {
      id: 13,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-03/22226012002/STU_9850-cr-450x672.jpg",
      name: "Stripe Mini Dress",
      price: "US $15.00",
      brand: "TEN11",
      originalPrice: "US $15.95",
      discount: 20,
    },
    {
      id: 14,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-03/22225121843/STU_9694-cr-450x672.jpg",
      name: "Collared Mini Dress",
      price: "US $11.61",
      brand: "TEN11",
      originalPrice: "US $16.95",
      discount: 20,
    },
    {
      id: 15,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-03/6212512111/462895_5-cr-450x672.jpg",
      name: "Eyelet Ruffle Skirt Dress",
      price: "US $67.17",
      brand: "TEN11",
      originalPrice: "US $95.95",
      discount: 20,
    },
    {
      id: 16,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-03/6212512109/462893_1c-cr-450x672.jpg",
      name: "Ruffle Lace Dress",
      price: "US $31.48",
      brand: "TEN11",
      originalPrice: "US $62.95",
      discount: 20,
    },
  ];

  // Section 2: 14 Products
  const midSectionItems = [
    {
      id: 17,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-03/6212512106/462906_2h-cr-450x672.jpg",
      name: "Ruffled Midi Dress",
      price: "US $17.27",
      originalPrice: "US $47.95",
      discount: 20,
      brand: "Pomelo",
    },
    {
      id: 18,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-03/6212512104/462903_1c-cr-450x672.jpg",
      name: "Bow Shoulder Detail Dre",
      price: "US $37.77",
      originalPrice: "US $53.95",
      discount: 20,
      brand: "Pomelo",
    },
    {
      id: 19,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-03/12225112437/STU_7195-cr-450x672.jpg",
      name: "Off-Shoulder Mini Dress",
      price: "US $11.87",
      originalPrice: "US $16.95",
      discount: 20,
      brand: "ZANDO",
    },
    {
      id: 20,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-03/12225112438/STU_7167-cr-450x672.jpg",
      name: "Bubble Dress",
      price: "US $17.21",
      originalPrice: "US $24.59",
      discount: 20,
      brand: "ZANDO",
    },
    {
      id: 21,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-03/12225112436/STU_7267-cr-450x672.jpg",
      name: "Midi Dress",
      price: "US $9.77",
      originalPrice: "US $13.95",
      discount: 20,
      brand: "ZANDO",
      colors: ["#1F2937", "#834141"],
    },
    {
      id: 22,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/pomelo/6222512034/423863_1c-cr-450x672.jpg",
      name: "Fringe Detail Mini Dress",
      price: "US $9.77",
      originalPrice: "US $44.95",
      discount: 30,
      brand: "Pomelo",
      
    },
    {
      id: 23,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-03/3222602712/8J6A6317-cr-450x672.jpg",
      name: "Floral Midi Dress",
      price: "US $39.96",
      originalPrice: "US $44.95",
      discount: 20,
      brand: "GATONI",
      
    },
    {
      id: 24,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-03/3222511664/replace-cr-450x672.jpg",
      name: "Maxi Dresses",
      price: "$13.95",
      brand: "GATONI",
      originalPrice: "US $51.95",
      discount: 30,
     
    },
    {
      id: 25,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-03/3222511662/8J6A5973-cr-450x672.jpg",
      name: "Elegant Midi Dress",
      price: "US $24.47",
      brand: "GATONI",
      originalPrice: "US $34.95",
      discount: 30,
    },
    {
      id: 26,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2023-06/3222511660/8J6A5988-cr-450x672.jpg",
      name: "Elegant Midi Dress",
      price: "US $39.87",
      brand: "GATONI",
      originalPrice: "US $56.95",
      discount: 30,
      colors: ["#ffffff", "#000000"],
    },
    {
      id: 27,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-03/6222512009/423882_1c-cr-450x672.jpg",
      name: "Elegant Midi Dress",
      price: "US $37.77",
      brand: "Pomelo",
      originalPrice: "US $53.95",
      discount: 30,
      
    },
    {
      id: 28,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-03/6222512008/423881_3-cr-450x672.jpg",
      name: "Contrast Trim Button-U",
      price: "US $27.27",
      brand: "Pomelo",
      originalPrice: "US $38.95",
      discount: 30,
    },
    {
      id: 28,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-03/6222512005/423874_4-cr-450x672.jpg",
      name: "Flow Midi Dress",
      price: "US $39.87",
      brand: "Pomelo",
      originalPrice: "US $56.95",
      discount: 30,
    },
    {
      id: 30,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-03/6222512076/423877_4-cr-450x672.jpg",
      name: "Shirt Dress with Ruffled",
      price: "US $33.57",
      brand: "TEN11",
      originalPrice: "US $47.95",
      discount: 30,
    },
    {
      id: 31,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-03/6222512069/460451_1c-cr-450x672.jpg",
      name: "Shirt Dress with Ruffled",
      price: "US $26.57",
      brand: "Pomelo",
      originalPrice: "US $47.95",
      discount: 30,
    },
    {
      id: 32,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-03/6222602004/507570_1c-cr-450x672.jpg",
      name: "Midi A-Line Dress",
      price: "US $55.95",
      brand: "Pomelo",
      
    },
  ];

  // Section 3: Products
  const secondSectionItems = [
    {
      id: 33,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-03/6222512068/460436_1c-cr-450x672.jpg",
      name: "Pleated Shirt Dress",
      price: "US $6.29",
      originalPrice: "US $41.95",
      discount: 70,
      brand: "Pomelo",
    },
    {
      id: 34,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-03/6212512114/492988_1c-cr-450x672.jpg",
      name: "Floral Front Twist Dress",
      price: "US $30.57",
      originalPrice: "US $50.95",
      discount: 40,
      brand: "Pomelo",
      
    },
    {
      id: 35,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-03/6222602054/507471_1c-cr-450x672.jpg",
      name: "Denim Midi Dress With F",
      price: "US $27.57",
      originalPrice: "US $45.95",
      discount: 40,
      brand: "Pomelo",
    },
    {
      id: 34,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-03/6222602100/507472_5-cr-450x672.jpg",
      name: "Striped Shirt Midi Dress",
      price: "US $37.07",
      originalPrice: "US $49.95",
      discount: 50,
      brand: "ZANDO",
    },
    {
      id: 35,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-03/6222602100/507472_5-cr-450x672.jpg",
      name: "Mini Flared Dress",
      price: "US $37.07",
      originalPrice: "US $23.59",
      discount: 60,
      brand: "Pomelo",
      colors: ["#1F2937", "#FFFFFF"],
    },
    {
      id: 36,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-03/6222602099/507473_2h-cr-450x672.jpg",
      name: "Square Neck Sleeveless",
      price: "US $39.95",
      brand: "Pomelo",
    },
    {
      id: 37,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-03/6222602070/507421_1c-cr-450x672.jpg",
      name: "Striped Scalloped",
      price: "US $32.17",
      originalPrice: "US $45.95",
      discount: 30,
      brand: "Pomelo",
    },
    {
      id: 37,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2025-08/22225081738%20repleas/11-cr-450x672.jpg",
      name: "Striped Scalloped",
      price: "US $12.08",
      originalPrice: "US $18.08",
      discount: 35,
      brand: "Pomelo",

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
            Clothing (2437 Items) ({filteredNewInItems.length + filteredMidSectionItems.length + filteredSecondSectionItems.length} Items)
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

      <div className="w-full bg-black text-white text-center py-5 text-xs tracking-widest font-bold my-6 uppercase select-none font-[Helvetica,sans-serif]">
        Shop US$40 Get Free Delivery!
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
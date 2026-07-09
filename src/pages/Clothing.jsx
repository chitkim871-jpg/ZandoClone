"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import Footer from "../components/Footer";

function ProductCard({ product }) {
  const { image, name, price, originalPrice, discount, brand, colors } = product || {};
  const hasDiscount = discount && discount > 0;

  // Helper to safely format prices whether passed as numbers (4.38) or strings ("US $5.99")
  const formatPrice = (value) => {
    if (value === undefined || value === null) return "";
    if (typeof value === "number") return `US $${value.toFixed(2)}`;
    return value;
  };

  return (
    <div className="overflow-hidden pl-1 flex flex-col w-full bg-white">
      {/* Product Image Wrapper */}
      <div className="relative w-[305px] h-[406px] overflow-hidden bg-gray-50">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-300 "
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
          <span className="text-[15px] font-normal tracking-widest text-black whitespace-nowrap">
            {brand}
          </span>
        </div>
      </div>

      {/* Product Details Section */}
      <div className="py-2 px-1 flex flex-col gap-1">

        {/* Price and Heart Layout */}
        <div className="flex items-center justify-between order-1">
          <div className="flex items-center gap-2">
            {/* Discount / Main Price */}
            <span
              className={`
              font-[Helvetica,sans-serif]
              text-[17px]
              font-[700]
              font-bold
              leading-[26.7155px]
              tracking-[-0.2px]
              not-italic
              ${hasDiscount ? "text-[#DA292E]" : "text-[#212121]"}
              `}
            >
              {formatPrice(price)}
            </span>

            {/* Original Price (shown when item is on discount) */}
            {originalPrice && (
              <span className="text-[17px] text-gray-500 line-through">
                {formatPrice(originalPrice)}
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

        {/* Product Title Description */}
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
const SORT_OPTIONS = [
  { value: "recommend", label: "Recommend" },
  { value: "new", label: "New Items" },
  { value: "price_desc", label: "Price (High First)" },
  { value: "price_asc", label: "Price (Low First)" },
  { value: "discount_desc", label: "Discount (High First)" },
  { value: "discount_asc", label: "Discount (Low First)" },
];

// Prices can be a plain number (4.38) or a string ("US $5.99") - normalize to a number for sorting
function getPriceValue(value) {
  if (value === undefined || value === null) return 0;
  if (typeof value === "number") return value;
  const parsed = parseFloat(String(value).replace(/[^0-9.]/g, ""));
  return isNaN(parsed) ? 0 : parsed;
}

export default function Men() {
  const [activeCategoryIndex, setActiveCategoryIndex] = useState(0);
  const [, setStartIndex] = useState(0);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);
  const [sortBy, setSortBy] = useState("recommend");
  const [isSortOpen, setIsSortOpen] = useState(false);
  const scrollRef = useRef(null);
  const sortMenuRef = useRef(null);

  const categories = [
    { name: "Lifestyle", count: "1547+" },
    { name: "New In Top", count: 1403 },
    { name: "T-Shirts", count: 775 },
    { name: "New In Bottom", count: 603 },
    { name: "Shirts", count: 333 },
    { name: "Smart Casual", count: 277 },
    { name: "Shorts", count: 246 },
    { name: "Sportlife", count: 238 },
    { name: "Trousers", count: "198+" },
    { name: "Polo Shirts", count: 196 },
    { name: "Jeans", count: "154+" },
    { name: "Sportswear", count: 111 },
    { name: "Hoodies & Sweatshirts", count: 87 },
    { name: "Running", count: 36 },
    { name: "Hoodies & Sweatshirts", count: 19 },
    { name: "Boxers", count: 10 },
    { name: "Underwear", count: 8 },
  ];

  const updateScrollState = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    setStartIndex(el.scrollLeft);
    setCanScrollLeft(el.scrollLeft > 0);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 1);
  }, []);

  useEffect(() => {
    updateScrollState();
    const el = scrollRef.current;
    if (!el) return;
    el.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState);
    return () => {
      el.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
    };
  }, [updateScrollState]);

  const handlePrevCategory = () => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollBy({ left: -el.clientWidth * 0.8, behavior: "smooth" });
  };

  const handleNextCategory = () => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollBy({ left: el.clientWidth * 0.8, behavior: "smooth" });
  };

  const hasCarousel = canScrollLeft || canScrollRight;

  const categoryItems = [
    {
      id: 1,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/10112606173/RVB%20(3)-cr-450x672.jpg",
      name: "RVB MEN BOXY ACID WASH GRAPHIC TEE",
      price: 25.95,
      brand: "Tag Space | RVB",
     
    },
    {
      id: 2,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-05/10112605113/T-S%20(2)-cr-450x672.jpg",
      name: "BLANK BOXY TEE",
      price: 13.95,
      brand: "Tag Space | Ripofff/New in",
      colors: ["#000", "#fff"],  
    },
    {
      id: 3,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-05/10112605130/GY%20(5)-cr-450x672.jpg",
      name: "WASHED SHORTS",
      price: 21.95,
      brand: "Tag Space | FNOS/New in",
     
    },
    {
      id: 4,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-07-II/21226021719/PTAK3315-cr-450x672.jpg",
      name: "Layered Skull Graphic T-Shirt",
      price: 19.95,
      brand: "TEN11", 
     
    },
    {
      id: 5,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-07-II/21226021748/STU_3817-cr-450x672.jpg",
      name: "Ribbed Sleeveless Tank Top",
      price: 11.59,
      brand: "TEN11",
      colors: ["#000", "#fff"], 
    },
    {
      id: 6,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-07-II/21226041907/PTAK3267-cr-450x672.jpg",
      name: "Distressed Patchwork Wide-Leg Jeans",
      price: 22.95,
      brand: "TEN11",
     
    },
    {
      id: 7,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-07-II/21226021681/A7R04940-Edit-cr-450x672.jpg",
      name: "Oversized Script Print Polo Shirt",
      price: 19.95,
      brand: "TEN11",
     
    },
    {
      id: 8,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-07/10112607011/SMM%20(5)-cr-450x672.jpg",
      name: "OVERSIZED STREETWEAR BUMBLEBEE GRAPHIC TEE",
      price: 39.59,
      brand: "Tag Space | STRESSMAMA",
     
    },
    {
      id: 9,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-07/10112607006/SMM%20(2)-cr-450x672.jpg",
      name: "VINTAGE DISTRESSED GRAPHIC TEE",
      price: 39.59,
      brand: "Tag Space | STRESSMAMA",
     
    },
    {
      id: 10,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-07-II/22226022179/PTAK3253-cr-450x672.jpg",
      name: "Modern Rhythm Graphic T-Shirt",
      price: 13.95,
      brand: "TEN11",
      colors: ["#000", "#fffdd0"], 
    },
    {
      id: 11,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-07/10112510017/PTAK3491-cr-450x672.jpg",
      name: "THE FREELANCER SHORTS",
      price: 30.59,
      brand: "Tag Space | VICTIMOFTHEPRIME",
     
    },
    {
      id: 12,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-07/2112602866/STU_3865-cr-450x672.jpg",
      name: "Mean Rebel Washed Graphic T-Shirt",
      price: 14.95,
      brand: "TEN11",
      colors: ["#000", "#920000"], 
    },
    {
      id: 13,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/10112606152/LASOL%20(2)-cr-450x672.jpg",
      name: "CRACK PANTS CASUAL STREETWEAR TROUSERS",
      price: 26.95,
      brand: "Tag Space | LASOL",
     
    },
    {
      id: 14,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/10112606153/LASOL%20(2)-cr-450x672.jpg",
      name: "SHADOW TEE ABSTRACT GRAPHIC T-SHIRT",
      price: 15.59,
      brand: "Tag Space | LASOL",
     
    },
    {
      id: 15,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/10112606161/LASOL%20(1)-cr-450x672.jpg",
      name: "LASOL RELAXED DENIM STREETWEAR JEANS",
      price: 29.59,
      brand: "Tag Space | LASOL",
     
    },
    {
      id: 16,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/10112606162/LASOL%20(4)-cr-450x672.jpg",
      name: "LASOL RELAXED WASH STREETWEAR JEANS",
      price: 29.59,
      brand: "Tag Space | LASOL",
     
    },
    {
      id: 17,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/10112606164/LASOL%20(4)-cr-450x672.jpg",
      name: "CRACK SHIRT VINTAGE STREETWEAR SHIRT",
      price: 23.59,
      brand: "Tag Space | LASOL",
     
    },
    {
      id: 18,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/10112606165/LASOL%20(5)-cr-450x672.jpg",
      name: "ZOOMER STAR GRAPHIC LONG SLEEVE TEE",
      price: 19.59,
      brand: "Tag Space | LASOL",
     
    },
    {
      id: 19,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/10112606166/LASOL%20(2)-cr-450x672.jpg",
      name: "HYDRA JEANS RELAXED WASH STREETWEAR JEANS",
      price: 29.59,
      brand: "Tag Space | LASOL/New in",
     
    },
    {
      id: 20,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/10112606174/RVB%20(1)-cr-450x672.jpg",
      name: "ODYSSEY TWILIGHT GRAPHIC TEE",
      price: 18.95,
      brand: "Tag Space | RVB/New in",
     
    },
    {
      id: 21,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/10112606246/TGC%20(5)%20-%20Copy-cr-450x672.jpg",
      name: "RAGLAN GLITCH MOD T - SHIRT",
      price: 15.59,
      brand: "Tag Space | THE GLITCH CLUB/New in",
      colors: ["#000", "#fff"], 
     
    },
    {
      id: 22,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/10112606244/TGC%20(1)-cr-450x672.jpg",
      name: "COASTAL MOOD SLIM TEE",
      price: 14.59,
      brand: "Tag Space | THE GLITCH CLUB/New in",
      colors: ["#000", "#fff"], 
    },
    {
      id: 23,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/10112606177/RVB%20(1)-cr-450x672.jpg",
      name: "ODYSSEY NOMAD TECH STREETWEAR TEE",
      price: 31.95,
      brand: "Tag Space | RVB",
     
    },
    {
      id: 24,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/10112606179/rvb%20(1)-cr-450x672.jpg",
      name: "CELESTIAL COSMOS GRAPHIC TEE",
      price: 23.95,
      brand: "Tag Space | RVB/New in",
     
    },
    {
      id: 25,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/10112606243/TGC%20(4)-cr-450x672.jpg",
      name: "IMPACT T-SHIRT",
      price: 13.95,
      brand: "Tag Space | THE GLITCH CLUB/New in",
     
    },
    {
      id: 26,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/10112606191/BL%20(2)%20-%20Copy-cr-450x672.jpg",
      name: "VOYAGE BAGGY WIDE LEG STREETWEAR JEANS",
      price: 40.59,
      brand: "Tag Space | RVB/New in",
      colors: ["#0000ff", "#000"], 
    },
    {
      id: 27,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/10112606242/TGC%20(4)-cr-450x672.jpg",
      name: "REFINED TROUSERS",
      price: 21.59,
      brand: "Tag Space | TRIGGER CLUB",
     
    },
    {
      id: 28,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/10112606241/TGC%20(4)-cr-450x672.jpg",
      name: "DUNE SHORT",
      price: 17.95,
      brand: "Tag Space | TRIGGER CLUB/New in",
      colors: ["#EDC8AF", "#000"], 
     
    },
    {
      id: 29,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/10112606240/TGC%20(3)-cr-450x672.jpg",
      name: "CHECKED SHIRT",
      price: 17.95,
      brand: "Tag Space | TRIGGER CLUB/New in",
      
     
    },
    {
      id: 30,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/10112606236/LIDER%20(1)-cr-450x672.jpg",
      name: "POPEYE STRIPED TROUSERS",
      price: 37.95,
      brand: "Tag Space | LIDER/New in",
     
    },
    {
      id: 31,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/10112606211/ABB%20(1)-cr-450x672.jpg",
      name: "BROTH BASE POCKET WASH TROUSERS",
      price: 18.59,
      brand: "Tag Space | ABOUT BROTHERHOOD/New in",
     
    },
    {
      id: 32,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/10112606234/LIDER%20(7)-cr-450x672.jpg",
      name: "CAROLINE BOXY SHIRT",
      price: 28.59,
      brand: "Tag Space | LIDER/New in",
      colors: ["#0000ff", "#000", "#FFA500"],
    },
    {
      id: 33,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/10112606209/ABB%20(4)-cr-450x672.jpg",
      name: "BLESSED BODYFIT TEE",
      price: 16.95,
      brand: "Tag Space | ABOUT BROTHERHOOD/New in",
      colors: ["#ffff00", "#008000"],
    },
    {
      id: 34,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/10112606212/ABB%20(6)-cr-450x672.jpg",
      name: "ISLAND LATITUDE – BOXY TEE",
      price: 16.95,
      brand: "Tag Space | ABOUT BROTHERHOOD/New in",
     
    },
    {
      id: 35,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/10112606208/ABB%20(1)-cr-450x672.jpg",
      name: "BACK TO BASIC BOXY TEE",
      price: 15.95,
      brand: "Tag Space | ABOUT BROTHERHOOD/New in",
     
    },
    {
      id: 36,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/10112606232/LIDER%20(1)-cr-450x672.jpg",
      name: "UTILITY BELT TROUSERS",
      price: 50.95,
      brand: "Tag Space | LIDER",
     
    },
    {
      id: 37,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/10112606214/ABB%20(1)-cr-450x672.jpg",
      name: "SUMMER STATE OF MIND – BOXY TEE",
      price: 19.59,
      brand: "Tag Space | ABOUT BROTHERHOOD/New in",
     
    },
    {
      id: 38,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/10112606216/ABB%20(1)-cr-450x672.jpg",
      name: "BROTH BASE – STRIPED BOXY TEE",
      price: 20.95,
      brand: "Tag Space | ABOUT BROTHERHOOD/New in",
     
    },
    {
      id: 39,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/10112606218/ABB%20(5)-cr-450x672.jpg",
      name: "SUMMER STATE OF MIND – SHORTS",
      price: 16.95,
      brand: "Tag Space | ABOUT BROTHERHOOD/New in",
     
    },
    {
      id: 40,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/10112606231/LIDER%20(1)-cr-450x672.jpg",
      name: "JDJ GRAIN TEE",
      price: 19.59,
      brand: "Tag Space | LIDER/New in",
     
    },
  ];

  // Keep original order (with a stable index) so "Recommend" / "New Items" can restore it
  const sortedItems = [...categoryItems]
    .map((item, index) => ({ ...item, __index: index }))
    .sort((a, b) => {
      switch (sortBy) {
        case "new":
          // Most recently added items first
          return b.__index - a.__index;
        case "price_desc":
          return getPriceValue(b.price) - getPriceValue(a.price);
        case "price_asc":
          return getPriceValue(a.price) - getPriceValue(b.price);
        case "discount_desc":
          return (b.discount || 0) - (a.discount || 0);
        case "discount_asc":
          return (a.discount || 0) - (b.discount || 0);
        case "recommend":
        default:
          return a.__index - b.__index;
      }
    });

  const activeSortLabel =
    SORT_OPTIONS.find((option) => option.value === sortBy)?.label || "Recommend";

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (sortMenuRef.current && !sortMenuRef.current.contains(event.target)) {
        setIsSortOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="min-h-screen bg-white flex justify-center">
      <div className="w-[1322px]">
        {/* Toolbar */}
        <div className="flex items-center justify-between px-6 py-3 border-b border-gray-100">
          <div className="flex items-center gap-3 flex-1 min-w-0">
            <h1 className="whitespace-nowrap text-[16px]">
              Clothing <span className="ml-1 text-black-000">(364 Items)</span>
            </h1>

            <button className="flex items-center h-9 px-4 border-2 border-black rounded-md bg-white hover:bg-gray-50 transition shrink-0">
              <span className="mr-2">
                <svg
                  className="w-4 h-4"
                  fill="currentColor"
                  viewBox="0 0 16 16"
                >
                  <path d="M6 10.5a.5.5 0 0 1 .5-.5h3a.5.5 0 0 1 0 1h-3a.5.5 0 0 1-.5-.5m-2-3a.5.5 0 0 1 .5-.5h7a.5.5 0 0 1 0 1h-7a.5.5 0 0 1-.5-.5m-2-3a.5.5 0 0 1 .5-.5h11a.5.5 0 0 1 0 1h-11a.5.5 0 0 1-.5-.5" />
                </svg>
              </span>
              Filter
            </button>

            {/* Category Carousel Navigation */}
            {hasCarousel && (
              <button
                type="button"
                onClick={handlePrevCategory}
                disabled={!canScrollLeft}
                aria-label="Previous categories"
                className="flex items-center justify-center h-8 w-8 text-gray-700 hover:text-black disabled:opacity-30 disabled:cursor-not-allowed transition shrink-0"
              >
                &#10094;
              </button>
            )}

            <div
              ref={scrollRef}
              className="flex items-center gap-3 overflow-x-auto scroll-smooth snap-x snap-mandatory min-w-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {categories.map((category, index) => (
                <button
                  key={`${category.name}-${index}`}
                  type="button"
                  onClick={() => setActiveCategoryIndex(index)}
                  className={`h-[35px] px-4 whitespace-nowrap rounded border transition-colors shrink-0 snap-start ${
                    activeCategoryIndex === index
                      ? "bg-black text-white border-black"
                      : "bg-transparent text-black border-gray-300 hover:bg-gray-100"
                  }`}
                >
                  {category.name} ({category.count})
                </button>
              ))}
            </div>

            {hasCarousel && (
              <button
                type="button"
                onClick={handleNextCategory}
                disabled={!canScrollRight}
                aria-label="Next categories"
                className="flex items-center justify-center h-8 w-8 text-gray-700 hover:text-black disabled:opacity-30 disabled:cursor-not-allowed transition shrink-0"
              >
                &#10095;
              </button>
            )}
          </div>

          {/* Sort Menu */}
          <div
            ref={sortMenuRef}
            className="relative ml-4"
            onMouseEnter={() => setIsSortOpen(true)}
            onMouseLeave={() => setIsSortOpen(false)}
          >
            <button
              type="button"
              onClick={() => setIsSortOpen((open) => !open)}
              aria-haspopup="true"
              aria-expanded={isSortOpen}
              className="flex items-center gap-2 h-9 px-4 bg-gray-100 border-0 rounded-md whitespace-nowrap hover:bg-gray-200 transition"
            >
              <svg
                stroke="currentColor"
                fill="currentColor"
                strokeWidth="0"
                viewBox="0 0 320 512"
                height="1em"
                width="1em"
                xmlns="http://www.w3.org/2000/svg"
                style={{ transform: "translateY(-2px)" }}
              >
                <path d="M41 288h238c21.4 0 32.1 25.9 17 41L177 448c-9.4 9.4-24.6 9.4-33.9 0L24 329c-15.1-15.1-4.4-41 17-41zm255-105L177 64c-9.4-9.4-24.6-9.4-33.9 0L24 183c-15.1 15.1-4.4 41 17 41h238c21.4 0 32.1-25.9 17-41z"></path>
              </svg>
              <span>Sort by: {activeSortLabel}</span>
            </button>

            {isSortOpen && (
              <div className="absolute right-0 top-full z-10 w-56 bg-white border border-gray-200 rounded-md shadow-lg py-1">
                {SORT_OPTIONS.map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => {
                      setSortBy(option.value);
                      setIsSortOpen(false);
                    }}
                    className={`w-full text-left px-4 py-2 text-sm whitespace-nowrap transition-colors ${
                      sortBy === option.value
                        ? "bg-gray-100 font-semibold text-black"
                        : "text-gray-700 hover:bg-gray-50"
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-6">
          {sortedItems.map((item) => (
            <ProductCard key={`${item.id}-${item.__index}`} product={item} />
          ))}
        </div>
         <div className="w-full bg-black text-white text-center py-5 text-xs tracking-widest font-bold my-6 uppercase select-none font-[Helvetica,sans-serif]">
        Shop US$40 Get Free Delivery!
      </div>
        <Footer />
      </div>
    </div>
  );
}
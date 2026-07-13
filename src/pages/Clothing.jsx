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
      <div className="relative w-full aspect-[305/406] overflow-hidden bg-gray-50">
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
          className="order-2 w-full h-[25px] -mt-1 overflow-hidden whitespace-nowrap text-ellipsis"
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

// Nav items on this page are clothing TYPES ("T-Shirts", "Shorts", "Trousers"...)
// rather than brand names, and products here don't have a dedicated "type"
// field. So matching checks (1) the product's brand, the same way Men.jsx
// does, in case a brand-style label is ever added to this nav, and (2) the
// product's name, since that's where the actual garment type lives. Labels
// are plural ("Shorts", "Jeans", "Trousers"); product names are often
// singular ("Short", "Jean", "Trouser" appears inside "Trousers" etc.), so we
// also try the label with a trailing "s" stripped.
function matchesNavSelection(item, selected) {
  const normalizedBrand = item.brand ? item.brand.split("|").pop().trim() : "";
  const label = selected.toLowerCase();
  if (normalizedBrand.toLowerCase() === label) return true;

  if (!item.name) return false;
  const name = item.name.toLowerCase();
  if (name.includes(label)) return true;

  const singularLabel = label.endsWith("s") ? label.slice(0, -1) : label;
  return name.includes(singularLabel);
}

const SIZE_OPTIONS = [
  "24", "26", "28", "29", "30", "31", "32", "34", "36",
  "40", "41", "42", "42.5", "43", "44", "45", "46",
  "Free size", "XXS", "XS", "S", "M", "L", "XL", "XXL",
];

const COLOR_OPTIONS = [
  { name: "Black", hex: "#000000" },
  { name: "Blue", hex: "#1E40FF" },
  { name: "Brown", hex: "#7B3F1D" },
  { name: "Cream", hex: "#F5EEDC" },
  { name: "Gray", hex: "#9CA3AF" },
  { name: "Green", hex: "#1F7A3F" },
  { name: "Orange", hex: "#F08A1E" },
  { name: "Pink", hex: "#EF3FA3" },
  { name: "Printed", hex: null },
  { name: "Purple", hex: "#6B1E9C" },
  { name: "Red", hex: "#DC2626" },
  { name: "White", hex: "#FFFFFF" },
  { name: "Yellow", hex: "#F5E11B" },
];

const PRICE_MIN = 6;
const PRICE_MAX = 161;

function FilterChip({ label, selected, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`min-h-[52px] w-full flex items-center justify-center text-center px-3 py-2 text-sm rounded-xl border transition-colors outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-1 ${
        selected
          ? "border-black bg-black text-white"
          : "border-gray-300 text-black hover:bg-gray-50"
      }`}
    >
      {label}
    </button>
  );
}

function FilterDrawer({ isOpen, onClose, sortBy, setSortBy }) {
  const [selectedSizes, setSelectedSizes] = useState([]);
  const [selectedColors, setSelectedColors] = useState([]);
  const [priceRange, setPriceRange] = useState([PRICE_MIN, PRICE_MAX]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleEscape = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [isOpen, onClose]);

  const toggleValue = (list, setList, value) => {
    setList(
      list.includes(value) ? list.filter((v) => v !== value) : [...list, value]
    );
  };

  const handleClear = () => {
    setSortBy("recommend");
    setSelectedSizes([]);
    setSelectedColors([]);
    setPriceRange([PRICE_MIN, PRICE_MAX]);
  };

  const handleMinChange = (e) => {
    const value = Math.min(Number(e.target.value), priceRange[1] - 1);
    setPriceRange([value, priceRange[1]]);
  };

  const handleMaxChange = (e) => {
    const value = Math.max(Number(e.target.value), priceRange[0] + 1);
    setPriceRange([priceRange[0], value]);
  };

  const minPercent =
    ((priceRange[0] - PRICE_MIN) / (PRICE_MAX - PRICE_MIN)) * 100;
  const maxPercent =
    ((priceRange[1] - PRICE_MIN) / (PRICE_MAX - PRICE_MIN)) * 100;

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={onClose}
        className={`fixed inset-0 bg-black/50 z-40 transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      />

      {/* Drawer Panel */}
      <div
        className={`fixed top-0 right-0 h-full w-full sm:w-[500px] bg-white z-50 flex flex-col shadow-xl transition-transform duration-300 ease-in-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
        role="dialog"
        aria-modal="true"
        aria-label="Filter"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100 shrink-0">
          <h2 className="text-2xl font-bold">Filter</h2>
          <button type="button" onClick={onClose} aria-label="Close filter">
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              viewBox="0 0 24 24"
            >
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {/* Sort By */}
          <div className="mb-8">
            <h3 className="text-xl font-bold mb-4">Sort by</h3>
            <div className="flex flex-col gap-3">
              {SORT_OPTIONS.map((option) => (
                <label
                  key={option.value}
                  className="flex items-center gap-3 cursor-pointer text-[15px]"
                >
                  <input
                    type="radio"
                    name="drawer-sort"
                    checked={sortBy === option.value}
                    onChange={() => setSortBy(option.value)}
                    className="w-4 h-4 accent-black"
                  />
                  {option.label}
                </label>
              ))}
            </div>
          </div>

          {/* Price Range */}
          <div className="mb-8">
            <h3 className="text-xl font-bold mb-4">Price Range</h3>
            <p className="text-center font-semibold mb-4">
              {priceRange[0]}$ - {priceRange[1]}$
            </p>
            <div className="relative h-6 flex items-center">
              <div className="absolute left-0 right-0 h-1 bg-gray-200 rounded-full" />
              <div
                className="absolute h-1 bg-gray-500 rounded-full"
                style={{ left: `${minPercent}%`, right: `${100 - maxPercent}%` }}
              />
              <input
                type="range"
                min={PRICE_MIN}
                max={PRICE_MAX}
                value={priceRange[0]}
                onChange={handleMinChange}
                className="absolute w-full appearance-none bg-transparent pointer-events-none [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:border [&::-webkit-slider-thumb]:border-gray-500 [&::-webkit-slider-thumb]:shadow [&::-moz-range-thumb]:pointer-events-auto [&::-moz-range-thumb]:w-5 [&::-moz-range-thumb]:h-5 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-white [&::-moz-range-thumb]:border [&::-moz-range-thumb]:border-gray-500"
              />
              <input
                type="range"
                min={PRICE_MIN}
                max={PRICE_MAX}
                value={priceRange[1]}
                onChange={handleMaxChange}
                className="absolute w-full appearance-none bg-transparent pointer-events-none [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:border [&::-webkit-slider-thumb]:border-gray-500 [&::-webkit-slider-thumb]:shadow [&::-moz-range-thumb]:pointer-events-auto [&::-moz-range-thumb]:w-5 [&::-moz-range-thumb]:h-5 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-white [&::-moz-range-thumb]:border [&::-moz-range-thumb]:border-gray-500"
              />
            </div>
            <div className="flex justify-between text-sm text-gray-500 mt-2">
              <span>{PRICE_MIN}$</span>
              <span>{PRICE_MAX}$</span>
            </div>
          </div>

          {/* Size */}
          <div className="mb-8">
            <h3 className="text-xl font-bold mb-4">Size</h3>
            <div className="grid grid-cols-3 gap-2">
              {SIZE_OPTIONS.map((size) => (
                <FilterChip
                  key={size}
                  label={size}
                  selected={selectedSizes.includes(size)}
                  onClick={() => toggleValue(selectedSizes, setSelectedSizes, size)}
                />
              ))}
            </div>
          </div>

          {/* Color */}
          <div className="mb-2">
            <h3 className="text-xl font-bold mb-4">Color</h3>
            <div className="grid grid-cols-3 gap-2">
              {COLOR_OPTIONS.map((color) => (
                <button
                  key={color.name}
                  type="button"
                  onClick={() =>
                    toggleValue(selectedColors, setSelectedColors, color.name)
                  }
                  className={`min-h-[52px] w-full flex items-center justify-center gap-2 px-3 py-2 text-sm rounded-xl border transition-colors outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-1 ${
                    selectedColors.includes(color.name)
                      ? "border-black bg-black text-white"
                      : "border-gray-300 text-black hover:bg-gray-50"
                  }`}
                >
                  {color.hex && (
                    <span
                      className="w-3.5 h-3.5 rounded-sm border border-gray-300 shrink-0"
                      style={{ backgroundColor: color.hex }}
                    />
                  )}
                  {color.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center gap-3 px-6 py-4 border-t border-gray-100 shrink-0">
          <button
            type="button"
            onClick={handleClear}
            className="flex-1 h-12 rounded-md bg-gray-100 text-black font-medium hover:bg-gray-200 transition"
          >
            Clear
          </button>
          <button
            type="button"
            onClick={onClose}
            className="flex-1 h-12 rounded-md bg-black text-white font-medium uppercase tracking-wide hover:bg-gray-900 transition"
          >
            Apply
          </button>
        </div>
      </div>
    </>
  );
}

export default function Clothing() {
  // activeCategory is an ARRAY of selected nav labels (multi-select, same as
  // Men.jsx). Empty array = nothing selected = show everything.
  const [activeCategory, setActiveCategory] = useState([]);
  const [, setStartIndex] = useState(0);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);
  const [sortBy, setSortBy] = useState("recommend");
  const [isSortOpen, setIsSortOpen] = useState(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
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

  const handleCategoryClick = (name) => {
    setActiveCategory((prev) =>
      prev.includes(name) ? prev.filter((n) => n !== name) : [...prev, name]
    );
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

  // activeCategory (array) drives multi-select nav filtering, same pipeline
  // as Men.jsx. No labels selected => show everything. One or more selected
  // => show the union of matching products. Labels with zero matches in this
  // limited dataset correctly produce an empty grid rather than an error.
  const navFilteredItems =
    activeCategory.length === 0
      ? categoryItems
      : categoryItems.filter((item) =>
          activeCategory.some((selected) => matchesNavSelection(item, selected))
        );

  // Keep original order (with a stable index) so "Recommend" / "New Items" can restore it
  const sortedItems = [...navFilteredItems]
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
      <div className="w-full max-w-[1322px]">
        {/* Toolbar */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3 px-4 sm:px-6 py-3 border-b border-gray-100">
                  {/* Left Section */}
                  <div className="flex items-center gap-2 sm:gap-3 flex-1 min-w-0 overflow-hidden">
                    <h1 className="whitespace-nowrap text-[16px] shrink-0">
                      New In <span className="ml-1 text-black">(40 Items)</span>
                    </h1>
        
                    <button
                      type="button"
                      onClick={() => setIsFilterOpen(true)}
                      className="flex items-center h-11 lg:h-9 px-4 border-2 border-black rounded-md bg-white hover:bg-gray-50 transition shrink-0"
                    >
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
        
                    {hasCarousel && (
                      <button
                        type="button"
                        onClick={handlePrevCategory}
                        disabled={!canScrollLeft}
                        aria-label="Previous brands"
                        className="hidden md:flex items-center justify-center h-8 w-8 text-gray-700 hover:text-black disabled:opacity-30 disabled:cursor-not-allowed transition shrink-0"
                      >
                        &#10094;
                      </button>
                    )}
        
                    <div
                      ref={scrollRef}
                      className="flex flex-1 min-w-0 items-center gap-3 overflow-x-auto scroll-smooth snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                      style={{ WebkitOverflowScrolling: "touch" }}
                    >
                      {categories.map((category) => (
                        <button
                          key={category.name}
                          type="button"
                          onClick={() => handleCategoryClick(category.name)}
                          className={`h-[35px] px-4 whitespace-nowrap rounded border transition-colors shrink-0 snap-start ${
                            activeCategory.includes(category.name)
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
                        aria-label="Next brands"
                        className="hidden md:flex items-center justify-center h-8 w-8 text-gray-700 hover:text-black disabled:opacity-30 disabled:cursor-not-allowed transition shrink-0"
                      >
                        &#10095;
                      </button>
                    )}
                  </div>
        
                  {/* Right Section */}
                  <div
                    ref={sortMenuRef}
                    className="relative w-full lg:w-auto"
                    onMouseEnter={() => setIsSortOpen(true)}
                    onMouseLeave={() => setIsSortOpen(false)}
                  >
                    <button
                      type="button"
                      onClick={() => setIsSortOpen((open) => !open)}
                      aria-haspopup="true"
                      aria-expanded={isSortOpen}
                      className="flex w-full lg:w-auto lg:min-w-[190px] justify-center lg:justify-start items-center gap-2 h-11 lg:h-9 px-4 bg-gray-100 rounded-md hover:bg-gray-200 transition whitespace-nowrap"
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
                        <path d="M41 288h238c21.4 0 32.1 25.9 17 41L177 448c-9.4 9.4-24.6 9.4-33.9 0L24 329c-15.1-15.1-4.4-41 17-41zm255-105L177 64c-9.4-9.4-24.6-9.4-33.9 0L24 183c-15.1 15.1-4.4 41 17 41h238c21.4 0 32.1-25.9 17-41z" />
                      </svg>
        
                      <span>Sort by: {activeSortLabel}</span>
                    </button>
        
                    {isSortOpen && (
                      <div className="absolute right-0 top-full z-10 mt-1 w-full lg:w-56 bg-white border border-gray-200 rounded-md shadow-lg py-1">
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
        
                {/* 4-Image Grid Responsive Rule Set */}
                <style>{`
                  .men-product-grid {
                    display: grid;
                    width: 100%;
                    box-sizing: border-box;
                    grid-template-columns: repeat(2, minmax(0, 1fr));
                    gap: 1rem;
                    padding: 1rem;
                  }
                  @media (min-width: 768px) {
                    .men-product-grid {
                      grid-template-columns: repeat(4, minmax(0, 1fr));
                      gap: 1.5rem;
                      padding: 1.5rem;
                    }
                  }
                  @media (min-width: 1280px) {
                    .men-product-grid {
                      grid-template-columns: repeat(4, minmax(0, 1fr));
                      gap: 1.75rem;
                      padding: 1.5rem 0.5rem;
                    }
                  }
                `}</style>
                <div className="men-product-grid">
                  {sortedItems.map((item) => (
                    <ProductCard key={`${item.id}-${item.__index}`} product={item} />
                  ))}
                </div>
                <div className="w-full bg-black text-white text-center py-5 text-xs tracking-widest font-bold my-6 uppercase select-none font-[Helvetica,sans-serif]">
                  Shop US$40 Get Free Delivery!
                </div>
                <Footer />
              </div>
        
              <FilterDrawer
                isOpen={isFilterOpen}
                onClose={() => setIsFilterOpen(false)}
                sortBy={sortBy}
                setSortBy={setSortBy}
              />
            </div>
          );
        }
        
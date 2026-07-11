import { useState, useRef, useEffect } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Footer from "../components/Footer";

// Product Card Component - Styled like friend's code
function CategoryCard({ product }) {
  const { id, image, name, price, originalPrice, discount, brand, colors } = product || {};
  const hasDiscount = discount && discount > 0;

  return (
    <div className="overflow-hidden flex flex-col w-full bg-white">
      {/* Product Image Wrapper - Made responsive */}
      <div className="relative w-full aspect-[305/406] overflow-hidden bg-gray-50 cursor-pointer">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-300 cursor-pointer"
        />

        {hasDiscount && (
          <div className="absolute top-2 left-2 bg-[#da292e] text-white px-2 py-1 rounded text-sm md:text-base">
            -{discount}%
          </div>
        )}

        {/* Rotated Brand Tag - Made responsive with better positioning */}
        <div
          className="absolute right-2 md:right-5 bottom-2 md:bottom-5 flex items-end select-none"
          style={{
            writingMode: 'vertical-rl',
            transform: 'rotate(180deg)'
          }}
        >
          <span className="text-xs md:text-base font-normal tracking-widest text-black whitespace-nowrap">
            {brand || "ZANDO"}
          </span>
        </div>
      </div>

      {/* Product Details Section */}
      <div className="py-2 px-1 flex flex-col gap-1">
        {/* Price and Heart Layout */}
        <div className="flex items-center justify-between order-1">
          <div className="flex items-center gap-2 flex-wrap">
            <span
              className={`
              font-[Helvetica,sans-serif]
              text-sm md:text-[17px]
              font-[700]
              font-semibold
              leading-[26.7155px]
              tracking-[-0.2px]
              not-italic
              ${hasDiscount ? "text-[#DA292E]" : "text-[#212121]"}
              `}
            >
              ${typeof price === 'number' ? price.toFixed(2) : price}
            </span>
            {originalPrice && (
              <span className="text-xs md:text-[17px] text-gray-600 line-through">
                ${typeof originalPrice === 'number' ? originalPrice.toFixed(2) : originalPrice}
              </span>
            )}
          </div>
          <button className="cursor-pointer">
            <span
              className="material-symbols-outlined text-base md:text-lg leading-none"
              style={{ color: "rgba(0, 0, 0, 0.85)" }}
            >
              favorite
            </span>
          </button>
        </div>

        {/* Product Title */}
        <p
          className="order-2 w-full max-w-[295px] h-6 overflow-hidden whitespace-nowrap text-ellipsis text-sm md:text-[16px]"
          style={{
            fontFamily: "Helvetica, sans-serif",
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
          <div className="flex items-center gap-1.5 mt-1 order-3 flex-wrap">
            {colors.map((color, index) => (
              <span
                key={index}
                className="w-3 h-3 md:w-3.5 md:h-3.5 border border-gray-300 inline-block shadow-sm"
                style={{ backgroundColor: color }}
              />
            ))}
            {id === 1 && (
              <span className="text-xs md:text-[15px] text-gray-500 font-normal leading-none pl-0.5 select-none">
                +
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default function BathEssential() {
  const scrollRef = useRef(null);

  // State Management
  const [selectedCategories, setSelectedCategories] = useState([]); // For category buttons (AFFECTS OUTSIDE)
  const [filterCategories, setFilterCategories] = useState([]); // For filter drawer selections (UI ONLY)
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [isSortOpen, setIsSortOpen] = useState(false);
  const [sortOption, setSortOption] = useState("Discount (High First)");
  const [filterSortOption, setFilterSortOption] = useState("Discount (High First)"); // Separate state for filter drawer
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(15);
  const [isNavVisible, setIsNavVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  
  // State for size, color, and brand toggles inside the Drawer (UI ONLY)
  const [selectedOptions, setSelectedOptions] = useState({
    sizes: [],
    colors: [],
    brand: false // Toggle for ZANDO HOME (72) box
  });

  const minLimit = 0;
  const maxLimit = 15;

  // Your product data with updated images and modified prices/discounts
  const categoryItems = [
    {
      "id": 1,
      "image": "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-07/11512512165/1%20(6)-cr-450x672.jpg",
      "name": "Cozy Soft Plush Fleece Towe",
      "price": 6.25,
      "discount": 0,
      "brand": "ZANDO HOME",
      "productType": "Towels"
    },
    {
      "id": 2,
      "image": "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-07/11522603001/1%20(8)-cr-450x672.jpg",
      "name": "Premium Grid Pattern Cotton Towels (One T...",
      "price": 22.75,
      "discount": 0,
      "brand": "ZANDO HOME",
      "productType": "Accessories"
    },
    {
      "id": 3,
      "image": "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-07/11522603002/1%20(9)-cr-450x672.jpg",
      "name": "Premium Monogram Cotton Bath Towels",
      "price": 19.25,
      "originalPrice": 11.49,
      "discount": 58,
      "brand": "ZANDO HOME",
      "productType": "Towels"
    },
    {
      "id": 4,
      "image": "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-07/11522604001/1%20(10)-cr-450x672.jpg",
      "name": "Soft Absorbent Cotton Bath Towels (One...",
      "price": 13.49,
      "originalPrice": 16.49,
      "discount": 18,
      "brand": "ZANDO HOME",
      "colors": ["#4CAF50", "#9B59B6", "#FFB6C1", "#D2B48C"],
      "productType": "Accessories"
    },
    {
      "id": 5,
      "image": "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-07/11522604009/1%20(11)-cr-450x672.jpg",
      "name": "Soft Absorbent Cotton Bath Towels (One...",
      "price": 13.75,
      "originalPrice": 10.50,
      "discount": 28,
      "brand": "ZANDO HOME",
      "productType": "Towels"
    },
    {
      "id": 6,
      "image": "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/11522604008/6-cr-450x672.jpg",
      "name": "Embroidered Crest Cotton Face Towel (...",
      "price": 22.50,
      "originalPrice": 16.49,
      "discount": 25,
      "brand": "ZANDO HOME",
      "productType": "Accessories"
    },
    {
      "id": 7,
      "image": "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/1522503844/1.%20(127)-cr-450x672.png",
      "name": "Striped Plush Bath Towel Face Cloth (...",
      "price": 30.75,
      "originalPrice": 15.25,
      "discount": 18,
      "brand": "ZANDO HOME",
      "productType": "Towels"
    },
    {
      "id": 8,
      "image": "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/1522503843/42.-cr-450x672.png",
      "name": "Plush Microfiber Bath Towel Fabric (One...",
      "price": 25.49,
      "originalPrice": 30.49,
      "discount": 16,
      "brand": "ZANDO HOME",
      "productType": "Accessories"
    },
    {
      "id": 9,
      "image": "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/1522503842/1.%20(126)-cr-450x672.png",
      "name": "Microfiber Cleaning Cloth Wash Towel (...",
      "price": 35.75,
      "originalPrice": 40.49,
      "discount": 12,
      "brand": "ZANDO HOME",
      "productType": "Towels"
    },
    {
      "id": 10,
      "image": "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/11512604221/2.%20(73)-cr-450x672.png",
      "name": "Toothbrush With Cases (One Toothbrush)",
      "price": 9.49,
      "discount": 0,
      "brand": "ZANDO HOME",
      "productType": "Accessories"
    },
    {
      "id": 11,
      "image": "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/11512604222/1.%20(86)-cr-450x672.png",
      "name": "Soft Bristle Manual Toothbrush Pack​ (O...",
      "price": 15.49,
      "originalPrice": 19.49,
      "discount": 20,
      "brand": "ZANDO HOME",
      "colors": ["#FF6B6B", "#4ECDC4", "#45B7D1", "#96CEB4", "#FFEAA7"],
      "productType": "Towels"
    },
    {
      "id": 12,
      "image": "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/11512604259/2.%20(30)-cr-450x672.png",
      "name": "Toothbrush Set (One Box)",
      "price": 12.49,
      "originalPrice": 15.49,
      "discount": 19,
      "brand": "ZANDO HOME",
      "colors": ["#FF6B6B", "#4ECDC4", "#45B7D1"],
      "productType": "Accessories"
    },
    {
      "id": 13,
      "image": "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/11512604224/1.%20(62)-cr-450x672.png",
      "name": "Minimalist Manual Toothbrush Set (1 box)",
      "price": 20.49,
      "discount": 0,
      "brand": "ZANDO HOME",
      "colors": ["pink", "black"],
      "productType": "Towels"
    },
    {
      "id": 14,
      "image": "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/11512604260/1.%20(58)-cr-450x672.png",
      "name": "Minimalist Manual Toothbrush (One Box)",
      "price": 10.49,
      "discount": 0,
      "brand": "ZANDO HOME",
      "productType": "Accessories"
    },
    {
      "id": 15,
      "image": "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/11512604223/1.%20(56)-cr-450x672.png",
      "name": "Minimalist Manual Toothbrush (one Box)",
      "price": 16.49,
      "originalPrice": 20.49,
      "discount": 19,
      "brand": "ZANDO HOME",
      "colors": ["pink", "black"],
      "productType": "Towels"
    },
    {
      "id": 16,
      "image": "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/11512604283/2.%20(46)-cr-450x672.png",
      "name": "Waterproof Bathroom Shower Curtain",
      "price": 28.49,
      "originalPrice": 35.49,
      "discount": 19,
      "brand": "ZANDO HOME",
      "colors": ["#FF6B6B", "#4ECDC4", "#45B7D1", "#96CEB4", "#FFEAA7"],
      "productType": "Accessories"
    },
    {
      "id": 17,
      "image": "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/11512604232/1.%20(49)-cr-450x672.png",
      "name": "Ceramic Ribbed Bathroom Set",
      "price": 17.49,
      "originalPrice": 23.49,
      "discount": 25,
      "brand": "ZANDO HOME",
      "colors": ["pink", "black"],
      "productType": "Towels"
    },
    {
      "id": 18,
      "image": "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/11512604235/1.%20(48)-cr-450x672.png",
      "name": "Ceramic Ribbed Bathroom Set",
      "price": 19.49,
      "discount": 0,
      "brand": "ZANDO HOME",
      "colors": ["pink", "black"],
      "productType": "Accessories"
    },
    {
      "id": 19,
      "image": "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/11512604233/5.%20(6)-cr-450x672.png",
      "name": "Ceramic Bathroom Set",
      "price": 24.49,
      "originalPrice": 29.49,
      "discount": 16,
      "brand": "ZANDO HOME",
      "colors": ["pink", "black"],
      "productType": "Towels"
    },
    {
      "id": 20,
      "image": "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/11512604236/2.%20(34)-cr-450x672.png",
      "name": "Ceramic Bathroom Set",
      "price": 12.25,
      "originalPrice": 14.25,
      "discount": 14,
      "brand": "ZANDO HOME",
      "colors": ["#FF6B6B", "#4ECDC4", "#45B7D1", "#96CEB4", "#FFEAA7"],
      "productType": "Accessories"
    },
    {
      "id": 21,
      "image": "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/11512604234/1.%20(39)-cr-450x672.png",
      "name": "Ceramic Bathroom Set",
      "price": 13.49,
      "originalPrice": 16.49,
      "discount": 18,
      "brand": "ZANDO HOME",
      "colors": ["#FF6B6B", "#4ECDC4", "#45B7D1", "#96CEB4", "#FFEAA7"],
      "productType": "Towels"
    },
    {
      "id": 22,
      "image": "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/11512604231/4.%20(5)-cr-450x672.png",
      "name": "Ceramic Bathroom Set",
      "price": 32.49,
      "originalPrice": 40.49,
      "discount": 19,
      "brand": "ZANDO HOME",
      "colors": ["#FF6B6B", "#4ECDC4", "#45B7D1", "#96CEB4", "#FFEAA7"],
      "productType": "Accessories"
    },
    {
      "id": 23,
      "image": "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/1522505993/image_2026-05-24_17-07-17-cr-450x672.jpg",
      "name": "Cotton Bath Towel (One Towel)",
      "price": 26.49,
      "originalPrice": 30.49,
      "discount": 12,
      "brand": "ZANDO HOME",
      "colors": ["#FF6B6B", "#4ECDC4", "#45B7D1", "#96CEB4", "#FFEAA7"],
      "productType": "Towels"
    },
    {
      "id": 24,
      "image": "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/1522505997/image_2026-05-24_17-40-01-cr-450x672.jpg",
      "name": "Jacquard Cotton Bath Towel (One Towel)",
      "price": 15.49,
      "originalPrice": 18.49,
      "discount": 16,
      "brand": "ZANDO HOME",
      "colors": ["#FF6B6B", "#4ECDC4", "#45B7D1", "#96CEB4", "#FFEAA7"],
      "productType": "Accessories"
    },
    {
      "id": 25,
      "image": "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/1522505991/image_2026-05-24_16-54-34-cr-450x672.jpg",
      "name": "Cotton Bath Towel (One Towel)",
      "price": 7.49,
      "discount": 0,
      "brand": "ZANDO HOME",
      "colors": ["pink", "black"],
      "productType": "Towels"
    },
    {
      "id": 26,
      "image": "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/1522505996/image_2026-05-24_17-22-32-cr-450x672.jpg",
      "name": "Cotton Bath Towel (One Towel)",
      "price": 33.49,
      "originalPrice": 40.49,
      "discount": 17,
      "brand": "ZANDO HOME",
      "colors": ["#FF6B6B", "#4ECDC4", "#45B7D1", "#96CEB4", "#FFEAA7"],
      "productType": "Accessories"
    },
    {
      "id": 27,
      "image": "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/1522503832/1.%20(27)-cr-450x672.png",
      "name": "Bath Towel (One Towel)",
      "price": 23.49,
      "originalPrice": 27.49,
      "discount": 14,
      "brand": "ZANDO HOME",
      "colors": ["#FF6B6B", "#4ECDC4", "#45B7D1"],
      "productType": "Towels"
    },
    {
      "id": 28,
      "image": "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/11512603044/image_2026-05-23_12-44-52-cr-450x672.jpg",
      "name": "Body Scrubber",
      "price": 8.49,
      "discount": 0,
      "brand": "ZANDO HOME",
      "colors": ["pink", "black"],
      "productType": "Accessories"
    },
    {
      "id": 29,
      "image": "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/11512603049/image_2026-05-23_12-40-02-cr-450x672.jpg",
      "name": "Body Scrubber",
      "price": 14.49,
      "originalPrice": 17.49,
      "discount": 17,
      "brand": "ZANDO HOME",
      "colors": ["#FF6B6B", "#4ECDC4", "#45B7D1"],
      "productType": "Towels"
    },
    {
      "id": 30,
      "image": "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/11512603045/a07ca465-c164-4abc-9cf3-8ce2aaa2179b-cr-450x672.jpg",
      "name": "Body Scrubber",
      "price": 11.49,
      "discount": 0,
      "brand": "ZANDO HOME",
      "colors": ["#FF6B6B", "#4ECDC4", "#45B7D1"],
      "productType": "Accessories"
    },
    {
      "id": 31,
      "image": "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/11512603047/2de0b4b7-4269-47c0-a240-0895955e8ad7-cr-450x672.jpg",
      "name": "Body Scrubber",
      "price": 10.49,
      "discount": 0,
      "brand": "ZANDO HOME",
      "colors": ["pink", "black"],
      "productType": "Towels"
    },
    {
      "id": 32,
      "image": "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/11512603046/5366b7f7-2f7b-420b-88fb-75575aa79995-cr-450x672.jpg",
      "name": "Body Scrubber",
      "price": 12.49,
      "discount": 0,
      "brand": "ZANDO HOME",
      "colors": ["pink", "black"],
      "productType": "Accessories"
    },
    {
      "id": 33,
      "image": "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/11512603050/image_2026-05-23_15-48-47-cr-450x672.jpg",
      "name": "Body Scrubber (One Scrubber)",
      "price": 28.49,
      "originalPrice": 35.49,
      "discount": 19,
      "brand": "ZANDO HOME",
      "colors": ["pink", "black"],
      "productType": "Towels"
    },
    {
      "id": 34,
      "image": "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/11512603051/9fe5acaa-8e20-42d3-83f8-43e7f885195f-cr-450x672.jpg",
      "name": "Body Scrubber",
      "price": 9.49,
      "discount": 0,
      "brand": "ZANDO HOME",
      "colors": ["#FF6B6B", "#4ECDC4", "#45B7D1", "#96CEB4", "#FFEAA7"],
      "productType": "Accessories"
    },
    {
      "id": 35,
      "image": "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/11512603052/0b5af6ad-5467-4a0d-9f2c-fb3d9235b33e-cr-450x672.jpg",
      "name": "Body Scrubber (One Scrubber)",
      "price": 20.49,
      "originalPrice": 25.49,
      "discount": 19,
      "brand": "ZANDO HOME",
      "colors": ["pink", "black"],
      "productType": "Towels"
    },
    {
      "id": 36,
      "image": "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/11512603054/ab42e2ee-9a8a-4b82-9635-0a2e4903b553-cr-450x672.jpg",
      "name": "Body Scrubber (One Scrubber)",
      "price": 29.49,
      "originalPrice": 35.49,
      "discount": 16,
      "brand": "ZANDO HOME",
      "colors": ["#FF6B6B", "#4ECDC4", "#45B7D1", "#96CEB4", "#FFEAA7"],
      "productType": "Accessories"
    },
    {
      "id": 37,
      "image": "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-05/11512603055/image_2026-05-24_10-40-28-cr-450x672.jpg",
      "name": "Bathroom Tray",
      "price": 17.49,
      "originalPrice": 20.49,
      "discount": 14,
      "brand": "ZANDO HOME",
      "colors": ["pink", "black"],
      "productType": "Towels"
    },
    {
      "id": 38,
      "image": "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/11512603020/image_2026-05-24_11-21-11-cr-450x672.jpg",
      "name": "Wall-Mounted Hair Dryer Holder",
      "price": 34.49,
      "originalPrice": 40.49,
      "discount": 14,
      "brand": "ZANDO HOME",
      "colors": ["#FF6B6B", "#4ECDC4", "#45B7D1"],
      "productType": "Accessories"
    },
    {
      "id": 39,
      "image": "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/11512603053/image_2026-05-24_12-10-38-cr-450x672.jpg",
      "name": "Wall-Mounted Storage Cup",
      "price": 18.49,
      "originalPrice": 23.49,
      "discount": 21,
      "brand": "ZANDO HOME",
      "colors": ["pink", "black"],
      "productType": "Towels"
    },
    {
      "id": 40,
      "image": "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-03/1532510047/ZHB1150003-cr-450x672.png",
      "name": "Bath Towel (One Towel)",
      "price": 27.49,
      "originalPrice": 32.49,
      "discount": 15,
      "brand": "ZANDO HOME",
      "colors": ["pink", "black"],
      "productType": "Accessories"
    },
  ];

  const sortOptions = [
    "Recommend",
    "New items",
    "Price (High First)",
    "Price (Low First)",
    "Discount (High First)",
    "Discount (Low First)"
  ];

  // Helper to get count of products by type
  const getProductCountByType = (type) => {
    return categoryItems.filter(product => product.productType === type).length;
  };

  // Define 2 main categories with dynamic counts - ONLY Towels and Accessories
  const categories = [
    `Towels (${getProductCountByType("Towels")})`,
    `Accessories (${getProductCountByType("Accessories")})`
  ];

  // Helper to extract product type from category string
  const getProductTypeFromCategory = (catString) => {
    if (!catString) return "";
    return catString.split(" (")[0].trim();
  };

  // Clean price value
  const cleanPriceValue = (price) => {
    if (typeof price === 'number') return price;
    if (typeof price === 'string') {
      const cleanNum = price.replace(/[^\d.]/g, "");
      return parseFloat(cleanNum) || 0;
    }
    return 0;
  };

  // Toggle category selection (for the buttons above - AFFECTS OUTSIDE)
  const handleCategoryClick = (cat) => {
    if (selectedCategories.includes(cat)) {
      setSelectedCategories(selectedCategories.filter((item) => item !== cat));
    } else {
      setSelectedCategories([...selectedCategories, cat]);
    }
  };

  // Toggle filter selection (for the filter drawer - UI ONLY)
  const handleFilterToggle = (cat) => {
    if (filterCategories.includes(cat)) {
      setFilterCategories(filterCategories.filter((item) => item !== cat));
    } else {
      setFilterCategories([...filterCategories, cat]);
    }
  };

  // Toggle Size Selection (UI ONLY)
  const toggleSize = (size) => {
    setSelectedOptions(prev => {
      if (prev.sizes.includes(size)) {
        return { ...prev, sizes: prev.sizes.filter(s => s !== size) };
      } else {
        return { ...prev, sizes: [...prev.sizes, size] };
      }
    });
  };

  // Toggle Color Selection (UI ONLY)
  const toggleColor = (colorName) => {
    setSelectedOptions(prev => {
      if (prev.colors.includes(colorName)) {
        return { ...prev, colors: prev.colors.filter(c => c !== colorName) };
      } else {
        return { ...prev, colors: [...prev.colors, colorName] };
      }
    });
  };

  // Toggle Brand Box (UI ONLY)
  const toggleBrand = () => {
    setSelectedOptions(prev => ({
      ...prev,
      brand: !prev.brand
    }));
  };

  // Filter by selected categories (Only for Top Buttons)
  const matchesFilter = (product) => {
    // Only use selectedCategories (top buttons) for actual filtering
    // filterCategories is strictly UI only
    if (selectedCategories.length === 0) return true;
    const productType = product.productType || "";
    return selectedCategories.some((cat) => {
      const targetType = getProductTypeFromCategory(cat);
      return productType === targetType;
    });
  };

  // Apply sorting based on selected option (for outside)
  const applySorting = (items) => {
    const sortedItems = [...items];
    
    switch(sortOption) {
      case "Recommend":
        return sortedItems.sort((a, b) => a.id - b.id);
      case "New items":
        return sortedItems.sort((a, b) => b.id - a.id);
      case "Price (High First)":
        return sortedItems.sort((a, b) => cleanPriceValue(b.price) - cleanPriceValue(a.price));
      case "Price (Low First)":
        return sortedItems.sort((a, b) => cleanPriceValue(a.price) - cleanPriceValue(b.price));
      case "Discount (High First)":
        return sortedItems.sort((a, b) => (b.discount || 0) - (a.discount || 0));
      case "Discount (Low First)":
        return sortedItems.sort((a, b) => (a.discount || 0) - (b.discount || 0));
      default:
        return sortedItems;
    }
  };

  // Apply all filters and sorting for outside
  const filteredItems = applySorting(
    categoryItems.filter(product => matchesFilter(product))
  );

  // Count only filter drawer selections (not category buttons)
  const filterCount = filterCategories.length;

  // Handle scroll visibility
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Hide when scrolling down, show when scrolling up
      if (currentScrollY > lastScrollY && currentScrollY > 50) {
        setIsNavVisible(false);
      } else {
        setIsNavVisible(true);
      }
      
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  // PREVENT BACKGROUND SCROLLING WHEN DRAWER IS OPEN
  useEffect(() => {
    if (isFilterOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isFilterOpen]);

  // Color Data mapped for easy toggling - RED REMOVED - All square (no border radius)
  const colorItems = [
    { name: 'Black', color: 'bg-black', border: 'border-gray-300' },
    { name: 'Blue', color: 'bg-blue-600', border: 'border-gray-300' },
    { name: 'Brown', color: 'bg-[#a52a2a]', border: 'border-gray-300' },
    { name: 'Cream', color: 'bg-[#FFFAF0]', border: 'border border-gray-400' },
    { name: 'Gray', color: 'bg-gray-400', border: 'border-gray-300' },
    { name: 'Green', color: 'bg-green-700', border: 'border-gray-300' },
    { name: 'Orange', color: 'bg-[#ffa500]', border: 'border-gray-300' },
    { name: 'Pink', color: 'bg-[#ff00ff]', border: 'border-gray-300' },
    { name: 'Printed', color: null, border: null },
    { name: 'Purple', color: 'bg-purple-700', border: 'border-gray-300' },
    { name: 'White', color: 'bg-[#FFFFFF]', border: 'border border-gray-400' },
    { name: 'Yellow', color: 'bg-yellow-300', border: 'border-gray-300' },
  ];
  
  // Size items mapped for easy toggling - ONLY "Free size" per updated design
  const sizeItems = ['Free size'];

  return (
    <>
      {/* Filter and Category Slider Navigation - Made responsive */}
      <div 
        className={`w-full bg-white sticky top-0 z-10 transition-transform duration-300 ${
          isNavVisible ? 'translate-y-0' : '-translate-y-full'
        }`}
      >
        <div className="max-w-7xl mx-auto flex flex-wrap items-center gap-2 md:gap-3 py-3 md:py-4 px-3 sm:px-6 font-['Helvetica',sans-serif] text-sm md:text-[16px] font-normal leading-[25.144px] tracking-normal normal-case text-[#211e1e]">

          <span className="hidden md:block whitespace-nowrap leading-[25.144px] tracking-normal normal-case">
            Home & Living ({filteredItems.length} Items)
          </span>

          {/* Filter Trigger Button - Responsive */}
          <button
            onClick={() => setIsFilterOpen(true)}
            className="flex items-center justify-center gap-1.5 h-[36px] md:h-[40px] px-3 md:px-4 border-2 rounded-[4px] bg-white transition-colors select-none cursor-pointer flex-shrink-0"
          >
            <svg width="14" height="10" viewBox="0 0 16 12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="text-black">
              <line x1="1" y1="2" x2="15" y2="2" />
              <line x1="3.5" y1="6" x2="12.5" y2="6" />
              <line x1="6" y1="10" x2="10" y2="10" />
            </svg>
            <span className="text-sm md:text-[16px] font-medium text-black leading-[25.144px]">
              Filter
            </span>
            {filterCount > 0 && (
              <span className="bg-black text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {filterCount}
              </span>
            )}
          </button>

          {/* Products categories horizontal scroll - ONLY Towels and Accessories */}
          <div className="flex flex-1 items-center overflow-hidden min-w-[200px]">
            <div 
              ref={scrollRef} 
              className="flex items-center gap-1 md:gap-2 flex-1 overflow-x-auto scroll-smooth px-1" 
              style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
            >
              {categories.map((cat) => {
                const isSelected = selectedCategories.includes(cat);
                return (
                  <button
                    key={cat}
                    onClick={() => handleCategoryClick(cat)}
                    className={`flex items-center justify-center h-9 md:h-11 px-3 md:px-4 whitespace-nowrap rounded-md text-xs md:text-[16px] font-normal leading-[25.144px] tracking-normal normal-case transition-all flex-shrink-0 border cursor-pointer
                      ${isSelected
                        ? "bg-black text-white border-black"
                        : "border-gray-200 bg-white text-black hover:border-black hover:bg-gray-50"
                      }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Sort By Trigger Button Area - Updated with hover dropdown - NO GAP, FULL WIDTH, SQUARE, NO LINES */}
          <div className="relative flex-shrink-0 ml-auto">
            {/* Sort Button - Hover triggers dropdown */}
            <div 
              className="relative inline-block"
              onMouseEnter={() => setIsSortOpen(true)}
              onMouseLeave={() => setIsSortOpen(false)}
            >
              <button
                className="flex items-center gap-1 md:gap-2 h-[36px] md:h-[42px] px-3 md:px-4 border border-[#d9d9d9] bg-white text-[#000000] hover:border-black transition-colors duration-200 select-none cursor-pointer w-full"
              >
                <svg width="10" height="12" viewBox="0 0 11 14" fill="currentColor" className="text-black">
                  <path d="M5.5 0L10.5 5H0.5L5.5 0Z" />
                  <path d="M5.5 14L0.5 9H10.5L5.5 14Z" />
                </svg>
                <span className="text-xs md:text-[16px] font-normal text-black leading-[25.144px] tracking-normal normal-case truncate max-w-[100px] md:max-w-none">
                  Sort by: {sortOption}
                </span>
              </button>

              {/* Dropdown with smooth slide animation - NO GAP, FULL WIDTH, SQUARE, NO LINES */}
              <div 
                className={`absolute left-0 w-full bg-white border border-t-0 border-[#d9d9d9] z-30 overflow-hidden transition-all duration-300 ease-in-out origin-top ${
                  isSortOpen 
                    ? 'opacity-100 scale-y-100 translate-y-0 pointer-events-auto' 
                    : 'opacity-0 scale-y-0 -translate-y-2 pointer-events-none'
                }`}
                style={{ 
                  top: '100%',
                  transformOrigin: 'top center'
                }}
              >
                {sortOptions.map((option) => (
                  <button
                    key={option}
                    onClick={() => {
                      setSortOption(option);
                      setIsSortOpen(false);
                    }}
                    className={`w-full text-left px-3 md:px-4 py-1.5 md:py-2 hover:bg-gray-50 transition-colors whitespace-nowrap cursor-pointer text-sm md:text-[14px]
                      ${sortOption === option ? "font-semibold text-black bg-gray-50" : "font-normal text-gray-700"}`}
                    style={{
                      fontFamily: "Helvetica, sans-serif",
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
            </div>
          </div>

        </div>
      </div>

      {/* Slide-Over Drawer Filter Panel - always mounted so it can animate in/out; NO close on outside click/touch */}
      <div
        className={`fixed inset-0 z-50 flex justify-end overflow-hidden ${
          isFilterOpen ? "" : "pointer-events-none"
        }`}
      >
        {/* Invisible layer that blocks all interaction with the page behind while open.
            It intentionally has NO onClick handler, so tapping/clicking anywhere on it
            does nothing and the drawer stays open — only the X button closes it. */}
        <div
          className={`absolute inset-0 bg-transparent transition-opacity duration-1000 ${
            isFilterOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
          }`}
        />

        <div
          className={`relative bg-white shadow-xl flex flex-col justify-between select-none z-10 transition-transform duration-1000 ease-in-out transform w-full sm:w-[500px] ${
            isFilterOpen ? "translate-x-0 pointer-events-auto" : "translate-x-full pointer-events-none"
          }`}
          style={{
            maxHeight: "100vh",
            fontFamily: "Helvetica, sans-serif",
            fontWeight: 400,
            lineHeight: "25.144px",
            letterSpacing: "-0.2px",
            textTransform: "none",
            color: "rgba(0, 0, 0, 0.85)"
          }}
        >
          {/* Header */}
          <div className="flex items-center justify-between px-8 py-4 border-b border-gray-100">
            <span className="font-bold text-[22px] text-black">Filter</span>
            <button
              onClick={() => setIsFilterOpen(false)}
              className="text-black cursor-pointer p-1 hover:bg-gray-100 rounded"
            >
              <X size={28} />
            </button>
          </div>

          {/* Scrollable Filter Body */}
          <div className="flex-1 overflow-y-auto px-8 py-6 space-y-8">

            {/* 1. Sort By Section (Font 20px) - UI ONLY, DOES NOT AFFECT OUTSIDE */}
            <div className="space-y-2">
              <h3 className="font-bold text-black text-[20px] mb-2">Sort by</h3>
              <div className="space-y-1">
                {sortOptions.map((option) => (
                  <label key={option} className="flex items-center gap-2 cursor-pointer text-[16px] text-gray-800">
                    <input
                      type="radio"
                      checked={filterSortOption === option}
                      onChange={() => {
                        setFilterSortOption(option);
                      }}
                      className="accent-black cursor-pointer w-4 h-4"
                    />
                    <span>{option}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* 2. Brand Section (Font 26px) - Clickable Toggle added */}
            <div className="space-y-2">
              <h3 className="font-bold text-black text-[26px] mb-2">Brand</h3>
              <button
                onClick={toggleBrand}
                className={`border rounded px-3 py-2 flex items-center transition-colors cursor-pointer w-full
                  ${selectedOptions.brand ? 'bg-black text-white border-black' : 'border-gray-300 text-gray-800 bg-white hover:border-black'}`}
              >
                <span className="text-[16px]">ZANDO HOME (72)</span>
              </button>
            </div>

            {/* 3. Price Range Section (Font 26px) - Updated to 0$ - 15$ */}
            <div className="space-y-2 pb-2">
              <h3 className="font-bold text-black text-[26px] mb-2">Price Range</h3>
              
              <div className="text-center font-bold text-black text-[17px] mb-3 select-none">
                {minPrice}$ - {maxPrice}$
              </div>

              {/* Flushed slider - padding removed for perfect label alignment */}
              <div className="relative w-full h-7 flex items-center">
                <div className="absolute left-0 right-0 top-1/2 bg-[#d1d1d1] h-[3px] rounded pointer-events-none" />
                <div
                  className="absolute top-1/2 bg-[#757575] h-[3px] pointer-events-none"
                  style={{
                    left: `${((minPrice - minLimit) / (maxLimit - minLimit)) * 100}%`,
                    right: `${100 - ((maxPrice - minLimit) / (maxLimit - minLimit)) * 100}%`
                  }}
                />
                <input
                  type="range"
                  min={minLimit}
                  max={maxLimit}
                  value={minPrice}
                  onChange={(e) => {
                    const value = Math.min(Number(e.target.value), maxPrice - 1);
                    setMinPrice(value);
                  }}
                  className="absolute w-full h-0 pointer-events-none appearance-none cursor-pointer z-20 [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:w-[14px] [&::-webkit-slider-thumb]:h-[14px] [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-[#8e8e8e] [&::-webkit-slider-thumb]:appearance-none"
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
                  className="absolute w-full h-0 pointer-events-none appearance-none cursor-pointer z-20 [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:w-[14px] [&::-webkit-slider-thumb]:h-[14px] [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-[#8e8e8e] [&::-webkit-slider-thumb]:appearance-none"
                />
              </div>

              <div className="flex justify-between text-[16px] text-gray-800 font-normal mt-1 select-none">
                <span>0$</span>
                <span>15$</span>
              </div>
            </div>

            {/* 4. Size Section (Font 26px) - Only "Free size" per updated design */}
            <div className="space-y-2">
              <h3 className="font-bold text-black text-[26px] mb-2">Size</h3>
              <div className="grid grid-cols-3 gap-3">
                {sizeItems.map((size) => {
                  const isSelected = selectedOptions.sizes.includes(size);
                  return (
                    <button 
                      key={size} 
                      onClick={() => toggleSize(size)}
                      className={`border rounded text-[16px] flex items-center justify-center transition-colors cursor-pointer
                        ${isSelected ? 'bg-black text-white border-black' : 'border-gray-200 text-gray-800 bg-white hover:border-black'}`}
                      style={{ height: "42.42px" }}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 5. Color Section (Font 26px, Correct 3-col grid, 15x15 swatches) - RED REMOVED, All square (no border radius) */}
            <div className="space-y-2 pb-4">
              <h3 className="font-bold text-black text-[26px] mb-2">Color</h3>
              <div className="grid grid-cols-3 gap-3">
                {colorItems.map((item) => {
                  const isSelected = selectedOptions.colors.includes(item.name);
                  const isWhiteOrCream = item.name === 'White' || item.name === 'Cream';
                  
                  return (
                    <button 
                      key={item.name} 
                      onClick={() => toggleColor(item.name)}
                      className={`border rounded text-[16px] flex items-center justify-center gap-2 transition-colors cursor-pointer
                        ${isSelected ? 'bg-black text-white border-black' : 'border-gray-200 text-gray-800 bg-white hover:border-black'}`}
                      style={{ height: "42.42px" }}
                    >
                      {item.color && (
                        <span 
                          className={`${item.color} inline-block ${isWhiteOrCream ? 'border border-gray-400' : 'border border-gray-300'}`}
                          style={{ width: "15px", height: "15px", margin: "0px 5px 0px 0px" }}
                        ></span>
                      )}
                      <span>{item.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

          </div>

          {/* Bottom Actions Row - no border/container line around it anymore */}
          <div className="flex items-center justify-between gap-4 px-8 py-5">
            <button
              onClick={() => {
                setFilterCategories([]);
                setSelectedCategories([]);
                setSortOption("Discount (High First)");
                setFilterSortOption("Discount (High First)");
                setMinPrice(0);
                setMaxPrice(15);
                setSelectedOptions({ sizes: [], colors: [], brand: false });
                setIsFilterOpen(false);
              }}
              className="text-center bg-[#EEEAEA] hover:bg-[#e2dede] transition-colors text-black rounded font-medium cursor-pointer"
              style={{ width: "214.64px", height: "42.8px", fontSize: "16px", padding: "8.82812px 83.9688px" }}
            >
              Clear
            </button>
            <button
              onClick={() => setIsFilterOpen(false)}
              className="text-center bg-black hover:bg-black/90 transition-colors text-white rounded font-medium cursor-pointer uppercase"
              style={{ width: "214.64px", height: "42.8px", fontSize: "16px", padding: "8.82812px 83.9688px" }}
            >
              APPLY
            </button>
          </div>

        </div>
      </div>

      {/* Product Grid - OUTSIDE ONLY RESPONDS TO TOP CATEGORY BUTTONS AND OUTSIDE SORTING */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 py-4 md:py-7 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-x-5 md:gap-y-8">
        {filteredItems.map((product) => (
          <CategoryCard key={product.id} product={product} />
        ))}
      </div>

      {/* No Products Message */}
      {filteredItems.length === 0 && (
        <div className="text-center py-8 md:py-12">
          <p className="text-gray-500 text-sm md:text-base">No products found matching your filters.</p>
        </div>
      )}

      <Footer />
    </>
  );
}
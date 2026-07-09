import { useState, useRef } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Footer from "../components/Footer";

// Product Card Component - Styled like friend's code
function CategoryCard({ product }) {
  const { id, image, name, price, originalPrice, discount, brand, colors } = product || {};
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
            {brand || "ZANDO"}
          </span>
        </div>
      </div>

      {/* Product Details Section */}
      <div className="py-2 px-1 flex flex-col gap-1">
        {/* Price and Heart Layout */}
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
              ${typeof price === 'number' ? price.toFixed(2) : price}
            </span>
            {originalPrice && (
              <span className="text-[17px] text-gray-600 line-through">
                ${typeof originalPrice === 'number' ? originalPrice.toFixed(2) : originalPrice}
              </span>
            )}
          </div>
          <button className="cursor-pointer">
            <span
              className="material-symbols-outlined text-lg leading-none"
              style={{ color: "rgba(0, 0, 0, 0.85)" }}
            >
              favorite
            </span>
          </button>
        </div>

        {/* Product Title */}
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
            {id === 1 && (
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

export default function ZHome() {
  const scrollRef = useRef(null);

  // State Management
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [isSortOpen, setIsSortOpen] = useState(false);
  const [sortOption, setSortOption] = useState("Recommend");
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(50);
  const minLimit = 0;
  const maxLimit = 50;

  // Your product data with diversified prices and ZANDO HOME brand
  const categoryItems = [
    {
      "id": 1,
      "image": "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/11512603013/1%20(4)-cr-450x672.jpg",
      "name": "Striped Hotel Bed Sleeping ",
      "price": 5.95,
      "discount": 0,
      "brand": "ZANDO HOME",
      "productType": "Mattress"
    },
    {
      "id": 2,
      "image": "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/15225051043/1.%20(141)-cr-450x672.png",
      "name": "Cozy Fleece Plush Bed Throw Blank",
      "price": 21.95,
      "discount": 0,
      "brand": "ZANDO HOME",
      "productType": "Quilt"
    },
    {
      "id": 3,
      "image": "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/15225051052/1.%20(140)-cr-450x672.png",
      "name": "Floral Printed Bedding Quilted Quilt",
      "price": 18.59,
      "originalPrice": 10.99,
      "discount": 60,
      "brand": "ZANDO HOME",
      "productType": "Quilt"
    },
    {
      "id": 4,
      "image": "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/15225051051/2.%20(130)-cr-450x672.png",
      "name": "Quilted Padded Blanket Travel Quilt (1 blanket)",
      "price": 12.99,
      "originalPrice": 15.99,
      "discount": 19,
      "brand": "ZANDO HOME",
      "colors": ["#4CAF50", "#9B59B6", "#FFB6C1", "#D2B48C"],
      "productType": "Quilt"
    },
    {
      "id": 5,
      "image": "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/15225051050/2.%20(129)-cr-450x672.png",
      "name": "Bunny Printed Cotton Nursery Blanket",
      "price": 13.01,
      "originalPrice": 10.00,
      "discount": 30,
      "brand": "ZANDO HOME",
      "productType": "Quilt"
    },
    {
      "id": 6,
      "image": "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/15225051048/1.%20(137)-cr-450x672.png",
      "name": "Nursery Quilt Cotton Infant Blanket",
      "price": 21.95,
      "originalPrice": 15.99,
      "discount": 27,
      "brand": "ZANDO HOME",
      "productType": "Quilt"
    },
    {
      "id": 7,
      "image": "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/15225051047/1.%20(136)-cr-450x672.png",
      "name": "Cute Bear Cotton Padded Baby Blanket",
      "price": 29.95,
      "originalPrice": 14.59,
      "discount": 19,
      "brand": "ZANDO HOME",
      "productType": "Quilt"
    },
    {
      "id": 8,
      "image": "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/15225051046/2.%20(126)-cr-450x672.png",
      "name": "Quilted Towel Blanket Bed Comforter",
      "price": 24.99,
      "originalPrice": 29.99,
      "discount": 17,
      "brand": "ZANDO HOME",
      "productType": "Quilt"
    },
    {
      "id": 9,
      "image": "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/15225051045/1.%20(134)-cr-450x672.png",
      "name": "Plush Velvet Bedding Quilt Blanket",
      "price": 34.99,
      "originalPrice": 39.99,
      "discount": 13,
      "brand": "ZANDO HOME",
      "productType": "Quilt"
    },
    {
      "id": 10,
      "image": "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/15225051044/2.%20(125)-cr-450x672.png",
      "name": "Quilted Floor Cushion Tatami Mat Bed",
      "price": 8.99,
      "discount": 0,
      "brand": "ZANDO HOME",
      "productType": "Mattress"
    },
    {
      "id": 11,
      "image": "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/1522503916/2.%20(122)-cr-450x672.png",
      "name": "Cable Knit Throw Blanket Sofa Cover",
      "price": 14.99,
      "originalPrice": 18.99,
      "discount": 21,
      "brand": "ZANDO HOME",
      "colors": ["#FF6B6B", "#4ECDC4", "#45B7D1", "#96CEB4", "#FFEAA7"],
      "productType": "Quilt"
    },
    {
      "id": 12,
      "image": "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/1522503913/4.%20(11)-cr-450x672.png",
      "name": "Quilted Padded Blanket Travel Quilt (1 blanket)",
      "price": 11.99,
      "originalPrice": 14.99,
      "discount": 20,
      "brand": "ZANDO HOME",
      "colors": ["#FF6B6B", "#4ECDC4", "#45B7D1"],
      "productType": "Quilt"
    },
    {
      "id": 13,
      "image": "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/11512603015/1.%20(68)-cr-450x672.png",
      "name": "Round Corduroy Floor Cushion",
      "price": 19.99,
      "discount": 0,
      "brand": "ZANDO HOME",
      "colors": ["pink", "black"],
      "productType": "Mattress"
    },
    {
      "id": 14,
      "image": "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/11512603009/2%20(3)-cr-450x672.jpg",
      "name": "Plush Soft Cloud Bed Sleep Pillow (1 pillow)",
      "price": 9.99,
      "discount": 0,
      "brand": "ZANDO HOME",
      "productType": "Pillow Case"
    },
    {
      "id": 15,
      "image": "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/11512603011/4-cr-450x672.jpg",
      "name": "Plush Soft Cloud Bed Pillow (1 Pillow)",
      "price": 15.99,
      "originalPrice": 19.99,
      "discount": 20,
      "brand": "ZANDO HOME",
      "productType": "Pillow Case"
    },
    {
      "id": 16,
      "image": "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/15225071092/image_2026-05-24_17-55-21-cr-450x672.jpg",
      "name": "Textured Fleece Blanket ( One Blanket)",
      "price": 27.99,
      "originalPrice": 34.99,
      "discount": 20,
      "brand": "ZANDO HOME",
      "colors": ["#FF6B6B", "#4ECDC4", "#45B7D1", "#96CEB4", "#FFEAA7"],
      "productType": "Quilt"
    },
    {
      "id": 17,
      "image": "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-05/15225051053/image_2026-05-20_17-32-14-cr-450x672.jpg",
      "name": "Blanket",
      "price": 16.99,
      "originalPrice": 22.99,
      "discount": 26,
      "brand": "ZANDO HOME",
      "colors": ["pink", "black"],
      "productType": "Quilt"
    },
    {
      "id": 18,
      "image": "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-05/15225051054/image_2026-05-20_17-35-17-cr-450x672.jpg",
      "name": "Blanket",
      "price": 18.99,
      "discount": 0,
      "brand": "ZANDO HOME",
      "colors": ["pink", "black"],
      "productType": "Quilt"
    },
    {
      "id": 19,
      "image": "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/15225051061/image_2026-05-24_16-18-03-cr-450x672.jpg",
      "name": "Sherpa Fleece Blanket",
      "price": 23.99,
      "originalPrice": 28.99,
      "discount": 17,
      "brand": "ZANDO HOME",
      "colors": ["pink", "black"],
      "productType": "Quilt"
    },
    {
      "id": 20,
      "image": "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-04/1532510004/ZHD1250007-1-cr-450x672.jpg",
      "name": "Cushion Set Pad (one Cushion)",
      "price": 11.86,
      "originalPrice": 13.95,
      "discount": 15,
      "brand": "ZANDO HOME",
      "colors": ["#FF6B6B", "#4ECDC4", "#45B7D1", "#96CEB4", "#FFEAA7"],
      "productType": "Mattress"
    },
    {
      "id": 21,
      "image": "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-05/15225051055/photo_2026-05-20_17-41-39-cr-450x672.jpg",
      "name": "Blanket",
      "price": 12.99,
      "originalPrice": 15.99,
      "discount": 19,
      "brand": "ZANDO HOME",
      "colors": ["#FF6B6B", "#4ECDC4", "#45B7D1", "#96CEB4", "#FFEAA7"],
      "productType": "Quilt"
    },
    {
      "id": 22,
      "image": "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/15225051056/image_2026-05-24_14-35-30-cr-450x672.jpg",
      "name": "Printed Comforter",
      "price": 31.99,
      "originalPrice": 39.99,
      "discount": 20,
      "brand": "ZANDO HOME",
      "colors": ["#FF6B6B", "#4ECDC4", "#45B7D1", "#96CEB4", "#FFEAA7"],
      "productType": "Quilt"
    },
    {
      "id": 23,
      "image": "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-03/1532510077/1-cr-450x672.jpg",
      "name": "Flannel Fleece Blanket",
      "price": 25.99,
      "originalPrice": 29.99,
      "discount": 13,
      "brand": "ZANDO HOME",
      "colors": ["#FF6B6B", "#4ECDC4", "#45B7D1", "#96CEB4", "#FFEAA7"],
      "productType": "Quilt"
    },
    {
      "id": 24,
      "image": "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-03/1532510089/image_2026-03-26_16-44-55-cr-450x672.jpg",
      "name": "Pillow Case (One Pair)",
      "price": 14.99,
      "originalPrice": 17.99,
      "discount": 17,
      "brand": "ZANDO HOME",
      "colors": ["#FF6B6B", "#4ECDC4", "#45B7D1", "#96CEB4", "#FFEAA7"],
      "productType": "Pillow Case"
    },
    {
      "id": 25,
      "image": "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-03/11512512167/ZHH1750028%20(2)-cr-450x672.jpg",
      "name": "Quilt Cooling",
      "price": 6.99,
      "discount": 0,
      "brand": "ZANDO HOME",
      "colors": ["pink", "black"],
      "productType": "Quilt"
    },
    {
      "id": 26,
      "image": "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/15225051062/image_2026-05-24_16-49-44-cr-450x672.jpg",
      "name": "Fitted Bed Sheet",
      "price": 32.99,
      "originalPrice": 39.99,
      "discount": 18,
      "brand": "ZANDO HOME",
      "colors": ["#FF6B6B", "#4ECDC4", "#45B7D1", "#96CEB4", "#FFEAA7"],
      "productType": "Mattress"
    },
    {
      "id": 27,
      "image": "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/11512512153/4.-cr-450x672.png",
      "name": "Elastic Fitted Bed Sheet Set",
      "price": 22.99,
      "originalPrice": 26.99,
      "discount": 15,
      "brand": "ZANDO HOME",
      "colors": ["#FF6B6B", "#4ECDC4", "#45B7D1"],
      "productType": "Mattress"
    },
    {
      "id": 28,
      "image": "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-03/11512512170/ZHH1750027%20(6)-cr-450x672.jpg",
      "name": "Quilt Cooling",
      "price": 7.99,
      "discount": 0,
      "brand": "ZANDO HOME",
      "colors": ["pink", "black"],
      "productType": "Quilt"
    },
    {
      "id": 29,
      "image": "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/ZANDO%20HOME/1532510121/1-cr-450x672.png",
      "name": "Product 29",
      "price": 13.99,
      "originalPrice": 16.99,
      "discount": 18,
      "brand": "ZANDO HOME",
      "colors": ["#FF6B6B", "#4ECDC4", "#45B7D1"],
      "productType": "Mattress"
    },
    {
      "id": 30,
      "image": "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-04/1532510019/ZHD1250017-cr-450x672.jpg",
      "name": "Cushion Set Pad",
      "price": 10.99,
      "discount": 0,
      "brand": "ZANDO HOME",
      "colors": ["#FF6B6B", "#4ECDC4", "#45B7D1"],
      "productType": "Mattress"
    },
    {
      "id": 31,
      "image": "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-04/1532510017/ZHD1250015-cr-450x672.jpg",
      "name": "Cushion Set Pad",
      "price": 9.99,
      "discount": 0,
      "brand": "ZANDO HOME",
      "colors": ["pink", "black"],
      "productType": "Mattress"
    },
    {
      "id": 32,
      "image": "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-04/1532510018/ZHD1250016-cr-450x672.jpg",
      "name": "Cushion Set Pad",
      "price": 11.99,
      "discount": 0,
      "brand": "ZANDO HOME",
      "colors": ["pink", "black"],
      "productType": "Mattress"
    },
    {
      "id": 33,
      "image": "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-05/11512512152/1.%20(5)-cr-450x672.png",
      "name": "Bedsheets",
      "price": 27.99,
      "originalPrice": 34.99,
      "discount": 20,
      "brand": "ZANDO HOME",
      "colors": ["pink", "black"],
      "productType": "Mattress"
    },
    {
      "id": 34,
      "image": "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-03/11512512225/ZHH1550023%20Bedline%20(2)-cr-450x672.jpg",
      "name": "Pillow (one Pillow)",
      "price": 8.99,
      "discount": 0,
      "brand": "ZANDO HOME",
      "colors": ["#FF6B6B", "#4ECDC4", "#45B7D1", "#96CEB4", "#FFEAA7"],
      "productType": "Pillow Case"
    },
    {
      "id": 35,
      "image": "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/11512512172/5.-cr-450x672.png",
      "name": "Soft Elastic Fitted Sheet Set",
      "price": 19.99,
      "originalPrice": 24.99,
      "discount": 20,
      "brand": "ZANDO HOME",
      "colors": ["pink", "black"],
      "productType": "Mattress"
    },
    {
      "id": 36,
      "image": "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-03/1532510108/image_2026-03-26_16-59-16-cr-450x672.jpg",
      "name": "Mattress",
      "price": 28.99,
      "originalPrice": 34.99,
      "discount": 17,
      "brand": "ZANDO HOME",
      "colors": ["#FF6B6B", "#4ECDC4", "#45B7D1", "#96CEB4", "#FFEAA7"],
      "productType": "Mattress"
    },
    {
      "id": 37,
      "image": "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/11512512168/2.-cr-450x672.png",
      "name": "Fitted Sheet",
      "price": 16.99,
      "originalPrice": 19.99,
      "discount": 15,
      "brand": "ZANDO HOME",
      "colors": ["pink", "black"],
      "productType": "Mattress"
    },
    {
      "id": 38,
      "image": "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-02/11512512140/5-cr-450x672.png",
      "name": "Quilt Set",
      "price": 33.99,
      "originalPrice": 39.99,
      "discount": 15,
      "brand": "ZANDO HOME",
      "colors": ["#FF6B6B", "#4ECDC4", "#45B7D1"],
      "productType": "Quilt"
    },
    {
      "id": 39,
      "image": "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-03/11512512139/5-cr-450x672.jpg",
      "name": "Quilt Set",
      "price": 17.99,
      "originalPrice": 22.99,
      "discount": 22,
      "brand": "ZANDO HOME",
      "colors": ["pink", "black"],
      "productType": "Quilt"
    },
    {
      "id": 40,
      "image": "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-03/1532510107/image_2026-03-26_17-25-47-cr-450x672.jpg",
      "name": "Mattress",
      "price": 26.99,
      "originalPrice": 31.99,
      "discount": 16,
      "brand": "ZANDO HOME",
      "colors": ["pink", "black"],
      "productType": "Mattress"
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

  // Define categories with dynamic counts
  const categories = [
    `Mattress (${getProductCountByType("Mattress")})`,
    `Quilt (${getProductCountByType("Quilt")})`,
    `Pillow Case (${getProductCountByType("Pillow Case")})`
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

  // Toggle category selection
  const handleCategoryClick = (cat) => {
    if (selectedCategories.includes(cat)) {
      setSelectedCategories(selectedCategories.filter((item) => item !== cat));
    } else {
      setSelectedCategories([...selectedCategories, cat]);
    }
  };

  // Sorting Handler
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
        return sorted.sort((a, b) => b.id - a.id);
      case "Recommend":
      default:
        return sorted;
    }
  };

  // Filter by selected categories (using productType) - EXACT MATCH
  const matchesFilter = (product) => {
    if (selectedCategories.length === 0) return true;
    const productType = product.productType || "";
    return selectedCategories.some((cat) => {
      const targetType = getProductTypeFromCategory(cat);
      return productType === targetType;
    });
  };

  // Filter by price range
  const matchesPriceRange = (product) => {
    const price = cleanPriceValue(product.price);
    return price >= minPrice && price <= maxPrice;
  };

  // Apply all filters and sorting
  const filteredItems = applySorting(
    categoryItems.filter(product => matchesFilter(product) && matchesPriceRange(product))
  );

  const scroll = (direction) => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({
      left: direction === "left" ? -200 : 200,
      behavior: "smooth",
    });
  };

  return (
    <>
      {/* Filter and Category Slider Navigation */}
      <div className="w-full bg-white sticky top-0 z-10">
        <div className="max-w-7xl mx-auto flex items-center gap-3 py-4 px-4 sm:px-6 font-['Helvetica',sans-serif] text-[16px] font-normal leading-[25.144px] tracking-normal normal-case text-[#211e1e]">

          <span className="hidden md:block whitespace-nowrap leading-[25.144px] tracking-normal normal-case">
            Home & Living ({filteredItems.length} Items)
          </span>

          {/* Filter Trigger Button */}
          <button
            onClick={() => setIsFilterOpen(true)}
            className="flex items-center justify-center gap-1.5 h-[40px] px-4 border-2 rounded-[4px] bg-white transition-colors select-none cursor-pointer"
          >
            <svg width="16" height="12" viewBox="0 0 16 12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="text-black">
              <line x1="1" y1="2" x2="15" y2="2" />
              <line x1="3.5" y1="6" x2="12.5" y2="6" />
              <line x1="6" y1="10" x2="10" y2="10" />
            </svg>
            <span className="text-[16px] font-medium text-black leading-[25.144px]">
              Filter
            </span>
            {selectedCategories.length > 0 && (
              <span className="bg-black text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {selectedCategories.length}
              </span>
            )}
          </button>

          {/* Products categories horizontal scroll */}
          <div className="flex flex-1 items-center overflow-hidden">
            <button 
              onClick={() => scroll("left")} 
              className="mr-2 flex h-11 w-8 items-center justify-center hover:text-black transition-colors cursor-pointer"
            >
              <ChevronLeft size={25} />
            </button>
            <div 
              ref={scrollRef} 
              className="flex items-center gap-2 flex-1 overflow-x-auto scroll-smooth" 
              style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
            >
              {categories.map((cat) => {
                const isSelected = selectedCategories.includes(cat);
                return (
                  <button
                    key={cat}
                    onClick={() => handleCategoryClick(cat)}
                    className={`flex items-center justify-center h-11 px-4 whitespace-nowrap rounded-md text-[16px] font-normal leading-[25.144px] tracking-normal normal-case transition-all flex-shrink-0 border cursor-pointer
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
            <button 
              onClick={() => scroll("right")} 
              className="ml-2 flex h-11 w-8 items-center justify-center hover:text-black transition-colors cursor-pointer"
            >
              <ChevronRight size={25} />
            </button>
          </div>

          {/* Sort By Trigger Button Area */}
          <div className="relative">
            <button
              onClick={() => setIsSortOpen(!isSortOpen)}
              className="flex items-center gap-2 h-[42px] px-4 border border-[#d9d9d9] rounded-[6px] bg-white text-[#000000] hover:border-black transition-colors duration-200 select-none cursor-pointer"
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
                      className={`w-full text-left px-4 py-2 hover:bg-gray-50 transition-colors whitespace-nowrap cursor-pointer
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
            className="fixed inset-0 bg-black/30 transition-opacity cursor-pointer"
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
                className="text-black cursor-pointer"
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
                        className="accent-black cursor-pointer"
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
                  ${minPrice} - ${maxPrice}
                </div>

                <div className="relative w-full h-6 flex items-center group cursor-pointer">
                  <div className="absolute left-0 right-0 top-1/2 bg-gray-100 group-hover:bg-black h-[3px] rounded pointer-events-none transition-colors duration-200" />

                  <div
                    className="absolute top-1/2 group-hover:bg-black h-[3px] pointer-events-none"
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

                <div className="flex justify-between text-[16px] text-black font-normal mt-1 select-none">
                  <span>${minLimit}</span>
                  <span>${maxLimit}</span>
                </div>
              </div>

              {/* Product Types Filter */}
              <div className="">
                <h3 className="font-semibold text-black text-[26px] mb-3">Product Types</h3>
                <div className="space-y-2">
                  {["Mattress", "Quilt", "Pillow Case"].map((type) => {
                    const count = getProductCountByType(type);
                    return (
                      <label key={type} className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={selectedCategories.some(cat => cat.includes(type))}
                          onChange={() => {
                            const catString = categories.find(cat => cat.includes(type));
                            if (catString) handleCategoryClick(catString);
                          }}
                          className="accent-black w-4 h-4 cursor-pointer"
                        />
                        <span>{type} ({count})</span>
                      </label>
                    );
                  })}
                </div>
              </div>

            </div>

            {/* Bottom Actions Row Controls */}
            <div className="p-4 border-t border-gray-100 flex items-center gap-3 bg-white">
              <button
                onClick={() => {
                  setSelectedCategories([]);
                  setSortOption("Recommend");
                  setMinPrice(0);
                  setMaxPrice(50);
                  setIsFilterOpen(false);
                }}
                className="flex-1 py-3 text-center bg-gray-100 hover:bg-gray-200 transition-colors text-black rounded text-[14px] font-medium cursor-pointer"
              >
                Clear
              </button>
              <button
                onClick={() => setIsFilterOpen(false)}
                className="flex-1 py-3 text-center bg-black hover:bg-black/90 transition-colors text-white rounded text-[14px] font-medium cursor-pointer"
              >
                APPLY
              </button>
            </div>

          </div>
        </div>
      )}

      {/* Product Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-7 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-5 gap-y-8">
        {filteredItems.map((product) => (
          <CategoryCard key={product.id} product={product} />
        ))}
      </div>

      {/* No Products Message */}
      {filteredItems.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500">No products found matching your filters.</p>
        </div>
      )}

      <Footer />
    </>
  );
}
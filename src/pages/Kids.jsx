import { useState, useRef } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Footer from "../components/Footer";

// Clean, professional local component mimicking production patterns
function CategoryCard({ product }) {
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

export default function Kids() {
  const scrollRef = useRef(null);

  // Interaction States (Changed selectedCategory to an Array for Multi-selection)
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [isSortOpen, setIsSortOpen] = useState(false);
  const [sortOption, setSortOption] = useState("Recommend");
  // Price Range States
  const [minPrice, setMinPrice] = useState(2);
  const [maxPrice, setMaxPrice] = useState(35);
  const minLimit = 2;
  const maxLimit = 35;

  const sortOptions = [
    "Recommend",
    "New items",
    "Price (High First)",
    "Price (Low First)",
    "Discount (High First)",
    "Discount (Low First)"
  ];

  // All Products - Your original data
  const categoryItems = [
    {
      id: 1,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/products/2026-06/13226021347/PTAK0071.jpg",
      name: "Casual Sneakers",
      price: "US $11.67",
      originalPrice: "US $14.59",
      discount: 20,
      brand: "ZANDO",
      category: "Shoes"
    },
    {
      id: 2,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/products/2026-06/13226021349/PTAK0015.jpg",
      name: "Casual Sneakers",
      price: "US $12.76",
      originalPrice: "US $15.95",
      discount: 20,
      brand: "ZANDO",
      colors: ["#956B1A", "#FFFFFF"],
      category: "Shoes"
    },
    {
      id: 3,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/13226021346/PTAK0039-cr-450x672.jpg",
      name: "Velcro Court Sneakers",
      price: "US $12.76",
      originalPrice: "US $15.95",
      discount: 20,
      brand: "ZANDO",
      colors: ["#000000", "#EDC8AF"],
      category: "Shoes"
    },
    {
      id: 4,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/13226021350/PTAK0243%20copy-cr-450x672.jpg",
      name: "Kids Monster Truck Sandals",
      price: "US $10.07",
      originalPrice: "US $12.59",
      discount: 20,
      brand: "ZANDO",
      colors: ["#008000", "#FFA500"],
      category: "Shoes"
    },
    {
      id: 5,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2025-08/1322504292%20REPLACE/ZANDOKID11.08.20255349-cr-450x672.jpg",
      name: "Regular Polo Shirt",
      price: "US $3.89",
      originalPrice: "US $12.95",
      discount: 70,
      brand: "ZANDO",
      category: "Clothing"
    },
    {
      id: 6,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2025-08/1322506321/ZANDOKID11.08.20255129-cr-450x672.jpg",
      name: "Regular T-Shirt",
      price: "US $2.09",
      originalPrice: "US $6.95",
      discount: 70,
      brand: "ZANDO",
      category: "Clothing"
    },
    {
      id: 7,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2025-09/1322507344/ZD__1932-cr-450x672.jpg",
      name: "Regular Dennim Shorts",
      price: "US $3.89",
      originalPrice: "US $12.95",
      discount: 70,
      brand: "ZANDO",
      category: "Clothing"
    },
    {
      id: 8,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2025-09/53112509002/ZD__5483-cr-450x672.jpg",
      name: "Casual Sneakers",
      price: "US $11.95",
      originalPrice: "US $37.95",
      discount: 68.51,
      brand: "361°Sport",
      category: "Shoes"
    },
    {
      id: 9,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2025-09/53222509015/ZD__5490-cr-450x672.jpg",
      name: "River Trekking Sneakers",
      price: "US $11.95",
      originalPrice: "US $37.95",
      discount: 68.51,
      brand: "361°Sport",
      colors: ["#0000FF", "#90EE90"],
      category: "Shoes"
    },
    {
      id: 10,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2025-09/53242509001/ZD__5406-cr-450x672.jpg",
      name: "Anti Slip Sneakers",
      price: "US $7.95",
      originalPrice: "US $24.59",
      discount: 67.67,
      brand: "361°Sport",
      category: "Shoes"
    },
    {
      id: 11,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2025-09/53132509023/ZD__5518-cr-450x672.jpg",
      name: "Casual Sneakers",
      price: "US $9.95",
      originalPrice: "US $30.59",
      discount: 67.47,
      brand: "361°Sport",
      category: "Shoes"
    },
    {
      id: 12,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2025-09/53112509001/ZD__5458-cr-450x672.jpg",
      name: "Casual Sneakers",
      price: "US $9.95",
      originalPrice: "US $29.95",
      discount: 66.78,
      brand: "361°Sport",
      category: "Shoes"
    },
    {
      id: 13,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2025-09/53222509012/ZD__5526-cr-450x672.jpg",
      name: "Running Sneakers",
      price: "US $11.95",
      originalPrice: "US $33.95",
      discount: 64.8,
      brand: "361°Sport",
      category: "Shoes"
    },
    {
      id: 14,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2025-09/53222509014/ZD__5504-cr-450x672.jpg",
      name: "Casual Sneakers",
      price: "US $9.95",
      originalPrice: "US $26.95",
      discount: 63.08,
      brand: "361°Sport",
      category: "Shoes"
    },
    {
      id: 15,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/products/2025-09/53222509016/ZD__5511.jpg",
      name: "Running Sneakers",
      price: "US $9.95",
      originalPrice: "US $26.95",
      discount: 63.08,
      brand: "361°Sport",
      category: "Shoes"
    },
    {
      id: 16,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2025-09/53132509029/ZD__6148-cr-450x672.jpg",
      name: "Regular T-Shirt",
      price: "US $3.18",
      originalPrice: "US $7.95",
      discount: 60,
      brand: "ZANDO",
      category: "Clothing"
    },
    {
      id: 17,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2025-09/53132509025/ZD__6100-cr-450x672.jpg",
      name: "Open Toe Sandals",
      price: "US $17.30",
      originalPrice: "US $34.59",
      discount: 50,
      brand: "361°Sport",
      category: "Shoes"
    },
    {
      id: 18,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2025-09/53242509003/ZD__5412-cr-450x672.jpg",
      name: "Regular T-Shirts",
      price: "US $3.80",
      originalPrice: "US $7.59",
      discount: 50,
      brand: "ZANDO",
      category: "Clothing"
    },
    {
      id: 19,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2025-09/53112509010/ZD__6178-cr-450x672.jpg",
      name: "Regular T-Shirt",
      price: "US $4.30",
      originalPrice: "US $8.59",
      discount: 50,
      brand: "ZANDO",
      colors: ["#FFFFFF", "#90EE90"],
      category: "Clothing"
    },
    {
      id: 20,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2025-08/1322503238/ZANDOKID11.08.20255543-cr-450x672.jpg",
      name: "Regular Hooded Jacket",
      price: "US $7.80",
      originalPrice: "US $15.59",
      discount: 60,
      brand: "ZANDO",
      category: "Clothing"
    },
    {
      id: 21,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2025-07/5372411003/SHOES0282-cr-450x672.jpg",
      name: "Sweat Shirt With Zip",
      price: "US $5.80",
      originalPrice: "US $11.59",
      discount: 50,
      brand: "ZANDO",
      category: "Clothing"
    },
    {
      id: 22,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2025-08/1322503243/zando%20kids2674-cr-450x672.jpg",
      name: "Big 3 Slippers",
      price: "US $11.95",
      originalPrice: "US $20.59",
      discount: 41.96,
      brand: "361°Sport",
      category: "Shoes"
    },
    {
      id: 23,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2025-08/11225061096/zando%20kids2740-cr-450x672.jpg",
      name: "Regular T-Shirts With Print",
      price: "US $7.17",
      originalPrice: "US $11.95",
      discount: 40,
      brand: "ZANDO",
      category: "Clothing"
    },
    {
      id: 24,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-03/1322510410/H7_06600-cr-450x672.jpg",
      name: "Regular Cargo Shorts",
      price: "US $7.55",
      originalPrice: "US $12.59",
      discount: 40,
      brand: "ZANDO",
      category: "Clothing"
    },
    {
      id: 25,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/products/2025-09/53132509025/ZD__6100.jpg",
      name: "Regular Cargo Shorts",
      price: "US $7.55",
      originalPrice: "US $12.59",
      discount: 40,
      brand: "ZANDO",
      category: "Clothing"
    },
    {
      id: 26,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/products/2025-09/53242509003/ZD__5412.jpg",
      name: "Regular Cargo Shorts",
      price: "US $7.55",
      originalPrice: "US $12.59",
      discount: 40,
      brand: "ZANDO",
      category: "Clothing"
    },
    {
      id: 27,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-03/14225081354/H7_06789-cr-450x672.jpg",
      name: "Skateboarding Sneakers",
      price: "US $19.88",
      originalPrice: "US $30.59",
      discount: 35,
      brand: "361°Sport",
      category: "Shoes"
    },
    {
      id: 28,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-05/5312508009/1-cr-450x672.jpg",
      name: "Lifestyle Sneakers",
      price: "US $22.07",
      originalPrice: "US $33.95",
      discount: 35,
      brand: "361°Sport",
      colors: ["#800080", "#8B4513"],
      category: "Shoes"
    },
    {
      id: 29,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2025-08/53112503005/ZANDO210820259017-cr-450x672.jpg",
      name: "Skateboarding Sneakers",
      price: "US $19.88",
      originalPrice: "US $30.59",
      discount: 35,
      brand: "361°Sport",
      category: "Shoes"
    },
    {
      id: 30,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2025-08/53112503007/ZD__0014-cr-450x672.jpg",
      name: "Sweatshirt With Printed",
      price: "US $20.53",
      originalPrice: "US $31.59",
      discount: 35,
      brand: "361°Sport",
      category: "Clothing"
    },
    {
      id: 31,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2025-09/53112503006/ZD__0003-cr-450x672.jpg",
      name: "Regular Sweatshirt",
      price: "US $18.82",
      originalPrice: "US $28.95",
      discount: 35,
      brand: "361°Sport",
      category: "Clothing"
    },
    {
      id: 32,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2025-11/53112505017/ZD__9376-cr-450x672.jpg",
      name: "Sweat Shirt With Zip",
      price: "US $23.37",
      originalPrice: "US $35.95",
      discount: 35,
      brand: "361°Sport",
      category: "Clothing"
    },
    {
      id: 33,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2025-12/53132505011/ZD__9357-cr-450x672.jpg",
      name: "Sport Life Jacket",
      price: "US $29.22",
      originalPrice: "US $44.95",
      discount: 35,
      brand: "361°Sport",
      category: "Clothing"
    },
    {
      id: 34,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-04/5312508002/H7_00642-cr-450x672.jpg",
      name: "Sweatshirt With Printed",
      price: "US $20.53",
      originalPrice: "US $31.59",
      discount: 35,
      brand: "361°Sport",
      colors: ["#0000FF", "#000000"],
      category: "Clothing"
    },
    {
      id: 35,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/products/2026-04/5312508003/H7_00527.jpg",
      name: "Regular Sweatshirt",
      price: "US $18.82",
      originalPrice: "US $28.95",
      discount: 35,
      brand: "361°Sport",
      colors: ["#000000", "#87CEEB"],
      category: "Clothing"
    },
    {
      id: 36,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/products/2026-04/5312508008/5312508008/H7_00570.jpg",
      name: "Sweat Shirt With Zip",
      price: "US $23.37",
      originalPrice: "US $35.95",
      discount: 35,
      brand: "361°Sport",
      category: "Clothing"
    },
    {
      id: 37,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/products/2026-04/5312508005/H7_00275.jpg",
      name: "Sport Life Jacket",
      price: "US $29.22",
      originalPrice: "US $44.95",
      discount: 35,
      brand: "361°Sport",
      category: "Clothing"
    },
    {
      id: 38,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/products/2026-04/53142508002/H7_00472.jpg",
      name: "Sweat Shirt With Zip",
      price: "US $21.83",
      originalPrice: "US $33.59",
      discount: 35,
      brand: "361°Sport",
      category: "Clothing"
    },
    {
      id: 39,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/products/2026-04/53142508005/H7_00632.jpg",
      name: "Sport Life Jacket",
      price: "US $24.67",
      originalPrice: "US $37.95",
      discount: 35,
      brand: "361°Sport",
      category: "Clothing"
    },
    {
      id: 40,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/products/2026-05/5312508001%20purple/1.jpg",
      name: "Graphic Sweatshirt",
      price: "US $13.38",
      originalPrice: "US $20.59",
      discount: 35,
      brand: "361°Sport",
      category: "Clothing"
    },
    {
      id: 41,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/products/2025-08/53112503007/ZD__0009.jpg",
      name: "Lifestyle Sneakers",
      price: "US $19.88",
      originalPrice: "US $30.59",
      discount: 35,
      brand: "361°Sport",
      category: "Shoes"
    },
    {
      id: 42,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/products/2025-11/53112505017/ZD__9376.jpg",
      name: "Lifestyle Sneakers",
      price: "US $22.07",
      originalPrice: "US $33.95",
      discount: 35,
      brand: "361°Sport",
      category: "Shoes"
    },
    {
      id: 43,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/products/2026-03/53112508019/TAKK8147.jpg",
      name: "Casual Sneakers",
      price: "US $21.41",
      originalPrice: "US $30.59",
      discount: 30,
      brand: "361°Sport",
      category: "Shoes"
    },
    {
      id: 44,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/products/2026-06/13226021347/PTAK0071.jpg",
      name: "Casual Sneakers",
      price: "US $14.59",
      brand: "ZANDO",
      category: "Accessories"
    },
    {
      id: 45,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/products/2026-04/5582507121/AV8A8836.jpg",
      name: "Multi Pocket School Backpack",
      price: "US $34.71",
      originalPrice: "US $49.59",
      discount: 30,
      brand: "361°Sport",
      colors: ["#000000", "#800080"],
      category: "Clothing"
    },
    {
      id: 46,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/products/2026-04/5582507120%20Replace/AV8A8805.jpg",
      name: "Baseball Cap",
      price: "US $6.97",
      originalPrice: "US $9.9",
      discount: 30,
      brand: "361°Sport",
      category: "Accessories"
    },
    {
      id: 47,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/products/2026-05/13226021362/H7_08230.jpg",
      name: "Regular Sweatshirt",
      price: "US $10.36",
      originalPrice: "US $12.95",
      discount: 20,
      brand: "ZANDO",
      colors: ["#805A46", "#EDC8AF"],
      category: "Clothing"
    },
    {
      id: 48,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/products/2026-05/13226011357/H7_03649.jpg",
      name: "Regular Strip Shorts",
      price: "US $6.36",
      originalPrice: "US $7.95",
      discount: 20,
      brand: "ZANDO",
      category: "Clothing"
    },
    {
      id: 49,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/products/2026-05/13225111337/H7_03413.jpg",
      name: "Stripe Long Sleeves Shirt",
      price: "US $6.97",
      originalPrice: "US $9.95",
      discount: 30,
      brand: "ZANDO",
      colors: ["#0000FF", "#E5E7E9"],
      category: "Clothing"
    },
    {
      id: 50,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-01/1322510452/TAKK6672_Back-cr-450x672.jpg",
      name: "Regular T-Shirts",
      price: "US $5.31",
      originalPrice: "US $7.59",
      discount: 30,
      brand: "ZANDO",
      category: "Clothing"
    },
    {
      id: 51,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/products/2026-01/1322510465/DSC04457.jpg",
      name: "Regular T-Shirt With Printed",
      price: "US $5.31",
      originalPrice: "US $7.59",
      discount: 30,
      brand: "ZANDO",
      colors: ["#FF0000", "#ADD8E6"],
      category: "Clothing"
    },

    {
      id: 52,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/products/2026-01/1322510447/TAKK7391.jpg",
      name: "Regular T-Shirt",
      price: "US $6.01",
      originalPrice: "US $8.59",
      discount: 40,
      brand: "ZANDO",
      category: "Clothing"
    },
    {
      id: 53,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/products/2026-02/1322510453/TAKK7638.jpg",
      name: "Graphic Print T-Shirt",
      price: "US $5.31",
      originalPrice: "US $7.59",
      discount: 30,
      brand: "ZANDO",
      category: "Clothing"
    },
    {
      id: 54,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/products/2025-09/53222509014/ZD__5504.jpg",
      name: "Sandals",
      price: "US $9.95",
      originalPrice: "US $29.95",
      discount: 66.78,
      brand: "361°Sport",
      category: "Shoes"
    },
    {
      id: 55,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/products/2025-07/5372411003/SHOES0277.jpg",
      name: "Open Toe Sandals",
      price: "US $17.30",
      originalPrice: "US $34.59",
      discount: 50,
      brand: "361°Sport",
      category: "Shoes"
    },
    {
      id: 56,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/products/2026-05/13226011343/STU_1495.jpg",
      name: "Regular Tank Top",
      price: "US $5.56",
      originalPrice: "US $6.95",
      discount: 20,
      brand: "ZANDO",
      colors: ["#0000FF", "#FFFFFF"],
      category: "Clothing"
    },
    {
      id: 57,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-05/5372511015%20one/2-cr-450x672.jpg",
      name: "Cargo Shorts",
      price: "US $18.36",
      originalPrice: "US $22.95",
      discount: 20,
      brand: "361°Sport",
      category: "Shoes"
    },

    {
      id: 58,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-05/5312511054/2-cr-450x672.jpg",
      name: "Athletic Track Trousers",
      price: "US $19.96",
      originalPrice: "US $24.95",
      discount: 20,
      brand: "361°Sport",
      category: "Clothing"
    },
    {
      id: 59,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-05/5312511050/2-cr-450x672.jpg",
      name: "Sweatpants",
      price: "US $23.96",
      originalPrice: "US $29.95",
      discount: 20,
      brand: "361°Sport",
      colors: ["#7F7F7F", "#800080"],
      category: "Shoes"
    },
    {
      id: 60,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-04/5582507121/AV8A8835-cr-450x672.jpg",
      name: "Multi Pocket School Backpack",
      price: "US $34.71",
      originalPrice: "US $49.59",
      discount: 30,
      brand: "361°Sport",
      colors: ["#0000FF", "#800080"],
      category: "Accessories"
    },
    {
      id: 61,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-04/5582507122/AV8A8825-cr-450x672.jpg",
      name: "Multi Pocket School Backpack",
      price: "US $25.17",
      originalPrice: "US $35.95",
      discount: 30,
      brand: "361°Sport",
      category: "Accessories"
    },
  ];

  // Calculate category counts dynamically
  const getCategoryCount = (categoryName) => {
    const count = categoryItems.filter(item => {
      const itemCategory = item.category ? item.category.toLowerCase() : "";
      const searchCategory = categoryName.toLowerCase().trim();
      return itemCategory === searchCategory;
    }).length;
    return count;
  };

  // Get categories with dynamic counts
  const categories = [
    `Clothing(${getCategoryCount("Clothing")})`,
    `Shoes(${getCategoryCount("Shoes")})`,
    `Accessories(${getCategoryCount("Accessories")})`
  ];

  // Helper to extract pure float values from currency strings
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

  // Match items against all current selected category filters
  const matchesFilter = (product) => {
    // Price range filter
    const price = cleanPriceValue(product.price);
    if (price < minPrice || price > maxPrice) return false;

    // Category filter - if no categories selected, show all
    if (selectedCategories.length === 0) return true;

    return selectedCategories.some((cat) => {
      const productCategory = product.category ? product.category.toLowerCase() : "";

      // Extract the category name without the count
      const targetCategory = cat.toLowerCase().replace(/\(\d+\)/, "").trim();

      // For Shoes, also match "shoe" (singular)
      if (targetCategory === "shoes") {
        return productCategory === "shoes" || productCategory === "shoe";
      }

      // For Clothing, match exactly "clothing"
      if (targetCategory === "clothing") {
        return productCategory === "clothing";
      }

      // For Accessories, match exactly "accessories" or "accessory"
      if (targetCategory === "accessories") {
        return productCategory === "accessories" || productCategory === "accessory";
      }

      // Default exact match
      return productCategory === targetCategory;
    });
  };

  // Filter lists first, then run sort mutations
  const filteredItems = applySorting(categoryItems.filter(matchesFilter));

  // Size options
  const sizeOptions = [
    "22", "23", "24", "25", "26", "27", "28", "29", "30",
    "31", "32", "33", "34", "35", "36", "37", "38", "39",
    "100", "110", "120", "130", "140", "150", "160",
    "Free size",
    "2-3Y", "3-4Y", "4-5Y", "5-6Y", "6-7Y", "7-8Y", "8-9Y", "9-10Y",
    "10-11Y", "11-12Y", "12-13Y", "13-14Y", "14-15Y", "21"
  ];

  // Color options with hex values
  const colorOptions = [
    { name: "Black", hex: "#000000" },
    { name: "Blue", hex: "#0000FF" },
    { name: "Brown", hex: "#A52A2A" },
    { name: "Cream", hex: "#FFFAF0" },
    { name: "Gray", hex: "#CCCCCC" },
    { name: "Green", hex: "#008000" },
    { name: "Orange", hex: "#FFA500" },
    { name: "Pink", hex: "#FFC0CB" },
    { name: "Purple", hex: "#800080" },
    { name: "Red", hex: "#FF0000" },
    { name: "White", hex: "#FFFFFF" },
    { name: "Yellow", hex: "#FFFF00" }
  ];

  return (
    <>
      {/* Filter and Category Slider Navigation */}
      <div className="w-full bg-white sticky top-0 z-10">
        <div className="max-w-7xl mx-auto flex items-center gap-3 py-4 px-4 sm:px-6 font-['Helvetica',sans-serif] text-[16px] font-normal leading-[25.144px] tracking-normal normal-case text-[#211e1e]">

          <span className="hidden md:block whitespace-nowrap leading-[25.144px] tracking-normal normal-case">
            Kids ({filteredItems.length} Items)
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
                  ${minPrice} - ${maxPrice}
                </div>

                <div className="relative w-full h-6 flex items-center group cursor-pointer">

                  {/* Visual Track Line background - now turns black on hover using group-hover */}
                  <div className="absolute left-0 right-0 top-1/2 bg-gray-100 group-hover:bg-black h-[3px] rounded pointer-events-none transition-colors duration-200" />

                  {/* Dynamic Active Bar between the two inputs */}
                  <div
                    className="absolute top-1/2 group-hover:bg-black h-[3px] pointer-events-none"
                    style={{
                      left: `${((minPrice - minLimit) / (maxLimit - minLimit)) * 100}%`,
                      right: `${100 - ((maxPrice - minLimit) / (maxLimit - minLimit)) * 100}%`,
                      backgroundColor: '#8e8e8e'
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
                  <span>${minLimit}</span>
                  <span>${maxLimit}</span>
                </div>
              </div>

              {/* Sizes Block Grid configuration */}
              <div className="">
                <h3 className="font-semibold text-black text-[26px] mb-3">Size</h3>
                <div className="font-normal grid grid-cols-4 gap-2 text-center text-[16px]">
                  {sizeOptions.map((size) => (
                    <div
                      key={size}
                      className="border border-gray-200 py-2 px-1 rounded hover:border-black cursor-pointer transition-colors bg-white text-black text-sm"
                    >
                      {size}
                    </div>
                  ))}
                </div>
              </div>

              {/* Color list palette block setup */}
              <div className="pt-4">
                <h3 className="font-semibold text-black text-[26px] mb-4">Color</h3>

                <div className="grid grid-cols-3 gap-3 text-[16px]">
                  {colorOptions.map((color) => (
                    <div
                      key={color.name}
                      className="flex items-center gap-3 border border-gray-200 p-3 rounded cursor-pointer hover:border-black transition-colors bg-white font-medium"
                    >
                      <span
                        className="w-4 h-4 border border-gray-300 flex-shrink-0 rounded-none"
                        style={{ backgroundColor: color.hex }}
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
                  setMinPrice(minLimit);
                  setMaxPrice(maxLimit);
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

      {/* Product Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-7 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-5 gap-y-8">
        {filteredItems.map((product) => (
          <CategoryCard key={product.id} product={product} />
        ))}
      </div>

      {/* Center Black Banner */}
      <div className="w-full bg-black text-white text-center py-5 text-xs tracking-widest font-bold my-6 uppercase select-none font-[Helvetica,sans-serif]">
        Shop US$40 Get Free Delivery!
      </div>

      <Footer />
    </>
  );
}
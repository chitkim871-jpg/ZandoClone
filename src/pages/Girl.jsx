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

export default function Girl() {
  const scrollRef = useRef(null);

  // Interaction States
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [isSortOpen, setIsSortOpen] = useState(false);
  const [sortOption, setSortOption] = useState("Recommend");
  // Price Range States
  const [minPrice, setMinPrice] = useState(1);
  const [maxPrice, setMaxPrice] = useState(38);
  const minLimit = 1;
  const maxLimit = 38;

  // All Products - Your original data with category added
  const categoryItems = [
    {
      id: 1,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/products/2026-06/14226021487/PTAK0212.jpg",
      name: "Casual Velcro Sneakers",
      price: "US $11.67",
      originalPrice: "US $14.59",
      discount: 20,
      brand: "ZANDO",
      colors: ["#808080", "#FFFFFF"],
      category: "Shoes"
    },
    {
      id: 2,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/products/2026-06/14226021486/PTAK0231.jpg",
      name: "Girls Casual Sneakers",
      price: "US $11.67",
      originalPrice: "US $14.59",
      discount: 20,
      brand: "ZANDO",
      category: "Shoes"
    },
    {
      id: 3,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-05/54142508003/dytd%20(2)-cr-450x672.jpg",
      name: "Kid Turtleneck Sweater",
      price: "US $21.83",
      originalPrice: "US $33.59",
      discount: 35,
      brand: "361°Sport",
      category: "Clothing"
    },
    {
      id: 4,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2025-08/14225061339/zando%20kids2599-cr-450x672.jpg",
      name: "Regular Short Sleeves Body Suit",
      price: "US $1.52",
      originalPrice: "US $7.59",
      discount: 80,
      brand: "ZANDO",
      category: "Clothing"
    },
    {
      id: 5,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/products/2025-08/1422503863/zando%20kids3406.jpg",
      name: "Regular T-Shirt",
      price: "US $2.58",
      originalPrice: "US $8.59",
      discount: 70,
      brand: "ZANDO",
      category: "Clothing"
    },
    {
      id: 6,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2025-09/14225061347/ZD__2547-cr-450x672.jpg",
      name: "Regular Tank Top",
      price: "US $2.69",
      originalPrice: "US $8.95",
      discount: 70,
      brand: "ZANDO",
      category: "Clothing"
    },
    {
      id: 7,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2025-09/14225071352/SR__0585-cr-450x672.jpg",
      name: "Ruffle Shorts",
      price: "US $3.59",
      originalPrice: "US $11.95",
      discount: 70,
      brand: "ZANDO",
      category: "Clothing"
    },
    {
      id: 8,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-01/14225101446/DSC04739-cr-450x672.jpg",
      name: "Halter Mini Dress",
      price: "US $4.08",
      originalPrice: "US $13.59",
      discount: 70,
      brand: "ZANDO",
      category: "Clothing"
    },
    {
      id: 9,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2025-09/54242509008/ZD__6184-cr-450x672.jpg",
      name: "Lifestyle Sneakers",
      price: "US $7.95",
      originalPrice: "US $26.95",
      discount: 70.5,
      brand: "361°Sport",
      category: "Shoes"
    },
    {
      id: 10,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2025-09/54242509009/ZD__6202-cr-450x672.jpg",
      name: "Lifestyle Sneakers",
      price: "US $7.95",
      originalPrice: "US $24.59",
      discount: 67.67,
      brand: "361°Sport",
      category: "Shoes"
    },
    {
      id: 11,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2025-09/54112509004/ZD__6154-cr-450x672.jpg",
      name: "Skateboarding Sneakers",
      price: "US $9.95",
      originalPrice: "US $30.59",
      discount: 67.78,
      brand: "361°Sport",
      category: "Shoes"
    },
    {
      id: 12,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2025-09/54242509003/ZD__6043-cr-450x672.jpg",
      name: "Casual Sneakers",
      price: "US $9.95",
      originalPrice: "US $26.95",
      discount: 66.78,
      brand: "361°Sport",
      colors: ["#FFB6C1", "#ADD8E6"],
      category: "Shoes"
    },
    {
      id: 13,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2025-09/54132509028/ZD__6095-cr-450x672.jpg",
      name: "Open Toe Sandals",
      price: "US $11.95",
      originalPrice: "US $33.95",
      discount: 64.8,
      brand: "361°Sport",
      category: "Shoes"
    },
    {
      id: 14,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2025-09/14225081373/ZD__2430-cr-450x672.jpg",
      name: "Laced Mini Dress",
      price: "US $9.95",
      originalPrice: "US $26.95",
      discount: 63.08,
      brand: "ZANDO",
      category: "Clothing"
    },
    {
      id: 15,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-05/54142508001/1-cr-450x672.jpg",
      name: "Pullover Hoodie",
      price: "US $9.95",
      originalPrice: "US $26.95",
      discount: 63.08,
      brand: "ZANDO",
      category: "Clothing"
    },
    {
      id: 16,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2025-08/1422504924/zando%20kids2399-cr-450x672.jpg",
      name: "Tank Top",
      price: "US $5.18",
      originalPrice: "US $12.95",
      discount: 60,
      brand: "ZANDO",
      category: "Clothing"
    },
    {
      id: 17,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2025-08/14225061343/ZANDOKID11.08.20254902-cr-450x672.jpg",
      name: "Ruffle Mini Skirt",
      price: "US $12.64",
      originalPrice: "US $31.59",
      discount: 60,
      brand: "ZANDO",
      category: "Clothing"
    },
    {
      id: 18,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2025-08/1422504929/ZANDOKID11.08.20255148-cr-450x672.jpg",
      name: "Regular Textured Polo Shirt",
      price: "US $3.80",
      originalPrice: "US $7.59",
      discount: 50,
      brand: "ZANDO",
      colors: ["#FFB6C1", "#800080"],
      category: "Clothing"
    },
    {
      id: 19,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2025-08/1422503867/ZANDOKID11.08.20255423-cr-450x672.jpg",
      name: "Mini Bubble Dress",
      price: "US $5.80",
      originalPrice: "US $11.59",
      discount: 50,
      brand: "ZANDO",
      category: "Clothing"
    },
    {
      id: 20,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-01/14225101451/DSC04482-cr-450x672.jpg",
      name: "Laced Blouse",
      price: "US $5.30",
      originalPrice: "US $10.59",
      discount: 50,
      brand: "ZANDO",
      category: "Clothing"
    },
    {
      id: 21,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-02/14225101449/TAKK7872-cr-450x672.jpg",
      name: "Floral Pants",
      price: "US $6.30",
      originalPrice: "US $12.59",
      discount: 50,
      brand: "ZANDO",
      category: "Clothing"
    },
    {
      id: 22,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-03/14225111469/H7_06745-cr-450x672.jpg",
      name: "Floral Dress",
      price: "US $5.30",
      originalPrice: "US $10.59",
      discount: 50,
      brand: "361°Sport",
      category: "Clothing"
    },
    {
      id: 23,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-04/14225121486/PTAK7964_-cr-450x672.jpg",
      name: "Karo Jumpsuit",
      price: "US $4.30",
      originalPrice: "US $8.59",
      discount: 50,
      brand: "361°Sport",
      category: "Clothing"
    },
    {
      id: 24,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-05/5402508002%20one/5402508002%20two/5402508002%20tree/1-cr-450x672.jpg",
      name: "Pants - High Waisted",
      price: "US $6.30",
      originalPrice: "US $12.59",
      discount: 50,
      brand: "ZANDO",
      colors: ["#808080", "#000000"],
      category: "Clothing"
    },
    {
      id: 25,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2025-06/5572411002/shoes10039-cr-450x672.jpg",
      name: "Big 3 Slippers",
      price: "US $5.30",
      originalPrice: "US $10.59",
      discount: 50,
      brand: "ZANDO",
      colors: ["#000000", "#ADD8E6", "#FAF7E6", "#800080"],
      category: "Shoes"
    },
    {
      id: 26,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2025-08/14225061346/ZANDOKID11.08.20255186-cr-450x672.jpg",
      name: "Mini Dress",
      price: "US $11.30",
      originalPrice: "US $22.59",
      discount: 50,
      brand: "ZANDO",
      category: "Clothing"
    },
    {
      id: 27,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2025-09/14225081353/ZD__2032-cr-450x672.jpg",
      name: "Mini Dress",
      price: "US $11.95",
      originalPrice: "US $20.59",
      discount: 41.96,
      brand: "ZANDO",
      category: "Clothing"
    },
    {
      id: 28,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2025-09/14225061333/ZD__2111-cr-450x672.jpg",
      name: "Regular Jacket",
      price: "US $7.77",
      originalPrice: "US $12.95",
      discount: 40,
      brand: "ZANDO",
      category: "Clothing"
    },
    {
      id: 29,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2025-09/1422507933/ZD__2208-cr-450x672.jpg",
      name: "Regular Blouse",
      price: "US $7.67",
      originalPrice: "US $13.95",
      discount: 45,
      brand: "ZANDO",
      colors: ["#F8BCAC", "#FFFFFF"],
      category: "Clothing"
    },
    {
      id: 30,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2025-09/14225051336/ZD__2212-cr-450x672.jpg",
      name: "Mini Pumpkin Skirt",
      price: "US $7.77",
      originalPrice: "US $12.95",
      discount: 40,
      brand: "ZANDO",
      category: "Clothing"
    },
    {
      id: 31,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2025-09/14225051338/ZD__2446-cr-450x672.jpg",
      name: "Ruffle T-Shirt",
      price: "US $7.55",
      originalPrice: "US $12.59",
      discount: 40,
      brand: "ZANDO",
      colors: ["#A3632F", "#90EE90"],
      category: "Clothing"
    },
    {
      id: 32,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2025-09/1422507929/ZD__2590-cr-450x672.jpg",
      name: "Regular Blouse",
      price: "US $6.95",
      originalPrice: "US $11.59",
      discount: 40,
      brand: "ZANDO",
      category: "Clothing"
    },
    {
      id: 33,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2025-09/14225081366/SR__0595-cr-450x672.jpg",
      name: "Floral Dress",
      price: "US $5.75",
      originalPrice: "US $9.59",
      discount: 40,
      brand: "ZANDO",
      category: "Clothing"
    },
    {
      id: 34,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2025-09/14225071351/SR__0620-cr-450x672.jpg",
      name: "Layered Shorts",
      price: "US $6.35",
      originalPrice: "US $10.59",
      discount: 40,
      brand: "ZANDO",
      category: "Clothing"
    },
    {
      id: 35,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2025-09/14225071346/SR__0735-cr-450x672.jpg",
      name: "Flared Fitted Trousers",
      price: "US $8.15",
      originalPrice: "US $13.59",
      discount: 40,
      brand: "361°Sport",
      category: "Clothing"
    },
    {
      id: 36,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2025-12/54112505008/ZD__9411-cr-450x672.jpg",
      name: "Skateboarding Sneakers",
      price: "US $6.57",
      originalPrice: "US $10.95",
      discount: 40,
      brand: "ZANDO",
      colors: ["#FFFFFF", "#ADD8E6"],
      category: "Shoes"
    },
    {
      id: 37,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-02/1322510423%20Replace/H7_06666-cr-450x672.jpg",
      name: "Knitted Stripe SweatShirt",
      price: "US $6.57",
      originalPrice: "US $10.95",
      discount: 40,
      brand: "ZANDO",
      category: "Clothing"
    },
    {
      id: 38,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-02/14225101448/jnp-cr-450x672.jpg",
      name: "Halter Cheongsam Top",
      price: "US $20.37",
      originalPrice: "US $33.95",
      discount: 40,
      brand: "ZANDO",
      category: "Clothing"
    },
    {
      id: 39,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-02/14225101452/TAKK7818-cr-450x672.jpg",
      name: "Tank Top",
      price: "US $4.55",
      originalPrice: "US $7.59",
      discount: 40,
      brand: "ZANDO",
      category: "Clothing"
    },
    {
      id: 40,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-02/54112508010/TAKK8243-cr-450x672.jpg",
      name: "Lifestyle Sneakers",
      price: "US $22.77",
      originalPrice: "US $37.95",
      discount: 40,
      brand: "361°Sport",
      colors: ["#7F7F7F", "#800080"],
      category: "Shoes"
    },
    {
      id: 41,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/14226011483/STU_1483-cr-450x672.jpg",
      name: "Lifestyle Sneakers",
      price: "US $19.88",
      originalPrice: "US $30.59",
      discount: 35,
      brand: "361°Sport",
      category: "Shoes"
    },
    {
      id: 42,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/14226041506/STU_1517_-cr-450x672.jpg",
      name: "Mini Skirt",
      price: "US $6.71",
      originalPrice: "US $9.59",
      discount: 30,
      brand: "ZANDO",
      category: "Clothing"
    },
    {
      id: 43,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/14226031497/STU_1389-cr-450x672.jpg",
      name: "Cropped T-Shirt With Printed",
      price: "US $6.71",
      originalPrice: "US $9.59",
      discount: 30,
      category: "Clothing"
    },
    {
      id: 44,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/14226011471/H7_03563-cr-450x672.jpg",
      name: "Girl Romper",
      price: "US $8.47",
      originalPrice: "US $10.59",
      brand: "ZANDO",
      category: "Clothing"
    },
    {
      id: 45,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/14225101431/H7_03552-cr-450x672.jpg",
      name: "Knitted Fitted Cardigan",
      price: "US $13.27",
      originalPrice: "US $16.59",
      discount: 20,
      brand: "ZANDO",
      category: "Clothing"
    },
    {
      id: 46,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-05/5472511002%20WH/5472511002%20PP/2-cr-450x672.jpg",
      name: "Short-Sleeve Graphic Tee",
      price: "US $12.76",
      originalPrice: "US $15.95",
      discount: 20,
      brand: "361°Sport",
      category: "Shoes"
    },
    {
      id: 47,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-05/5412511012%20PP/5472508001/2-cr-450x672.jpg",
      name: "Hoodie With Half-Zip",
      price: "US $23.51",
      originalPrice: "US $33.59",
      discount: 20,
      brand: "ZANDO",
      category: "Clothing"
    },
    {
      id: 48,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/products/2026-05/5412508002/172A1774%20copy.jpg",
      name: "Regular Strip Shorts",
      price: "US $17.21",
      originalPrice: "US $24.59",
      discount: 30,
      brand: "361°Sport",
      category: "Clothing"
    },
    {
      id: 49,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-05/54142508001/2-cr-450x672.jpg",
      name: "Pullover Hoodie",
      price: "US $12.64",
      originalPrice: "US $31.59",
      discount: 60,
      brand: "361°Sport",
      category: "Clothing"
    },
    {
      id: 50,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-02/14225101456/TAKK8743-cr-450x672.jpg",
      name: "Regular T-Shirts",
      price: "US $10.47",
      originalPrice: "US $14.95",
      discount: 30,
      brand: "ZANDO",
      category: "Clothing"
    },
    {
      id: 51,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/products/2026-04/53112511017/STU_6156.jpg",
      price: "US $25.46",
      originalPrice: "US $9.95",
      discount: 30,
      brand: "361°Sport",
      category: "Accessories"
    },
    {
      id: 52,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-04/5582507121/AV8A8835-cr-450x672.jpg",
      name: "Multi Pocket School Backpack",
      price: "US $34.71",
      originalPrice: "US $49.59",
      discount: 30,
      brand: "361°Sport",
      category: "Accessories"
    },
    {
      id: 53,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-04/5582507122/AV8A8825-cr-450x672.jpg",
      name: "Multi Pocket School Backpack",
      price: "US $25.17",
      originalPrice: "US $35.95",
      discount: 60,
      brand: "361°Sport",
      category: "Clothing"
    },
    {
      id: 54,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-04/14225121486/PTAK7964-cr-450x672.jpg",
      name: "Karo Jumpsuit",
      price: "US $4.24",
      originalPrice: "US $10.59",
      discount: 30,
      brand: "ZANDO",
      category: "Clothing"
    },
    {
      id: 55,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-03/1322505329/13225111338/13225121333/13225121334/13226011347/14225101434/H7_00236-cr-450x672.jpg",
      name: "Sweatshirt With Ruffled Flutter Sleeves",
      price: "US $7.55",
      originalPrice: "US $12.59",
      discount: 40,
      brand: "ZANDO",
      category: "Clothing"
    },
    {
      id: 56,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-02/14225081390/TAKK9849-cr-450x672.jpg",
      name: "Coquette Tank Top",
      price: "US $5.57",
      originalPrice: "US $7.95",
      discount: 30,
      brand: "ZANDO",
      category: "Clothing"
    },
    {
      id: 57,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-04/14226011463/H7_00622-cr-450x672.jpg",
      name: "Coquette Tank Top",
      price: "US $6.97",
      originalPrice: "US $9.95",
      discount: 30,
      brand: "ZANDO",
      category: "Clothing"
    },
    {
      id: 58,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-02/14225101459/TAKK9357-cr-450x672.jpg",
      name: "Floral Tank Top",
      price: "US $6.01",
      originalPrice: "US $8.59",
      discount: 30,
      brand: "ZANDO",
      category: "Clothing"
    },
    {
      id: 59,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-02/14225101442/TAKK9418-cr-450x672.jpg",
      name: "Laced Cheongsam Top",
      price: "US $8.11",
      originalPrice: "US $11.59",
      discount: 50,
      brand: "ZANDO",
      category: "Clothing"
    },
    {
      id: 60,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2025-09/1422507929/ZD__2580-cr-450x672.jpg",
      name: "Regular Blouse",
      price: "US $6.35",
      originalPrice: "US $10.59",
      discount: 40,
      brand: "ZANDO",
      category: "Clothing"
    },
    {
      id: 61,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-02/14225111472/TAKK8647-cr-450x672.jpg",
      name: "Floral Mini Dress",
      price: "US $8.81",
      originalPrice: "US $12.59",
      discount: 30,
      brand: "ZANDO",
      category: "Dresses"
    },
    {
      id: 62,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/products/2026-02/14225101447/TAKK7833.jpg",
      name: "Mini Cheongsam Dress",
      price: "US $10.47",
      originalPrice: "US $14.95",
      discount: 30,
      brand: "ZANDO",
      category: "Dresses"
    },
    {
      id: 63,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2025-08/1422503867/ZANDOKID11.08.20255420-cr-450x672.jpg",
      name: "Mini Bubble Dress",
      price: "US $6.30",
      originalPrice: "US $12.59",
      discount: 50,
      brand: "ZANDO",
      category: "Dresses"
    },
    {
      id: 64,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-03/14225111469/H7_06733-cr-450x672.jpg",
      name: "Floral Dress",
      price: "US $5.04",
      originalPrice: "US $12.59",
      discount: 60,
      brand: "ZANDO",
      category: "Dresses"
    },
  ];

  // Helper to clean category titles
  const getBrandFromCategory = (catString) => {
    if (!catString) return "";
    return catString.toLowerCase();
  };

  // Extract pure float values from currency strings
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

  // Toggles item within selected brands array
  const handleBrandClick = (brand) => {
    if (selectedBrands.includes(brand)) {
      setSelectedBrands(selectedBrands.filter((item) => item !== brand));
    } else {
      setSelectedBrands([...selectedBrands, brand]);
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

  // Calculate category counts
  const getCategoryCount = (categoryName) => {
    const count = categoryItems.filter(item => {
      const itemCategory = item.category ? item.category.toLowerCase() : "";
      const searchCategory = categoryName.toLowerCase().trim();
      return itemCategory === searchCategory;
    }).length;
    return count;
  };

  // Calculate brand counts
  const getBrandCount = (brandName) => {
    const count = categoryItems.filter(item => {
      const itemBrand = item.brand ? item.brand.toLowerCase() : "";
      const searchBrand = brandName.toLowerCase().trim();
      return itemBrand === searchBrand;
    }).length;
    return count;
  };

  // Get categories with counts
  const categories = [
    `Clothing(${getCategoryCount("Clothing")})`,
    `Shoes(${getCategoryCount("Shoes")})`,
    `Dresses(${getCategoryCount("Dresses")})`,
    `Accessories(${getCategoryCount("Accessories")})`
  ];

  // Get brands with counts
  const brands = [
    `ZANDO(${getBrandCount("ZANDO")})`,
    `361°Sport(${getBrandCount("361°Sport")})`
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

  // Match items against all current selected category filters
  const matchesFilter = (product) => {
    const price = cleanPriceValue(product.price);

    // Price range filter
    if (price < minPrice || price > maxPrice) return false;

    // Category filter
    if (selectedCategories.length > 0) {
      const categoryMatch = selectedCategories.some((cat) => {
        const productCategory = product.category ? product.category.toLowerCase() : "";
        const targetCategory = cat.toLowerCase().replace(/\(\d+\)/, "").trim();

        if (targetCategory === "shoes") {
          return productCategory === "shoes" || productCategory === "shoe";
        }
        if (targetCategory === "clothing") {
          return productCategory === "clothing";
        }
        if (targetCategory === "dresses") {
          return productCategory === "dresses" || productCategory === "dress";
        }
        if (targetCategory === "accessories") {
          return productCategory === "accessories" || productCategory === "accessory";
        }
        return productCategory === targetCategory;
      });
      if (!categoryMatch) return false;
    }

    // Brand filter
    if (selectedBrands.length > 0) {
      const brandMatch = selectedBrands.some((brand) => {
        const productBrand = product.brand ? product.brand.toLowerCase() : "";
        const targetBrand = brand.toLowerCase().replace(/\(\d+\)/, "").trim();
        return productBrand === targetBrand;
      });
      if (!brandMatch) return false;
    }

    return true;
  };

  // Filter lists first, then run sort mutations
  const filteredItems = applySorting(categoryItems.filter(matchesFilter));

  // Size options
  const sizeOptions = [
    "22", "23", "28", "29", "30", "31", "32", "33", "34", "35", "36", "37", "38",
    "130", "140", "150", "160",
    "3-4", "Free size",
    "2-3Y", "3-4Y", "4-5Y", "5-6Y", "6-7Y", "7-8Y", "8-10Y", "8-9Y", "9-10Y",
    "10-11Y", "10-12Y", "11-12Y", "12-13Y", "14-15Y", "21"
  ];

  // Color options
  const colorOptions = [
    { name: "Black", hex: "#000000" },
    { name: "Blue", hex: "#0000FF" },
    { name: "Brown", hex: "#A52A2A" },
    { name: "Cream", hex: "#FFFAF0" },
    { name: "Gray", hex: "#CCCCCC" },
    { name: "Green", hex: "#008000" },
    { name: "Pink", hex: "#FFC0CB" },
    { name: "Printed", hex: "#linear-gradient" },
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
            Girls ({filteredItems.length} Items)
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

              {/* Sort by Section */}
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

              {/* Brand Section */}
              <div>
                <h3 className="font-semibold text-black text-[26px] mb-4">Brand</h3>
                <div className="space-y-1">
                  {brands.map((brand) => {
                    const isSelected = selectedBrands.includes(brand);
                    return (
                      <label key={brand} className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={() => handleBrandClick(brand)}
                          className="accent-black w-4 h-4"
                        />
                        <span>{brand}</span>
                      </label>
                    );
                  })}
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

                  {/* Visual Track Line background */}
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
                <div className="font-normal grid grid-cols-4 gap-2 text-center text-[14px]">
                  {sizeOptions.map((size) => (
                    <div
                      key={size}
                      className="border border-gray-200 py-2 px-1 rounded hover:border-black cursor-pointer transition-colors bg-white text-black"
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
                  setSelectedBrands([]);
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
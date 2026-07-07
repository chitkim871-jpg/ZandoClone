import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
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
          className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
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

        {/* Price and Heart Layout Swap to match image */}
        <div className="flex items-center justify-between order-1">
          <div className="flex items-center gap-2">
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

  const categories = [
    "TEN11 (128)", "ZANDO (94)", "GATONI (90)", "361° Sport (28)",
    "ROUTINE (28)", "SLY (25)", "LIDER (16)", "RVB (10)",
    "FNOS (11)", "INSANE Clo (11)", "Ripofff (9)", "KMC.STU (9)",
    "HEALING MESH (7)", "ABOUT BROTHERHOOD (6)", "TRIGGER CLUB(6)", "LASOL(6)",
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
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-07/22225121882/STU_2786-cr-450x672.jpg",
      name: "Classic Straight Denim",
      price: "US $24.50",
      brand: "ROUTINE",
      colors: [],
    },
    {
      id: 8,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-07/5262511025/STU_2709-cr-450x672.jpg",
      name: "Urban Track Pants",
      price: "US $29.95",
      brand: "361° Sport",
      colors: ["#000000"],
    },
    {
      id: 9,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-07/2212512005/PTAK3499-cr-450x672.jpg",
      name: "Minimalist Ribbed Tee",
      price: "US $6.99",
      originalPrice: "US $8.99",
      discount: 22,
      brand: "SLY",
      colors: ["#FEF9E7", "#6E2C00"],
    },
    {
      id: 10,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-07/22226022130/STU_2973-cr-450x672.jpg",
      name: "A-Line Cargo Skirt",
      price: "US $21.00",
      brand: "LIDER",
      colors: [],
    },
    {
      id: 11,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-07/22225121882/STU_2786-cr-450x672.jpg",
      name: "Vintage Loose Jeans",
      price: "US $26.00",
      brand: "RVB",
      colors: [],
    },
    {
      id: 12,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-07/5262511025/STU_2709-cr-450x672.jpg",
      name: "Comfy Training Sweatpants",
      price: "US $32.00",
      brand: "361° Sport",
      colors: ["#7F8C8D"],
    },
    {
      id: 13,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-07/2212512005/PTAK3499-cr-450x672.jpg",
      name: "V-Neck Knit Crop Top",
      price: "US $11.00",
      brand: "FNOS",
      colors: ["#FBFCFC"],
    },
    {
      id: 14,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-07/22226022130/STU_2973-cr-450x672.jpg",
      name: "Chic Wrap Mini Skirt",
      price: "US $16.50",
      brand: "INSANE Clo",
      colors: [],
    },
    {
      id: 15,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-07/22225121882/STU_2786-cr-450x672.jpg",
      name: "Relaxed Fit Denim Trouser",
      price: "US $22.95",
      brand: "Ripofff",
      colors: [],
    },
    {
      id: 16,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-07/5262511025/STU_2709-cr-450x672.jpg",
      name: "Streetwear Cargo Joggers",
      price: "US $38.00",
      brand: "KMC.STU",
      colors: ["#000000"],
    },
  ];

  // Section 2: 14 Products (Total: 16 + 14 = 30)
  const midSectionItems = [
    {
      id: 17,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/75126041368/JOTOYS%20(8)-cr-450x672.jpg",
      name: "Collar Polo Shirt",
      price: "US $23.95",
      brand: "TEN11",
      colors: ["#4B5563"],
    },
    {
      id: 18,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/75126041369/JOTOYS%20(7)-cr-450x672.jpg",
      name: "Oversized Earth Tee",
      price: "$6.99",
      brand: "ZANDO",
      colors: ["#8B4513", "#EDC8AF"],
    },
    {
      id: 19,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/75126041368/JOTOYS%20(8)-cr-450x672.jpg",
      name: "Retro Stripe Knit Polo",
      price: "US $21.50",
      brand: "GATONI",
      colors: ["#4B5563"],
    },
    {
      id: 20,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/75126041369/JOTOYS%20(7)-cr-450x672.jpg",
      name: "Heavyweight Boxy Tee",
      price: "$9.50",
      brand: "ROUTINE",
      colors: ["#1F2937"],
    },
    {
      id: 21,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/75126041368/JOTOYS%20(8)-cr-450x672.jpg",
      name: "Classic Summer Polo",
      price: "US $18.00",
      brand: "HEALING MESH",
      colors: [],
    },
    {
      id: 22,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/75126041369/JOTOYS%20(7)-cr-450x672.jpg",
      name: "Graphic Streetwear Tee",
      price: "$12.99",
      brand: "ABOUT BROTHERHOOD",
      colors: ["#8B4513"],
    },
    {
      id: 23,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/75126041368/JOTOYS%20(8)-cr-450x672.jpg",
      name: "Smart Casual Cotton Polo",
      price: "US $25.00",
      brand: "TRIGGER CLUB",
      colors: ["#4B5563"],
    },
    {
      id: 24,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/75126041369/JOTOYS%20(7)-cr-450x672.jpg",
      name: "Vintage Washed Tee",
      price: "$14.50",
      brand: "LASOL",
      colors: ["#EDC8AF"],
    },
    {
      id: 25,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/75126041368/JOTOYS%20(8)-cr-450x672.jpg",
      name: "Premium Pique Polo",
      price: "US $27.95",
      brand: "TEN11",
      colors: ["#4B5563"],
    },
    {
      id: 26,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/75126041369/JOTOYS%20(7)-cr-450x672.jpg",
      name: "Loose Fit Daily Pocket Tee",
      price: "$8.00",
      brand: "ZANDO",
      colors: ["#1F2937"],
    },
    {
      id: 27,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/75126041368/JOTOYS%20(8)-cr-450x672.jpg",
      name: "Athletic Breathable Polo",
      price: "US $22.00",
      brand: "361° Sport",
      colors: [],
    },
    {
      id: 28,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/75126041369/JOTOYS%20(7)-cr-450x672.jpg",
      name: "Acid Wash Pump Tee",
      price: "$16.00",
      brand: "SLY",
      colors: ["#8B4513"],
    },
    {
      id: 29,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/75126041368/JOTOYS%20(8)-cr-450x672.jpg",
      name: "Essential Court Polo",
      price: "US $19.95",
      brand: "LIDER",
      colors: ["#4B5563"],
    },
    {
      id: 30,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/75126041369/JOTOYS%20(7)-cr-450x672.jpg",
      name: "Basic Crewneck Tee",
      price: "$5.99",
      brand: "RVB",
      colors: ["#EDC8AF"],
    },
  ];

  return (
    <>
      {/* Filter and Category Slider Navigation */}
      <div className="w-full bg-white sticky top-0 z-10">
        <div className="max-w-7xl mx-auto flex items-center gap-3 py-4 px-4 sm:px-6 font-['Helvetica',sans-serif] text-[16px] font-normal leading-[25.144px] tracking-normal normal-case text-[rgba(0,0,0,0.85)]">
          <span className="hidden md:block whitespace-nowrap leading-[25.144px] tracking-normal normal-case">
            New In (444 Items)
          </span>

          <button className="flex items-center justify-center gap-1.5 h-[40px] px-4 border-2 border-black rounded-[4px] bg-white hover:bg-gray-50 transition-colors select-none">
            <svg width="16" height="12" viewBox="0 0 16 12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="text-black">
              <line x1="1" y1="2" x2="15" y2="2" />
              <line x1="3.5" y1="6" x2="12.5" y2="6" />
              <line x1="6" y1="10" x2="10" y2="10" />
            </svg>
            <span className="text-[16px] font-medium text-black leading-[25.144px] tracking-normal normal-case">
              Filter
            </span>
          </button>

          <div className="flex flex-1 items-center overflow-hidden">
            <button onClick={() => scroll("left")} className="mr-2 flex h-11 w-8 items-center justify-center hover:text-black transition-colors">
              <ChevronLeft size={25} />
            </button>
            <div ref={scrollRef} className="flex items-center gap-2 flex-1 overflow-x-auto scroll-smooth" style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}>
              {categories.map((cat) => (
                <button key={cat} className="flex items-center justify-center h-11 px-4 whitespace-nowrap rounded-md border border-gray-200 text-[16px] font-normal leading-[25.144px] tracking-normal normal-case hover:border-black hover:bg-gray-50 transition-colors flex-shrink-0">
                  {cat}
                </button>
              ))}
            </div>
            <button onClick={() => scroll("right")} className="ml-2 flex h-11 w-8 items-center justify-center hover:text-black transition-colors">
              <ChevronRight size={25} />
            </button>
          </div>

          <button className="flex items-center gap-2 h-[42px] px-4 border border-[#d9d9d9] rounded-[6px] bg-white text-[#000000] hover:border-black transition-colors duration-200 select-none">
            <svg width="11" height="14" viewBox="0 0 11 14" fill="currentColor" className="text-black">
              <path d="M5.5 0L10.5 5H0.5L5.5 0Z" />
              <path d="M5.5 14L0.5 9H10.5L5.5 14Z" />
            </svg>
            <span className="text-[16px] font-normal text-black leading-[25.144px] tracking-normal normal-case">
              Sort by: Recommend
            </span>
          </button>
        </div>
      </div>

      {/* Section 1: New In Products */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-7 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-5 gap-y-8">
        {newInItems.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {/* Center Black Banner */}
      <div className="w-full bg-black text-white text-center py-3.5 text-xs tracking-widest font-medium my-6 uppercase select-none">
        ✦ View More Products ✦
      </div>

      {/* Section 2: Mid Section Products */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-7 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-5 gap-y-8 mb-16">
        {midSectionItems.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      <Footer />
    </>
  );
}
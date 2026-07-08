import { useState } from "react";
import CategoryCard from "../components/CategoryCard";
import Footer from "../components/Footer";

export default function Kids() {
  const [activeCategory, setActiveCategory] = useState("Clothing");

  // Filter button
  const categories = [
    { name: "Clothing", count: "98" },
    { name: "Shoes", count: "44+" },
    { name: "Accessories", count: "3" },
  ];

  // Sortby
  const sortOptions = [
    "Recommend",
    "New Items",
    "Price: Low to High",
    "Price: High to Low",
    "Best Selling",
    "Customer Rating",
  ];

  const categoryItems = [
    {
      id: 1,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/products/2026-06/13226021347/PTAK0071.jpg",
      name: "Casual Sneakers",
      price: "US $11.67",
      originalPrice: "US $14.59",
      discount: 20,
      brand: "ZANDO",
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
    },
    {
      id: 5,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2025-08/1322504292%20REPLACE/ZANDOKID11.08.20255349-cr-450x672.jpg",
      name: "Regular Polo Shirt",
      price: "US $3.89",
      originalPrice: "US $12.95",
      discount: 70,
      brand: "ZANDO",
    },
    {
      id: 6,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2025-08/1322506321/ZANDOKID11.08.20255129-cr-450x672.jpg",
      name: "Regular T-Shirt",
      price: "US $2.09",
      originalPrice: "US $6.95",
      discount: 70,
      brand: "ZANDO",
    },
    {
      id: 7,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2025-09/1322507344/ZD__1932-cr-450x672.jpg",
      name: "Regular Dennim Shorts",
      price: "US $3.89",
      originalPrice: "US $12.95",
      discount: 70,
      brand: "ZANDO",
    },
    {
      id: 8,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2025-09/53112509002/ZD__5483-cr-450x672.jpg",
      name: "Casual Sneakers",
      price: "US $11.95",
      originalPrice: "US $37.95",
      discount: 68.51,
      brand: "361°Sport",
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
    },
    {
      id: 10,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2025-09/53242509001/ZD__5406-cr-450x672.jpg",
      name: "Anti Slip Sneakers",
      price: "US $7.95",
      originalPrice: "US $24.59",
      discount: 67.67,
      brand: "361°Sport",
    },
    {
      id: 11,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2025-09/53132509023/ZD__5518-cr-450x672.jpg",
      name: "Casual Sneakers",
      price: "US $9.95",
      originalPrice: "US $30.59",
      discount: 67.47,
      brand: "361°Sport",
    },
    {
      id: 12,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2025-09/53112509001/ZD__5458-cr-450x672.jpg",
      name: "Casual Sneakers",
      price: "US $9.95",
      originalPrice: "US $29.95",
      discount: 66.78,
      brand: "361°Sport",
    },
    {
      id: 13,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2025-09/53222509012/ZD__5526-cr-450x672.jpg",
      name: "Running Sneakers",
      price: "US $11.95",
      originalPrice: "US $33.95",
      discount: 64.8,
      brand: "361°Sport",
    },
    {
      id: 14,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2025-09/53222509014/ZD__5504-cr-450x672.jpg",
      name: "Casual Sneakers",
      price: "US $9.95",
      originalPrice: "US $26.95",
      discount: 63.08,
      brand: "361°Sport",
    },
    {
      id: 15,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/products/2025-09/53222509016/ZD__5511.jpg",
      name: "Running Sneakers",
      price: "US $9.95",
      originalPrice: "US $26.95",
      discount: 63.08,
      brand: "361°Sport",
    },
    {
      id: 16,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2025-09/53132509029/ZD__6148-cr-450x672.jpg",
      name: "Regular T-Shirt",
      price: "US $3.18",
      originalPrice: "US $7.95",
      discount: 60,
      brand: "ZANDO",
    },
    {
      id: 17,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2025-09/53132509025/ZD__6100-cr-450x672.jpg",
      name: "Open Toe Sandals",
      price: "US $17.30",
      originalPrice: "US $34.59",
      discount: 50,
      brand: "361°Sport",
    },
    {
      id: 18,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2025-09/53242509003/ZD__5412-cr-450x672.jpg",
      name: "Regular T-Shirts",
      price: "US $3.80",
      originalPrice: "US $7.59",
      discount: 50,
      brand: "ZANDO",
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
    },
    {
      id: 20,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2025-08/1322503238/ZANDOKID11.08.20255543-cr-450x672.jpg",
      name: "Regular Hooded Jacket",
      price: "US $7.80",
      originalPrice: "US $15.59",
      discount: 60,
      brand: "ZANDO",
    },
    {
      id: 21,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2025-07/5372411003/SHOES0282-cr-450x672.jpg",
      name: "Sweat Shirt With Zip",
      price: "US $5.80",
      originalPrice: "US $11.59",
      discount: 50,
      brand: "ZANDO",
    },
    {
      id: 22,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2025-08/1322503243/zando%20kids2674-cr-450x672.jpg",
      name: "Big 3 Slippers",
      price: "US $11.95",
      originalPrice: "US $20.59",
      discount: 41.96,
      brand: "361°Sport",
    },
    {
      id: 23,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2025-08/11225061096/zando%20kids2740-cr-450x672.jpg",
      name: "Regular T-Shirts With Print",
      price: "US $7.17",
      originalPrice: "US $11.95",
      discount: 40,
      brand: "ZANDO",
    },
    {
      id: 24,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-03/1322510410/H7_06600-cr-450x672.jpg",
      name: "Regular Cargo Shorts",
      price: "US $7.55",
      originalPrice: "US $12.59",
      discount: 40,
      brand: "ZANDO",
    },
    {
      id: 25,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/products/2025-09/53132509025/ZD__6100.jpg",
      name: "Regular Cargo Shorts",
      price: "US $7.55",
      originalPrice: "US $12.59",
      discount: 40,
      brand: "ZANDO",
    },
    {
      id: 26,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/products/2025-09/53242509003/ZD__5412.jpg",
      name: "Regular Cargo Shorts",
      price: "US $7.55",
      originalPrice: "US $12.59",
      discount: 40,
      brand: "ZANDO",
    },
    {
      id: 27,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-03/14225081354/H7_06789-cr-450x672.jpg",
      name: "Skateboarding Sneakers",
      price: "US $19.88",
      originalPrice: "US $30.59",
      discount: 35,
      brand: "361°Sport",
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
    },
    {
      id: 29,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2025-08/53112503005/ZANDO210820259017-cr-450x672.jpg",
      name: "Skateboarding Sneakers",
      price: "US $19.88",
      originalPrice: "US $30.59",
      discount: 35,
      brand: "361°Sport",
    },
    {
      id: 30,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2025-08/53112503007/ZD__0014-cr-450x672.jpg",
      name: "Sweatshirt With Printed",
      price: "US $20.53",
      originalPrice: "US $31.59",
      discount: 35,
      brand: "361°Sport",
    },
    {
      id: 31,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2025-09/53112503006/ZD__0003-cr-450x672.jpg",
      name: "Regular Sweatshirt",
      price: "US $18.82",
      originalPrice: "US $28.95",
      discount: 35,
      brand: "361°Sport",
    },
    {
      id: 32,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2025-11/53112505017/ZD__9376-cr-450x672.jpg",
      name: "Sweat Shirt With Zip",
      price: "US $23.37",
      originalPrice: "US $35.95",
      discount: 35,
      brand: "361°Sport",
    },
    {
      id: 33,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2025-12/53132505011/ZD__9357-cr-450x672.jpg",
      name: "Sport Life Jacket",
      price: "US $29.22",
      originalPrice: "US $44.95",
      discount: 35,
      brand: "361°Sport",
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
    },
    {
      id: 36,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/products/2026-04/5312508008/5312508008/H7_00570.jpg",
      name: "Sweat Shirt With Zip",
      price: "US $23.37",
      originalPrice: "US $35.95",
      discount: 35,
      brand: "361°Sport",
    },
    {
      id: 37,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/products/2026-04/5312508005/H7_00275.jpg",
      name: "Sport Life Jacket",
      price: "US $29.22",
      originalPrice: "US $44.95",
      discount: 35,
      brand: "361°Sport",
    },
    {
      id: 38,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/products/2026-04/53142508002/H7_00472.jpg",
      name: "Sweat Shirt With Zip",
      price: "US $21.83",
      originalPrice: "US $33.59",
      discount: 35,
      brand: "361°Sport",
    },
    {
      id: 39,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/products/2026-04/53142508005/H7_00632.jpg",
      name: "Sport Life Jacket",
      price: "US $24.67",
      originalPrice: "US $37.95",
      discount: 35,
      brand: "361°Sport",
    },
    {
      id: 40,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/products/2026-05/5312508001%20purple/1.jpg",
      name: "Graphic Sweatshirt",
      price: "US $13.38",
      originalPrice: "US $20.59",
      discount: 35,
      brand: "361°Sport",
    },
  ];

  return (
    <div className="min-h-screen bg-[#f5f5f5] flex justify-center ">
      <div className="w-330.5 bg-white ">
        <div className="flex items-center justify-between h-15">
          {/* Left */}
          <div className="flex items-center gap-3">
            <h1 className="text-[16px] font-normal">
              Boys
              <span className="ml-1">(145 Items)</span>
            </h1>

            <button className="h-9 px-5 border border-gray-300 rounded text-[16px]">
              ☰ Filter
            </button>

            {categories.map((category) => (
              <button
                key={category.name}
                onClick={() => setActiveCategory(category.name)}
                className={`h-9 px-5 rounded border transition-colors ${activeCategory === category.name
                    ? "bg-black text-white border-black"
                    : "bg-white text-black border-gray-300 hover:bg-gray-100"
                  }`}
              >
                {category.name} ({category.count})
              </button>
            ))}
          </div>

          {/* Sortby */}
          <div className="relative group w-56">
            <button className="h-9 px-5 border border-gray-300 rounded text-[16px] bg-white hover:bg-gray-50 transition-all duration-2000">
              ⇅ Sort by: Recommend
            </button>

            <div className="absolute right-0 top-full mt-1 hidden group-hover:block w-56 bg-white border border-gray-300 rounded-md shadow-lg z-50">
              {sortOptions.map((option) => (
                <button
                  key={option}
                  className="block w-full px-4 py-2 text-left text-[15px] hover:bg-gray-100 "
                >
                  {option}
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className="flex flex-wrap gap-2 p-4">
          {categoryItems.map((item) => (
            <CategoryCard key={item.id} product={item} />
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
import { useState } from "react";
import CategoryCard from "../components/CategoryCard";
export default function Kids() {
  const [activeCategory, setActiveCategory] = useState("Toys");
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
      price: 11.67,
      originalPrice: 14.59,
      discount: 20,
      brand: "ZANDO",
     
    },
    {
      id: 2,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/products/2026-06/13226021349/PTAK0015.jpg",
      name: "Casual Sneakers",
      price: 12.76,
      originalPrice: 15.95,
      discount: 20,
      brand: "ZANDO",
      colors: ["#ffffff", "#000000"],
    },
    {
      id: 3,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/13226021346/PTAK0039-cr-450x672.jpg",
      name: "Velcro Court Sneakers",
      price: 12.76,
      originalPrice: 15.95,
      discount: 20,
      brand: "ZANDO",
      colors: ["#2F4F4F", "#A9A9A9"],
    },
    {
      id: 4,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/13226021350/PTAK0243%20copy-cr-450x672.jpg",
      name: "Kids Monster Truck Sandals",
      price: 10.07,
      originalPrice: 12.59,
      discount: 20,
      brand: "ZANDO",
      colors: ["pink", "black"],
    },
    {
      id: 5,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2025-08/1322504292%20REPLACE/ZANDOKID11.08.20255349-cr-450x672.jpg",
      name: "Regular Polo Shirt",
      price: 3.89,
      originalPrice: 12.95,
      discount: 70,
      brand: "ZANDO",

    },
    {
      id: 6,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2025-08/1322506321/ZANDOKID11.08.20255129-cr-450x672.jpg",
      name: "Regular T-Shirt",
      price: 2.09,
      originalPrice: 6.95,
      discount: 70,
      brand: "ZANDO",
  
    },
    {
      id: 7,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2025-09/1322507344/ZD__1932-cr-450x672.jpg",
      name: "Regular Dennim Shorts",
      price: 3.89,
      originalPrice: 12.95,
      discount: 70,
      brand: "ZANDO",
  
    },
    {
      id: 8,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2025-09/53112509002/ZD__5483-cr-450x672.jpg",
      name: "Casual Sneakers",
      price: 11.95,
      originalPrice: 37.95,
      discount: 68.51,
      brand: "361°Sport",
  
    },
    {
      id: 9,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2025-09/53222509015/ZD__5490-cr-450x672.jpg",
      name: "River Trekking Sneakers",
      price: 11.95,
      originalPrice: 37.95,
      discount: 68.51,
      brand: "361°Sport",
      colors: ["pink", "black"],
    },
    {
      id: 10,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2025-09/53242509001/ZD__5406-cr-450x672.jpg",
      name: "Anti Slip Sneakers",
      price: 7.95,
      originalPrice: 24.59,
      discount: 67.67,
      brand: "361°Sport",
      colors: ["pink", "black"],
    },
    {
      id: 11,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2025-09/53132509023/ZD__5518-cr-450x672.jpg",
      name: "Casual Sneakers",
      price: 9.95,
      originalPrice: 30.59,
      discount: 67.47,
      brand: "361°Sport",
      colors: ["pink", "black"],
    },
    {
      id: 12,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2025-09/53112509001/ZD__5458-cr-450x672.jpg",
      name: "Casual Sneakers",
      price: 9.95,
      originalPrice: 29.95,
      discount: 66.78,
      brand: "361°Sport",
      colors: ["pink", "black"],
    },
    {
      id: 13,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2025-09/53222509012/ZD__5526-cr-450x672.jpg",
      name: "Running Sneakers",
      price: 11.95,
      originalPrice: 33.95,
      discount: 64.8,
      brand: "361°Sport",
      colors: ["pink", "black"],
    },
    {
      id: 14,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2025-09/53222509014/ZD__5504-cr-450x672.jpg",
      name: "Casual Sneakers",
      price: 9.95,
      originalPrice: 26.95,
      discount: 63.08,
      brand: "361°Sport",
      colors: ["pink", "black"],
    },
    {
      id: 15,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/products/2025-09/53222509016/ZD__5511.jpg",
      name: "Running Sneakers",
      price: 9.95,
      originalPrice: 26.95,
      discount: 63.08,
      brand: "361°Sport",
      colors: ["pink", "black"],
    },
    {
      id: 16,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2025-09/53132509029/ZD__6148-cr-450x672.jpg",
      name: "Regular T-Shirt",
      price: 3.18,
      originalPrice: 7.95,
      discount: 60,
      brand: "ZANDO",
      colors: ["pink", "black"],
    },
    {
      id: 17,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2025-09/53132509025/ZD__6100-cr-450x672.jpg",
      name: "Open Toe Sandals",
      price: 17.30,
      originalPrice: 34.59,
      discount: 50,
      brand: "361°Sport",

    },
    {
      id: 18,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2025-09/53242509003/ZD__5412-cr-450x672.jpg",
      name: "Regular T-Shirts",
      price: 3.80,
      originalPrice: 7.59,
      discount: 50,
      brand: "ZANDO",

    },
    {
      id: 19,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2025-09/53112509010/ZD__6178-cr-450x672.jpg",
      name: "Regular T-Shirt",
      price: 4.30,
      originalPrice: 8.59,
      discount: 50,
      brand: "ZANDO",
    
    },
    {
      id: 20,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2025-08/1322503238/ZANDOKID11.08.20255543-cr-450x672.jpg",
      name: "Regular Hooded Jacket",
      price: 7.80,
      originalPrice: 15.59,
      discount: 60,
      brand: "ZANDO",
   
    },
    {
      id: 21,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2025-07/5372411003/SHOES0282-cr-450x672.jpg",
      name: "Sweat Shirt With Zip",
      price: 5.80,
      originalPrice: 11.59,
      discount: 50,
      brand: "ZANDO",
   
    },
    {
      id: 22,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2025-08/1322503243/zando%20kids2674-cr-450x672.jpg",
      name: "Big 3 Slippers",
      price: 11.95,
      originalPrice: 20.59,
      discount: 41.96,
      brand: "361°Sport",
      colors: ["pink", "black"],
    },
    {
      id: 23,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2025-08/11225061096/zando%20kids2740-cr-450x672.jpg",
      name: "Regular T-Shirts With Print",
      price: 7.17,
      originalPrice: 11.95,
      discount: 40,
      brand: "ZANDO",
   
    },
    {
      id: 24,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-03/1322510410/H7_06600-cr-450x672.jpg",
      name: "Regular Cargo Shorts",
      price: 7.55,
      originalPrice: 12.59,
      discount: 40,
      brand: "ZANDO",
      colors: ["pink", "black"],
    },
    {
      id: 25,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-03/1322510418/H7_06863-cr-450x672.jpg",
      name: "Skateboarding Sneakers",
      price: 18.35,
      originalPrice: 30.59,
      discount: 40,
      brand: "361°Sport",
      colors: ["pink", "black"],
    },
    {
      id: 26,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2025-06/5572411002/shoes10039-cr-450x672.jpg",
      name: "Skateboarding Sneakers",
      price: 22.77,
      originalPrice: 37.95,
      discount: 40,
      brand: "361°Sport",
      colors: ["pink", "black"],
    },
    {
      id: 27,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2025-09/1322507351/ZD__1940-cr-450x672.jpg",
      name: "Running Sneakers",
      price: 14.75,
      originalPrice: 24.59,
      discount: 40,
      brand: "361°Sport",
      colors: ["pink", "black"],
    },
    {
      id: 28,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2025-09/1322506334/ZD__1918-cr-450x672.jpg",
      name: "Straight Leg Trouser With Elastic WaistbandRegular T-Shirts With Print",
      price: 6.95,
      originalPrice: 11.59,
      discount: 40,
      brand: "ZANDO",
      colors: ["pink", "black"],
    },
    {
      id: 29,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2025-12/53112505021/ZD__9388-cr-450x672.jpg",
      name: "Stripe Polo Shirt",
      price: 7.17,
      originalPrice: 11.95,
      discount: 40,
      brand: "ZANDO",
   
    },
    {
      id: 30,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-02/53112508015/TAKK8153-cr-450x672.jpg",
      name: "Graphic Sweatshirt",
      price: 26.97,
      originalPrice: 44.95,
      discount: 40,
      brand: "361°Sport",
      colors: ["pink", "black"],
    },
    {
      id: 31,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-03/56112508003/TAKK8121-cr-450x672.jpg",
      name: "Skateboarding Sneakers",
      price: 22.07,
      originalPrice: 33.95,
      discount: 35,
      brand: "361°Sport",
    
    },
    {
      id: 32,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-03/1322510386/H7_06603-cr-450x672.jpg",
      name: "Skateboarding Sneakers",
      price: 19.88,
      originalPrice: 30.59,
      discount: 35,
      brand: "361°Sport",
  
    },
    {
      id: 33,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-03/14225081354/H7_06789-cr-450x672.jpg",
      name: "Skateboarding Sneakers",
      price: 19.88,
      originalPrice: 30.59,
      discount: 35,
      brand: "361°Sport",
      colors: ["pink", "black"],
    },
    {
      id: 34,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-05/5312508009/1-cr-450x672.jpg",
      name: "Lifestyle Sneakers",
      price: 22.07,
      originalPrice: 33.95,
      discount: 35,
      brand: "361°Sport",
   
    },
    {
      id: 35,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2025-08/53112503005/ZANDO210820259017-cr-450x672.jpg",
      name: "Skateboarding Sneakers",
      price: 19.88,
      originalPrice: 30.59,
      discount: 35,
      brand: "361°Sport",
      colors: ["pink", "black"],
    },
    {
      id: 36,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2025-08/53112503007/ZD__0014-cr-450x672.jpg",
      name: "Sweatshirt With Printed",
      price: 20.53,
      originalPrice: 31.59,
      discount: 35,
      brand: "361°Sport",
      colors: ["pink", "black"],
    },
    {
      id: 37,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2025-09/53112503006/ZD__0003-cr-450x672.jpg",
      name: "Regular Sweatshirt",
      price: 18.82,
      originalPrice: 28.95,
      discount: 35,
      brand: "361°Sport",
      colors: ["pink", "black"],
    },
    {
      id: 38,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2025-11/53112505017/ZD__9376-cr-450x672.jpg",
      name: "Sweat Shirt With Zip",
      price: 23.37,
      originalPrice: 35.95,
      discount: 35,
      brand: "361°Sport",
      colors: ["pink", "black"],
    },
    {
      id: 39,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2025-12/53132505011/ZD__9357-cr-450x672.jpg",
      name: "Sport Life Jacket",
      price: 29.22,
      originalPrice: 44.95,
      discount: 35,
      brand: "361°Sport",
  
    },
    {
      id: 40,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-04/5312508002/H7_00642-cr-450x672.jpg",
      name: "Sweat Shirt With Zip",
      price: 21.83,
      originalPrice: 33.59,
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
      </div>

    </div>
  );
} 
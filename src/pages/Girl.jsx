import { useState } from "react";
import CategoryCard from "../components/CategoryCard";
import Footer from "../components/Footer";

export default function Girl() {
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
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/products/2026-06/14226021487/PTAK0212.jpg",
      name: "Casual Velcro Sneakers",
      price: "US $11.67",
      originalPrice: "US $14.59",
      discount: 20,
      brand: "ZANDO",
      colors: ["#808080", "#FFFFFF"],
    },
    {
      id: 2,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/products/2026-06/14226021486/PTAK0231.jpg",
      name: "Girls Casual Sneakers",
      price: "US $11.67",
      originalPrice: "US $14.59",
      discount: 20,
      brand: "ZANDO",
    },
    {
      id: 3,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-05/54142508003/dytd%20(2)-cr-450x672.jpg",
      name: "Kid Turtleneck Sweater",
      price: "US $21.83",
      originalPrice: "US $33.59",
      discount: 35,
      brand: "361°Sport",
    },
    {
      id: 4,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2025-08/14225061339/zando%20kids2599-cr-450x672.jpg",
      name: "Regular Short Sleeves Body Suit",
      price: "US $1.52",
      originalPrice: "US $7.59",
      discount: 80,
      brand: "ZANDO",
    },
    {
      id: 5,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/products/2025-08/1422503863/zando%20kids3406.jpg",
      name: "Regular T-Shirt",
      price: "US $2.58",
      originalPrice: "US $8.59",
      discount: 70,
      brand: "ZANDO",
    },
    {
      id: 6,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2025-09/14225061347/ZD__2547-cr-450x672.jpg",
      name: "Regular Tank Top",
      price: "US $2.69",
      originalPrice: "US $8.95",
      discount: 70,
      brand: "ZANDO",
    },
    {
      id: 7,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2025-09/14225071352/SR__0585-cr-450x672.jpg",
      name: "Ruffle Shorts",
      price: "US $3.59",
      originalPrice: "US $11.95",
      discount: 70,
      brand: "ZANDO",
    },
    {
      id: 8,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-01/14225101446/DSC04739-cr-450x672.jpg",
      name: "Halter Mini Dress",
      price: "US $4.08",
      originalPrice: "US $13.59",
      discount: 70,
      brand: "ZANDO",
    },
    {
      id: 9,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2025-09/54242509008/ZD__6184-cr-450x672.jpg",
      name: "Lifestyle Sneakers",
      price: "US $7.95",
      originalPrice: "US $26.95",
      discount: 70.5,
      brand: "361°Sport",
    },
    {
      id: 10,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2025-09/54242509009/ZD__6202-cr-450x672.jpg",
      name: "Lifestyle Sneakers",
      price: "US $7.95",
      originalPrice: "US $24.59",
      discount: 67.67,
      brand: "361°Sport",
    },
    {
      id: 11,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2025-09/54112509004/ZD__6154-cr-450x672.jpg",
      name: "Skateboarding Sneakers",
      price: "US $9.95",
      originalPrice: "US $30.59",
      discount: 67.78,
      brand: "361°Sport",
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
    },
    {
      id: 13,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2025-09/54132509028/ZD__6095-cr-450x672.jpg",
      name: "Open Toe Sandals",
      price: "US $11.95",
      originalPrice: "US $33.95",
      discount: 64.8,
      brand: "361°Sport",
    },
    {
      id: 14,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2025-09/14225081373/ZD__2430-cr-450x672.jpg",
      name: "Laced Mini Dress",
      price: "US $9.95",
      originalPrice: "US $26.95",
      discount: 63.08,
      brand: "ZANDO",
    },
    {
      id: 15,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-05/54142508001/1-cr-450x672.jpg",
      name: "Pullover Hoodie",
      price: "US $9.95",
      originalPrice: "US $26.95",
      discount: 63.08,
      brand: "ZANDO",
    },
    {
      id: 16,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2025-08/1422504924/zando%20kids2399-cr-450x672.jpg",
      name: "Tank Top",
      price: "US $5.18",
      originalPrice: "US $12.95",
      discount: 60,
      brand: "ZANDO",
    },
    {
      id: 17,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2025-08/14225061343/ZANDOKID11.08.20254902-cr-450x672.jpg",
      name: "Ruffle Mini Skirt",
      price: "US $12.64",
      originalPrice: "US $31.59",
      discount: 60,
      brand: "ZANDO",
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
    },
    {
      id: 19,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2025-08/1422503867/ZANDOKID11.08.20255423-cr-450x672.jpg",
      name: "Mini Bubble Dress",
      price: "US $5.80",
      originalPrice: "US $11.59",
      discount: 50,
      brand: "ZANDO",
    },
    {
      id: 20,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-01/14225101451/DSC04482-cr-450x672.jpg",
      name: "Laced Blouse",
      price: "US $5.30",
      originalPrice: "US $10.59",
      discount: 50,
      brand: "ZANDO",
    },
    {
      id: 21,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-02/14225101449/TAKK7872-cr-450x672.jpg",
      name: "Floral Pants",
      price: "US $6.30",
      originalPrice: "US $12.59",
      discount: 50,
      brand: "ZANDO",
    },
    {
      id: 22,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-03/14225111469/H7_06745-cr-450x672.jpg",
      name: "Floral Dress",
      price: "US $5.30",
      originalPrice: "US $10.59",
      discount: 50,
      brand: "361°Sport",
    },
    {
      id: 23,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-04/14225121486/PTAK7964_-cr-450x672.jpg",
      name: "Karo Jumpsuit",
      price: "US $4.30",
      originalPrice: "US $8.59",
      discount: 50,
      brand: "361°Sport",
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
    },
    {
      id: 26,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2025-08/14225061346/ZANDOKID11.08.20255186-cr-450x672.jpg",
      name: "Mini Dress",
      price: "US $11.30",
      originalPrice: "US $22.59",
      discount: 50,
      brand: "ZANDO",
    },
    {
      id: 27,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2025-09/14225081353/ZD__2032-cr-450x672.jpg",
      name: "Mini Dress",
      price: "US $11.95",
      originalPrice: "US $20.59",
      discount: 41.96,
      brand: "ZANDO",
    },
    {
      id: 28,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2025-09/14225061333/ZD__2111-cr-450x672.jpg",
      name: "Regular Jacket",
      price: "US $7.77",
      originalPrice: "US $12.95",
      discount: 40,
      brand: "ZANDO",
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
    },
    {
      id: 30,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2025-09/14225051336/ZD__2212-cr-450x672.jpg",
      name: "Mini Pumpkin Skirt",
      price: "US $7.77",
      originalPrice: "US $12.95",
      discount: 40,
      brand: "ZANDO",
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
    },
    {
      id: 32,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2025-09/1422507929/ZD__2590-cr-450x672.jpg",
      name: "Regular Blouse",
      price: "US $6.95",
      originalPrice: "US $11.59",
      discount: 40,
      brand: "ZANDO",
    },
    {
      id: 33,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2025-09/14225081366/SR__0595-cr-450x672.jpg",
      name: "Floral Dress",
      price: "US $5.75",
      originalPrice: "US $9.59",
      discount: 40,
      brand: "ZANDO",
    },
    {
      id: 34,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2025-09/14225071351/SR__0620-cr-450x672.jpg",
      name: "Layered Shorts",
      price: "US $6.35",
      originalPrice: "US $10.59",
      discount: 40,
      brand: "ZANDO",
    },
    {
      id: 35,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2025-09/14225071346/SR__0735-cr-450x672.jpg",
      name: "Flared Fitted Trousers",
      price: "US $8.15",
      originalPrice: "US $13.59",
      discount: 40,
      brand: "361°Sport",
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
    },
    {
      id: 37,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-02/1322510423%20Replace/H7_06666-cr-450x672.jpg",
      name: "Knitted Stripe SweatShirt",
      price: "US $6.57",
      originalPrice: "US $10.95",
      discount: 40,
      brand: "ZANDO",
    },
    {
      id: 38,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-02/14225101448/jnp-cr-450x672.jpg",
      name: "Halter Cheongsam Top",
      price: "US $20.37",
      originalPrice: "US $33.95",
      discount: 40,
      brand: "ZANDO",
    },
    {
      id: 39,
      image: "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-02/14225101452/TAKK7818-cr-450x672.jpg",
      name: "Tank Top",
      price: "US $4.55",
      originalPrice: "US $7.59",
      discount: 40,
      brand: "ZANDO",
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
    },
  ];

  return (
    <div className="min-h-screen bg-[#f5f5f5] flex justify-center ">
      <div className="w-330.5 bg-white ">
        <div className="flex items-center justify-between h-15">
          {/* Left */}
          <div className="flex items-center gap-3">
            <h1 className="text-[16px] font-normal">
              Girls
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
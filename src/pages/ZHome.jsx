import CategoryCard from "../components/CategoryCard";
import { useState } from "react";
import Footer from "../components/Footer";

export default function ZHome() {
  const [activeCategory, setActiveCategory] = useState("Toys");
  // Filter button
  const categories = [
    { name: "Toys", count: 103 },
    { name: "Blind Boxes", count: 38 },
    { name: "Board Games", count: 11 },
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
      "id": 1,
      "image": "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/11512603013/1%20(4)-cr-450x672.jpg",
      "name": "Striped Hotel Bed Sleeping ",
      "price": 5.95,
      "discount": 0,
      "brand": "JOTOYS",
    },
    {
      "id": 2,
      "image": "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/15225051043/1.%20(141)-cr-450x672.png",
      "name": "Cozy Fleece Plush Bed Throw Blank",
      "price": 21.95,
      "discount": 0,
      "brand": "TEN11",
    },
    {
      "id": 3,
      "image": "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/15225051052/1.%20(140)-cr-450x672.png",
      "name": "Floral Printed Bedding Quilted Quilt",
      "price": 18.59,
      "discount": 60,
      "brand": "ZANDO",
    },
    {
      "id": 4,
      "image": "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/15225051051/2.%20(130)-cr-450x672.png",
      "name": "Quilted Padded Blanket Travel Quilt (1 blanket)",
      "price": 4.38,
      "discount": 45.5,
      "brand": "TEN11",
      "colors": ["#4CAF50", "#9B59B6", "#FFB6C1", "#D2B48C"]
    },
    {
      "id": 5,
      "image": "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/15225051050/2.%20(129)-cr-450x672.png",
      "name": "Bunny Printed Cotton Nursery Blanket",
      "price": 13.01,
      "discount": 30,
      "brand": "TEN11",
    },
    {
      "id": 6,
      "image": "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/15225051048/1.%20(137)-cr-450x672.png",
      "name": "Nursery Quilt Cotton Infant Blanket",
      "price": 21.95,
      "discount": 27,
      "brand": "TEN11",
    },
    {
      "id": 7,
      "image": "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/15225051047/1.%20(136)-cr-450x672.png",
      "name": "Cute Bear Cotton Padded Baby Blanket",
      "price": 29.95,
      "discount": 19,
      "brand": "TEN11",
    },
    {
      "id": 8,
      "image": "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/15225051046/2.%20(126)-cr-450x672.png",
      "name": "Quilted Towel Blanket Bed Comforter",
      "price": 4.38,
      "originalPrice": 14.59,
      "discount": 0,
      "brand": "TEN11",
    },
    {
      "id": 9,
      "image": "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/15225051045/1.%20(134)-cr-450x672.png",
      "name": "Plush Velvet Bedding Quilt Blanket",
      "price": 4.38,
      "discount": 0,
      "brand": "TEN11",
    },
    {
      "id": 10,
      "image": "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/15225051044/2.%20(125)-cr-450x672.png",
      "name": "Quilted Floor Cushion Tatami Mat Bed",
      "price": 4.38,
      "discount": 0,
      "brand": "TEN11",
    },
    {
      "id": 11,
      "image": "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/1522503916/2.%20(122)-cr-450x672.png",
      "name": "Cable Knit Throw Blanket Sofa Cover",
      "price": 4.38,
      "originalPrice": 14.59,
      "discount": 0,
      "brand": "TEN11",
      "colors": ["#FF6B6B", "#4ECDC4", "#45B7D1", "#96CEB4", "#FFEAA7"]
    },
    {
      "id": 12,
      "image": "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/1522503913/4.%20(11)-cr-450x672.png",
      "name": "Quilted Padded Blanket Travel Quilt (1 blanket)",

      "price": 4.38,
      "originalPrice": 14.59,
      "discount": 0,
      "brand": "TEN11",
      "colors": ["#FF6B6B", "#4ECDC4", "#45B7D1"]
    },
    {
      "id": 13,
      "image": "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/11512603015/1.%20(68)-cr-450x672.png",
      "name": "Round Corduroy Floor Cushion",
      "price": 4.38,
      "discount": 0,
      "brand": "TEN11",
      "colors": ["pink", "black"]
    },
    {
      "id": 14,
      "image": "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/11512603009/2%20(3)-cr-450x672.jpg",
      "name": "Plush Soft Cloud Bed Sleep Pillow (1 pillow)",
      "price": 4.38,
      "discount": 0,
      "brand": "TEN11",
    },
    {
      "id": 15,
      "image": "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/11512603011/4-cr-450x672.jpg",
      "name": "Plush Soft Cloud Bed Pillow (1 Pillow)",
      "price": 4.38,
      "discount": 0,
      "brand": "TEN11",
    },
    {
      "id": 16,
      "image": "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/15225071092/image_2026-05-24_17-55-21-cr-450x672.jpg",
      "name": "Textured Fleece Blanket ( One Blanket)",
      "price": 4.38,
      "originalPrice": 14.59,
      "discount": 0,
      "brand": "TEN11",
      "colors": ["#FF6B6B", "#4ECDC4", "#45B7D1", "#96CEB4", "#FFEAA7"]
    },
    {
      "id": 17,
      "image": "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-05/15225051053/image_2026-05-20_17-32-14-cr-450x672.jpg",
      "name": "Blanket",
      "price": 4.38,
      "originalPrice": 14.59,
      "discount": 0,
      "brand": "TEN11",
      "colors": ["pink", "black"],
    },
    {
      "id": 18,
      "image": "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-05/15225051054/image_2026-05-20_17-35-17-cr-450x672.jpg",
      "name": "Blanket",
      "price": 4.38,
      "originalPrice": 14.59,
      "discount": 0,
      "brand": "TEN11",
      "colors": ["pink", "black"],
    },
    {
      "id": 19,
      "image": "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/15225051061/image_2026-05-24_16-18-03-cr-450x672.jpg",
      "name": "Sherpa Fleece Blanket",
      "price": 4.38,
      "originalPrice": 14.59,
      "discount": 0,
      "brand": "TEN11",
      "colors": ["pink", "black"],
    },
    {
      "id": 20,
      "image": "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-04/1532510004/ZHD1250007-1-cr-450x672.jpg",
      "name": "Cushion Set Pad (one Cushion)",
      "price": 11.86,
      "originalPrice": 13.95,
      "discount": 15,
      "brand": "TEN11",
      "colors": ["#FF6B6B", "#4ECDC4", "#45B7D1", "#96CEB4", "#FFEAA7"]
    },
    {
      "id": 21,
      "image": "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-05/15225051055/photo_2026-05-20_17-41-39-cr-450x672.jpg",
      "name": "Blanket",
      "price": 11.86,
      "originalPrice": 13.95,
      "discount": 15,
      "brand": "TEN11",
      "colors": ["#FF6B6B", "#4ECDC4", "#45B7D1", "#96CEB4", "#FFEAA7"]
    },
    {
      "id": 22,
      "image": "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/15225051056/image_2026-05-24_14-35-30-cr-450x672.jpg",
      "name": "Printed Comforter",
      "price": 11.86,
      "originalPrice": 13.95,
      "discount": 15,
      "brand": "TEN11",
      "colors": ["#FF6B6B", "#4ECDC4", "#45B7D1", "#96CEB4", "#FFEAA7"]
    },
    {
      "id": 23,
      "image": "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-03/1532510077/1-cr-450x672.jpg",
      "name": "Flannel Fleece Blanket",
      "price": 11.86,
      "originalPrice": 13.95,
      "discount": 15,
      "brand": "TEN11",
      "colors": ["#FF6B6B", "#4ECDC4", "#45B7D1", "#96CEB4", "#FFEAA7"]
    },
    {
      "id": 24,
      "image": "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-03/1532510089/image_2026-03-26_16-44-55-cr-450x672.jpg",

      "name": "Pillow Case (One Pair)",
      "price": 11.86,
      "originalPrice": 13.95,
      "discount": 15,
      "brand": "TEN11",
      "colors": ["#FF6B6B", "#4ECDC4", "#45B7D1", "#96CEB4", "#FFEAA7"]
    },
    {
      "id": 25,
      "image": "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-03/11512512167/ZHH1750028%20(2)-cr-450x672.jpg",
      "name": "Quilt Cooling",
      "price": 4.38,
      "originalPrice": 14.59,
      "discount": 0,
      "brand": "TEN11",
      "colors": ["pink", "black"],
    },
    {
      "id": 26,
      "image": "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/15225051062/image_2026-05-24_16-49-44-cr-450x672.jpg",
      "name": "Fitted Bed Sheet",
      "price": 4.38,
      "originalPrice": 14.59,
      "discount": 0,
      "brand": "TEN11",
      "colors": ["#FF6B6B", "#4ECDC4", "#45B7D1", "#96CEB4", "#FFEAA7"]
    },
    {
      "id": 27,
      "image": "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/11512512153/4.-cr-450x672.png",
      "name": "Elastic Fitted Bed Sheet Set",
      "price": 4.38,
      "originalPrice": 14.59,
      "discount": 0,
      "brand": "TEN11",
      "colors": ["#FF6B6B", "#4ECDC4", "#45B7D1"]
    },
    {
      "id": 28,
      "image": "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-03/11512512170/ZHH1750027%20(6)-cr-450x672.jpg",
      "name": "Quilt Cooling",
      "price": 4.38,
      "originalPrice": 14.59,
      "discount": 0,
      "brand": "TEN11",
      "colors": ["pink", "black"],
    },
    {
      "id": 29,
      "image": "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/ZANDO%20HOME/1532510121/1-cr-450x672.png",
      "name": "Product 29",
      "price": 4.38,
      "originalPrice": 14.59,
      "discount": 0,
      "brand": "TEN11",
      "colors": ["#FF6B6B", "#4ECDC4", "#45B7D1"]
    },
    {
      "id": 30,
      "image": "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-04/1532510019/ZHD1250017-cr-450x672.jpg",
      "name": "Cushion Set Pad",
      "price": 4.38,
      "originalPrice": 14.59,
      "discount": 0,
      "brand": "TEN11",
      "colors": ["#FF6B6B", "#4ECDC4", "#45B7D1"]
    },
    {
      "id": 31,
      "image": "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-04/1532510017/ZHD1250015-cr-450x672.jpg",
      "name": "Cushion Set Pad",
      "price": 4.38,
      "originalPrice": 14.59,
      "discount": 0,
      "brand": "TEN11",
      "colors": ["pink", "black"],
    },
    {
      "id": 32,
      "image": "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-04/1532510018/ZHD1250016-cr-450x672.jpg",
      "name": "Cushion Set Pad",
      "price": 4.38,
      "originalPrice": 14.59,
      "discount": 0,
      "brand": "TEN11",
      "colors": ["pink", "black"],
    },
    {
      "id": 33,
      "image": "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-05/11512512152/1.%20(5)-cr-450x672.png",
      "name": "Bedsheets",
      "price": 4.38,
      "originalPrice": 14.59,
      "discount": 0,
      "brand": "TEN11",
      "colors": ["pink", "black"],
    },
    {
      "id": 34,
      "image": "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-03/11512512225/ZHH1550023%20Bedline%20(2)-cr-450x672.jpg",
      "name": "Pillow (one Pillow)",
      "price": 4.38,
      "originalPrice": 14.59,
      "discount": 0,
      "brand": "TEN11",
      "colors": ["#FF6B6B", "#4ECDC4", "#45B7D1", "#96CEB4", "#FFEAA7"]
    },
    {
      "id": 35,
      "image": "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/11512512172/5.-cr-450x672.png",
      "name": "Soft Elastic Fitted Sheet Set",
      "price": 4.38,
      "originalPrice": 14.59,
      "discount": 0,
      "brand": "TEN11",
      "colors": ["pink", "black"],
    },
    {
      "id": 36,

      "image": "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-03/1532510108/image_2026-03-26_16-59-16-cr-450x672.jpg",
      "name": "Mattress",
      "price": 4.38,
      "originalPrice": 14.59,
      "discount": 0,
      "brand": "TEN11",
      "colors": ["#FF6B6B", "#4ECDC4", "#45B7D1", "#96CEB4", "#FFEAA7"]
    },
    {
      "id": 37,
      "image": "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/11512512168/2.-cr-450x672.png",
      "name": "Fitted Sheet",
      "price": 4.38,
      "originalPrice": 14.59,
      "discount": 0,
      "brand": "TEN11",
      "colors": ["pink", "black"],
    },
    {
      "id": 38,
      "image": "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-02/11512512140/5-cr-450x672.png",
      "name": "Quilt Set",
      "price": 4.38,
      "originalPrice": 14.59,
      "discount": 0,
      "brand": "TEN11",
      "colors": ["#FF6B6B", "#4ECDC4", "#45B7D1"]
    },
    {
      "id": 39,
      "image": "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-03/11512512139/5-cr-450x672.jpg",
      "name": "Quilt Set",
      "price": 4.38,
      "originalPrice": 14.59,
      "discount": 0,
      "brand": "TEN11",
      "colors": ["pink", "black"],
    },
    {
      "id": 40,
      "image": "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-03/1532510107/image_2026-03-26_17-25-47-cr-450x672.jpg",
      "name": "Mattress",
      "price": 4.38,
      "originalPrice": 14.59,
      "discount": 0,
      "brand": "TEN11",
      "colors": ["pink", "black"],
    },
  ];

  // Function to add minus sign to discount if it doesn't have one
  const formatDiscount = (discount) => {
    if (typeof discount === 'string' && discount.startsWith('-')) {
      return discount;
    }
    return `-${discount}`;
  };

  // Function to check if a product has a discount (for price color)
  const hasDiscount = (discount) => {
    if (discount === undefined || discount === null || discount === 0) return false;
    const numDiscount = parseFloat(discount);
    return numDiscount > 0;
  };

  // Function to check if discount badge should be shown
  const shouldShowDiscountBadge = (id, discount) => {
    // Show discount badge ONLY for products with IDs 3-9 and 20-40
    const isInRange1 = id >= 3 && id <= 9;
    const isInRange2 = id >= 20 && id <= 40;
    const isInAllowedRange = isInRange1 || isInRange2;
    
    return isInAllowedRange && hasDiscount(discount);
  };

  // Process products to add the showDiscount flag
  const processedProducts = categoryItems.map((item) => {
    const showDiscount = shouldShowDiscountBadge(item.id, item.discount);
    const isOnDiscount = hasDiscount(item.discount);
    
    return {
      ...item,
      discount: formatDiscount(item.discount),
      showDiscount: showDiscount,
      isOnDiscount: isOnDiscount
    };
  });

  return (
    <div className="min-h-screen bg-[#f5f5f5] flex justify-center">
      <div className="w-[1322px]">
        <div className="flex items-center justify-between h-[60px] pl-10 pr-10">
          {/* Left */}
          <div className="flex items-center gap-3">
            <h1 className="text-[16px] font-normal">
              Toys & Collectibles
              <span className="ml-1">(148 Items)</span>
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
                  className="block w-full px-4 py-2 text-left text-[15px] hover:bg-gray-100"
                >
                  {option}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Product Grid - 4 columns with proper spacing */}
        <div className="grid grid-cols-4 gap-4 p-4">
          {processedProducts.map((item) => (
            <div key={item.id}>
              <CategoryCard
                product={item}
                isOnDiscount={item.isOnDiscount}
              />
            </div>
          ))}
        </div>

        <Footer />
      </div>
    </div>
  );
}

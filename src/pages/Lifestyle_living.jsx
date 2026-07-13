import { useState } from "react";
import CategoryCard from "../components/CategoryCard";
import Footer from "../components/Footer";

export default function Lifestyle_living() {
  const [activeCategory, setActiveCategory] = useState("Home Accessories");
  // Filter button
  const categories = [
    { name: "Home Accessories", count: 24 },
    { name: "Storages", count: 9 },
    { name: "Kitchen & Dinning", count: 8 },
  ];

  // Sortby
  const sortOptions = [
    {
      value: "recommend",
      label: "Recommend",
    },
    {
      value: "new",
      label: "New Items",
    },
    {
      value: "priceHigh",
      label: "Price (High First)",
    },
    {
      value: "priceLow",
      label: "Price (Low First)",
    },
    {
      value: "discountHigh",
      label: "Discount (High First)",
    },
    {
      value: "discountLow",
      label: "Discount (Low First)",
    },
  ];

  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [selectedSort, setSelectedSort] = useState("recommend");
  const [priceRange, setPriceRange] = useState([0, 33]);
  const [selectedSize, setSelectedSize] = useState("Free size");
  const [selectedColors, setSelectedColors] = useState([]);

  const sizeOptions = ["Free size"];
  const colorOptions = [
    "Blue",
    "Brown",
    "Green",
    "Orange",
    "Pink",
    "Purple",
    "Red",
    "Yellow",
  ];
  const colorMap = {
    Blue: "#0000ff",
    Brown: "#a52a2a",
    Green: "#008000",
    Orange: "#ffa500",
    Pink: "#FF00FF",
    Purple: "#800080",
    Red: "#FF0000",
    Yellow: "#FFFF00",
  };

  const brandOptions = ["HYGGE (96)", "JOTOYS(16)"];
  const [selectedBrand, setSelectedBrand] = useState("");
  const toggleColor = (color) => {
    setSelectedColors((current) =>
      current.includes(color)
        ? current.filter((value) => value !== color)
        : [...current, color],
    );
  };

  const clearFilters = () => {
    setSelectedSort("recommend");
    setPriceRange([0, 33]);
    setSelectedSize("Free size");
    setSelectedColors([]);
  };

  const rangeStyles = `
    .price-range-input {
      accent-color: #9ca3af;
    }
    .price-range-input::-webkit-slider-runnable-track {
      height: 8px;
      background: #d1d5db;
      border-radius: 9999px;
    }
    .price-range-input::-webkit-slider-thumb {
      -webkit-appearance: none;
      width: 16px;
      height: 16px;
      background: #111827;
      border-radius: 9999px;
      margin-top: -4px;
    }
    .price-range-input::-moz-range-track {
      height: 8px;
      background: #d1d5db;
      border-radius: 9999px;
    }
    .price-range-input::-moz-range-thumb {
      width: 16px;
      height: 16px;
      background: #111827;
      border-radius: 9999px;
    }
    .price-range-input::-ms-track {
      height: 8px;
      background: transparent;
      border-color: transparent;
      color: transparent;
    }
    .price-range-input::-ms-fill-lower,
    .price-range-input::-ms-fill-upper {
      background: #d1d5db;
      border-radius: 9999px;
    }
    .price-range-input::-ms-thumb {
      width: 16px;
      height: 16px;
      background: #111827;
      border-radius: 9999px;
    }
  `;

  const categoryItems = [
    {
      id: 1,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/ZANDO%20HOME/7512507019/7512507018/7512507183/Tissue%20Box-cr-450x672.jpg",
      name: "Decorative Vase",
      category: "Home Accessories",
      price: "US $4.00",
      originalPrice: "US $5.00",
      discount: 55,
      brand: "HYGGE",
      colors: ["#f4c2c2", "#008000"],
    },
    {
      id: 2,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-05/75125111356/image_2026-05-03_18-51-14-cr-450x672.jpg",
      name: "Decoration",
      category: "Home Accessories",
      price: "US $3.32",
      originalPrice: "US $6.59",
      discount: 25,
      brand: "HYGGE",
      colors: ["#FF0000", "#008000"],
    },
    {
      id: 3,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-05/75125091289/image_2026-05-13_17-46-58%20(2)-cr-450x672.jpg",
      name: "Squeeze Toy",
      category: "Home Accessories",
      price: "US $1.98",
      originalPrice: "US $4.59",
      discount: 60,
      brand: "HYGGE",
      colors: ["#f4c2c2", "#0000ff"],
    },
    {
      id: 4,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-05/75125111362/image_2026-05-19_17-55-25-cr-450x672.png",
      name: "Festive Christmas Candles",
      category: "Home Accessories",
      price: "US $4.38",
      originalPrice: "US $7.90",
      discount: 30,
      brand: "HYGGE",
      colors: ["#f4c2c2", "#0000ff"],
    },
    {
      id: 5,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-05/75125111361/image_2026-05-10_12-20-32%20(2)-cr-450x672.png",
      name: "Scented Candle",
      category: "Home Accessories",
      price: "US $2.38",
      originalPrice: "US $4.58",
      discount: 10,
      brand: "HYGGE",
      colors: ["#ffff00", "#0000ff"],
    },
    {
      id: 6,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/products/2026-05/75125111360/image_2026-05-09_12-11-12.jpg",
      name: "Christmas Reindeer Candle",
      category: "Home Accessories",
      price: "US $1.38",
      originalPrice: "US $5.00",
      discount: 60,
      brand: "HYGGE",
      colors: ["#f4c2c2", "#008000"],
    },
    {
      id: 7,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-05/75125111359/image_2026-05-09_12-06-17-cr-450x672.jpg",
      name: "Christmas Tree Candle",
      category: "Home Accessories",
      price: "US $2.28",
      originalPrice: "US $5.10",
      discount: 20,
      brand: "HYGGE",
      colors: ["#f4c2c2", "#0000ff"],
    },
    {
      id: 8,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-05/75125111358/image_2026-05-03_18-10-03-cr-450x672.jpg",
      name: "Decoration",
      category: "Home Accessories",
      price: "US $3.38",
      originalPrice: "US $5.00",
      discount: 12,
      brand: "HYGGE",
      colors: ["#f4c2c2", "#0000ff"],
    },
    {
      id: 9,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-05/75125111357/image_2026-05-07_19-37-24-cr-450x672.jpg",
      name: "Decoration",
      category: "Home Accessories",
      price: "US $2.22",
      originalPrice: "US $5.20",
      discount: 20,
      brand: "HYGGE",
      colors: ["#f4c2c2", "#0000ff"],
    },

    {
      id: 10,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/ZANDO%202026/75125111353/75125111350/75125021087/75125101370/7512507127/75125111355/image_2026-05-02_18-15-10-cr-450x672.jpg",
      name: "Decoration",
      category: "Home Accessories",
      price: "US $2.31",
      originalPrice: "US $4.00",
      discount: 20,
      brand: "HYGGE",
      colors: ["#f4c2c2", "#0000ff"],
    },
    {
      id: 11,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/ZANDO%202026/75125111353/75125111350/image_2026-05-02_18-29-37-cr-450x672.jpg",
      name: "Decoration",
      category: "Home Accessories",
      price: "US $3.52",
      originalPrice: "US $5.00",
      discount: 25,
      brand: "HYGGE",
      colors: ["#f4c2c2", "#0000ff"],
    },
    {
      id: 12,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/ZANDO%202026/75125111353/image_2026-05-02_18-35-38-cr-450x672.jpg",
      name: "Decoration",
      category: "Home Accessories",
      price: "US $3.00",
      originalPrice: "US $4.59",
      discount: 20,
      brand: "HYGGE",
      colors: ["#f4c2c2", "#0000ff"],
    },
    {
      id: 13,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-05/75125111352/image_2026-05-02_19-14-33-cr-450x672.jpg",
      name: "Decoration",
      category: "Home Accessories",
      price: "US $1.00",
      originalPrice: "US $5.25",
      discount: 20,
      brand: "HYGGE",
      colors: ["#f4c2c2", "#0000ff"],
    },
    {
      id: 14,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-05/75125111351/image_2026-05-07_19-44-15-cr-450x672.jpg",
      name: "Decoration",
      category: "Home Accessories",
      price: "US $2.23",
      originalPrice: "US $3.00",
      discount: 20,
      brand: "HYGGE",
      colors: ["#f4c2c2", "#ff0000"],
    },
    {
      id: 15,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/ZANDO%202026/75125111353/75125111350/image_2026-05-02_18-33-06-cr-450x672.jpg",
      name: "Decoration",
      category: "Home Accessories",
      price: "US $2.33",
      originalPrice: "US $3.01",
      discount: 20,
      brand: "HYGGE",
      colors: ["#f4c2c2", "#0000ff"],
    },
    {
      id: 16,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-05/75125111349/image_2026-05-10_16-38-08-cr-450x672.jpg",
      name: "Decoration",
      category: "Home Accessories",
      price: "US $2.24",
      originalPrice: "US $5.02",
      discount: 20,
      brand: "HYGGE",
      colors: ["#f4c2c2", "#0000ff"],
    },
    {
      id: 17,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-05/75125111348/image_2026-05-02_19-11-46-cr-450x672.jpg",
      name: "Decoration",
      ccategory: "Home Accessories",
      price: "US $1.01",
      originalPrice: "US $3.02",
      discount: 20,
      brand: "HYGGE",
      colors: ["#f4c2c2", "#0000ff"],
    },
    {
      id: 18,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-03/1322505329/13225111338/13225121333/13225121334/13226011347/14225101434/14225111459/14225111465/7512507134/75125021160/7512507186/Burp%20Cloths%20(3)-cr-450x672.jpg",
      name: "Burps cloths",
      category: "Home Accessories",
      price: "US $2.26",
      originalPrice: "US $3.00",
      discount: 20,
      brand: "HYGGE",
      colors: ["#f4c2c2", "#0000ff"],
    },
    {
      id: 19,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-05/75125081279/image_2026-05-07_20-06-49-cr-450x672.jpg",
      name: "Towel",
      category: "Home Accessories",
      price: "US 3.01",
      originalPrice: 14.59,
      discount: 20,
      brand: "HYGGE",
      colors: ["#f4c2c2", "#0000ff"],
    },
    {
      id: 20,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-04/7512507188/image_2026-04-21_17-16-37-cr-450x672.jpg",
      name: "Bath Towel",
      category: "Home Accessories",
      price: "US $3.02",
      originalPrice: "US $4.00",
      discount: 10,
      brand: "HYGGE",
      colors: ["#f4c2c2", "#0000ff"],
    },
    {
      id: 21,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-05/75125101347/image_2026-05-10_14-54-11-cr-450x672.jpg",
      name: "Removal Brush",
      category: "Home Accessories",
      price: "US $3.03",
      originalPrice: "US $4.00",
      discount: 70,
      brand: "HYGGE",
      colors: ["#FF0000", "#008000"],
    },
    {
      id: 22,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-05/75125101348/image_2026-05-10_14-51-55-cr-450x672.jpg",
      name: "Removal Brush",
      category: "Home Accessories",
      price: "US $1.32",
      originalPrice: "US $4.32",
      discount: 50,
      brand: "HYGGE",
      colors: ["#FF0000", "#008000"],
    },
    {
      id: 23,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-04/75125101346/image_2026-04-21_12-58-41-cr-450x672.jpg",
      name: "Removal Brush",
      category: "Home Accessories",
      price: "US $0.98",
      originalPrice: "US $2.00",
      discount: 60,
      brand: "HYGGE",
      colors: ["#f4c2c2", "#0000ff"],
    },
    {
      id: 24,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/products/2026-04/75125101346/Removed%20(2).jpg",
      name: "Removal Brush",
      category: "Toys",
      price: "US $5.00",
      originalPrice: "US $12",
      discount: 30,
      brand: "HYGGE",
      colors: ["#f4c2c2", "#0000ff"],
    },
    {
      id: 25,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-05/75125021009/Z.On_Sukeo-cr-450x672.jpg",
      name: "Lunch Box",
      category: "Storages",
      price: "US $4.39",
      originalPrice: "US $6.00",
      discount: 10,
      brand: "HYGGE",
      colors: ["#ffff00", "#0000ff"],
    },
    {
      id: 26,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-04/75125021011/image_2026-04-21_16-15-25-cr-450x672.png",
      name: "Crispers Set (4pcs )",
      category: "Storages",
      price: "US $2.00",
      originalPrice: "US $4.00",
      discount: 60,
      brand: "HYGGE",
      colors: ["#f4c2c2", "#008000"],
    },
    {
      id: 27,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-05/75125021002/image_2026-05-03_17-57-31-cr-450x672.png",
      name: "Crispers Set (3pcs )",
      category: "Storages",
      price: "US $2.00",
      originalPrice: "US $2.70",
      discount: 10,
      brand: "HYGGE",
      colors: ["#f4c2c2", "#0000ff"],
    },
    {
      id: 28,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/ZANDO%20HOME/7512502861/75125021154/75125021109/75125021157/7512502862/7512507179/7512510044/75125081285/Storage%20bag%20(2)-cr-450x672.jpg",
      name: "Storage Bag",
      category: "Storages",
      price: "US $2.00",
      originalPrice: "US $3.00",
      discount: 12,
      brand: "HYGGE",
      colors: ["#f4c2c2", "#0000ff"],
    },
    {
      id: 29,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-05/%E1%9E%94%E1%9F%92%E1%9E%9A%E1%9E%A2%E1%9E%94%E1%9F%8B%E1%9E%95%E1%9F%92%E1%9E%91%E1%9E%BB%E1%9E%80%E1%9E%A2%E1%9E%B6%E1%9E%A0%E1%9E%B6%E1%9E%9A/image_2026-05-10_11-04-19%20(2)-cr-450x672.jpg",
      name: "Food Storage Box",
      category: "Storages",
      price: "US $2.00",
      originalPrice: "US $4.90",
      discount: 20,
      brand: "HYGGE",
      colors: ["#f4c2c2", "#0000ff"],
    },
    {
      id: 30,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-05/75125061244/41832236-9c79-46d1-9816-35c31b064b82-cr-450x672.jpg",
      name: "Lunch Bag",
      category: "Storages",
      price: "US $2.00",
      originalPrice: "US $4.20",
      discount: 12,
      brand: "HYGGE",
      colors: ["#f4c2c2", "#0000ff"],
    },
    {
      id: 31,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-04/75125061242/image_2026-04-21_16-37-17-cr-450x672.jpg",
      name: "Insulation bag",
      category: "Storages",
      price: "US $2.00",
      originalPrice: "US $4.30",
      discount: 12,
      brand: "HYGGE",
      colors: ["#f4c2c2", "#0000ff"],
    },
    {
      id: 32,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-04/75125081286/image_2026-04-21_17-41-05-cr-450x672.png",
      name: "Storage Bag",
      category: "Storages",
      price: "US $1.00",
      originalPrice: "US $2.55",
      discount: 12,
      brand: "HYGGE",
      colors: ["#f4c2c2", "#0000ff"],
    },
    {
      id: 33,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/ZANDO%20HOME/7512502861/75125021154/75125021109/75125021157/7512502862/7512507179/7512510044/75125081285/Storage%20bag%20(2)-cr-450x672.jpg",
      name: "Storage Bag",
      category: "Storages",
      price: "US $1.99",
      originalPrice: "US $2.99",
      discount: 12,
      brand: "HYGGE",
      colors: ["#f4c2c2", "#0000ff"],
    },
    {
      id: 34,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-05/75125111363/image_2026-05-04_18-38-19-cr-450x672.jpg",
      name: "Mug",
      category: "Kitchen & Dinning",
      price: "US $1.00",
      originalPrice: "US $2.40",
      discount: 12,
      brand: "HYGGE",
      colors: ["#f4c2c2", "#0000ff"],
    },
    {
      id: 35,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-05/75125061245/image_2026-05-04_18-33-54-cr-450x672.png",
      name: "Fork And Spoon Set",
      category: "Kitchen & Dinning",
      price: "US $1.00",
      originalPrice: "US $2.00",
      discount: 50,
      brand: "HYGGE",
      colors: ["#f4c2c2", "#0000ff"],
    },
    {
      id: 36,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-05/7512507137/image_2026-05-10_14-46-06-cr-450x672.jpg",
      name: "Lunch Box",
      category: "Kitchen & Dinning",
      price: "US $1.00",
      originalPrice: "US $2.00",
      discount: 50,
      brand: "HYGGE",
      colors: ["#f4c2c2", "#0000ff"],
    },
    {
      id: 37,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-05/7512507140/image_2026-05-04_10-44-05-cr-450x672.jpg",
      name: "Lunch Box",
      category: "Kitchen & Dinning",
      price: "US $0.99",
      originalPrice: "US $2.00",
      discount: 12,
      brand: "HYGGE",
      colors: ["#f4c2c2", "#0000ff"],
    },
    {
      id: 38,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/products/2026-04/7512507141/image_2026-04-21_11-41-28.png",
      name: "Lunch Box",
      category: "Kitchen & Dinning",
      price: "US $2.00",
      originalPrice: "US $3.20",
      discount: 12,
      brand: "HYGGE",
      colors: ["#f4c2c2", "#0000ff"],
    },
    {
      id: 39,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-05/7512507136/4-cr-450x672.jpg",
      name: "Lunch Box",
      category: "Kitchen & Dinning",
      price: "US $1.23",
      originalPrice: "US $2.00",
      discount: 12,
      brand: "HYGGE",
      colors: ["#f4c2c2", "#0000ff"],
    },
    {
      id: 40,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-04/7512507184/image_2026-04-21_15-28-41-cr-450x672.png",
      name: "Tissue Box",
      category: "Kitchen & Dinning",
      price: "US $1.00",
      originalPrice: "US $2.09",
      discount: 12,
      brand: "HYGGE",
      colors: ["#f4c2c2", "#0000ff"],
    },
    {
      id: 41,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-04/7512507185/image_2026-04-20_16-25-48-cr-450x672.jpg",
      name: "Tissue Box",
      category: "Kitchen & Dinning",
      price: "US $2.00",
      originalPrice: "US $2.99",
      discount: 12,
      brand: "HYGGE",
      colors: ["#f4c2c2", "#0000ff"],
    },
    {
      id: 42,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/75126041364/JOTOYS%20(14)-cr-450x672.jpg",
      name: "Blind Box",
      category: "Kitchen & Dinning",
      price: "US $1.45",
      originalPrice: "US $2.00",
      discount: 12,
      brand: "HYGGE",
      colors: ["#f4c2c2", "#0000ff"],
    },
    {
      id: 43,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/75126041364/JOTOYS%20(14)-cr-450x672.jpg",
      name: "Blind Box",
      category: "Home Accessories",
      price: "US $2.20",
      originalPrice: "US $3.00",
      discount: 12,
      brand: "HYGGE",
      colors: ["#f4c2c2", "#0000ff"],
    },
    {
      id: 44,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/75126041364/JOTOYS%20(14)-cr-450x672.jpg",
      name: "Blind Box",
      category: "Home Accessories",
      price: "US $2.20",
      originalPrice: "US $3.20",
      discount: 12,
      brand: "HYGGE",
      colors: ["#f4c2c2", "#0000ff"],
    },
    {
      id: 45,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/75126041364/JOTOYS%20(14)-cr-450x672.jpg",
      name: "Blind Box",
      category: "Home Accessories",
      price: "US $2.20",
      originalPrice: "US $3.21",
      discount: 12,
      brand: "HYGGE",
      colors: ["#f4c2c2", "#0000ff"],
    },
  ];

  // Add default sorting values to products
  const productsWithSortData = categoryItems.map((item) => ({
    ...item,
    isNew: item.isNew ?? false,
    recommendScore: item.recommendScore ?? 50,
  }));

  // Filter by category
  const filteredProducts = productsWithSortData.filter(
    (item) => item.category === activeCategory,
  );

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (selectedSort) {
      case "recommend":
        return (b.recommendScore ?? 0) - (a.recommendScore ?? 0);

      case "new":
        return Number(b.isNew ?? false) - Number(a.isNew ?? false);

      case "priceHigh":
        return b.price - a.price;

      case "priceLow":
        return a.price - b.price;

      case "discountHigh":
        return b.discount - a.discount;

      case "discountLow":
        return a.discount - b.discount;

      default:
        return 0;
    }
  });

  return (
    <div className="min-h-screen bg-[#f5f5f5] flex flex-col ">
      <style className="">{rangeStyles}</style>
      <div className="flex justify-center flex-1">
        <div className="w-[1322px] ">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 min-h-[60px] px-4 md:px-6 lg:px-10 py-3">
            {/* Left */}
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="text-[14px] md:text-[16px] font-normal whitespace-nowrap">
                Lifestyle & Living
                <span className="ml-1">(41 Items)</span>
              </h1>

              <button
                onClick={() => setIsFilterOpen(true)}
                className="flex items-center justify-center gap-1.5 h-[40px] px-4 border-2 rounded-[4px] bg-white transition-colors select-none"
              >
                ☰ Filter
              </button>

              {categories.map((category) => (
                <button
                  key={category.name}
                  onClick={() => setActiveCategory(category.name)}
                  className={`
                    h-9
                    px-4 md:px-5
                    rounded
                    border
                    text-[14px] md:text-[16px]
                    whitespace-nowrap
                    transition-colors
                    ${activeCategory === category.name
                          ? "bg-black text-white border-black"
                          : "bg-white text-black border-gray-300 hover:bg-gray-100"
                        }
                  `}
                >
                  {category.name} ({category.count})
                </button>
              ))}
            </div>

            {/* Sort By */}
            <div className="relative group w-full sm:w-56 lg:w-auto">
              <button
                className="
                  w-full
                  md:w-[240px]
                  lg:w-[300px]
                  h-12
                  px-5
                  border border-gray-300
                  rounded
                  text-[14px]
                  md:text-[16px]
                  bg-white
                  hover:bg-gray-50
                  transition
                "
              >
                ⇅ Sort by:{" "}
                {sortOptions.find((item) => item.value === selectedSort)?.label}
              </button>

              <div
                className="
                  absolute
                  right-0
                  top-full
                  mt-1
                  hidden
                  group-hover:block
                  w-full
                  md:w-[240px]
                  lg:w-56
                  bg-white
                  border border-gray-300
                  rounded-md
                  shadow-lg
                  z-50
                "
              >
                {sortOptions.map((option) => (
                  <button
                    key={option.value}
                    onClick={() => setSelectedSort(option.value)}
                    className="
                      block
                      w-full
                      px-4
                      py-2
                      text-left
                      text-[15px]
                      hover:bg-gray-100
                    "
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
          {/* filter items */}
          {isFilterOpen && (
            <div className="fixed inset-0 z-999 bg-black/40">
              <div className="fixed right-0 top-0 h-full w-full max-w-md bg-white   p-6 shadow-2xl overflow-y-auto">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex-1 pr-4">
                    <h2 className="text-[20px] text-[#211e1e] font-semibold">
                      Filter
                    </h2>
                    <div className="mt-2 h-px w-full bg-gray-300" />
                  </div>
                  <button
                    onClick={() => setIsFilterOpen(false)}
                    className="text-gray-500 hover:text-black"
                  >
                    ✕
                  </button>
                </div>

                <div className="space-y-6">
                  <div>
                    <h3 className="text-base text-[26px] text-[#211e1e] font-semibold mb-3">
                      Sort by
                    </h3>
                    <div className="space-y-2">
                      {sortOptions.map((option) => (
                        <div
                          key={option.value}
                          onClick={() => setSelectedSort(option.value)}
                          className="flex cursor-pointer items-center gap-2 px-4 py-2 text-sm text-[#211e1e]"
                        >
                          <span className="relative inline-flex h-4 w-4 items-center justify-center rounded-full border border-black bg-white">
                            {selectedSort === option.value && (
                              <span className="h-2 w-2 rounded-full bg-black" />
                            )}
                          </span>

                          <span>{option.label}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <h3 className="text-[26px] text-[#211e1e] font-semibold mb-3">
                    Brand
                  </h3>

                  <div className="flex gap-2">
                    {brandOptions.map((brand) => (
                      <button
                        key={brand}
                        type="button"
                        onClick={() => setSelectedBrand(brand)}
                        className={`rounded-sm border px-4 py-2 text-[16px] transition-all ${selectedBrand === brand
                            ? "border-black bg-black text-white"
                            : "border-gray-300 bg-white hover:border-black"
                          }`}
                      >
                        {brand}
                      </button>
                    ))}
                  </div>
                  <h3 className="text-base text-[26px] text-[#211e1e] font-semibold mb-3">
                    Price Range
                  </h3>
                  <div className="flex items-center justify-between text-[16px] text-[#211e1e] mb-3">
                    <span>${priceRange[0]}</span>
                    <span>${priceRange[1]}</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="33"
                    value={priceRange[1]}
                    onChange={(event) =>
                      setPriceRange([0, Number(event.target.value)])
                    }
                    className="w-full price-range-input"
                  />
                </div>

                <div>
                  <h3 className="text-base text-[26px] text-[#211e1e] font-semibold mb-3">
                    Size
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {sizeOptions.map((size) => (
                      <button
                        key={size}
                        type="button"
                        onClick={() => setSelectedSize(size)}
                        className={`rounded-sm border px-4 py-2 text-[16px] ${selectedSize === size
                            ? "border-black  "
                            : "border-gray-300 bg-white hover:border-black  "
                          }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>

                  <div>
                    <h3 className="text-base text-[26px] text-[#211e1e] font-semibold mb-3 mt-8">
                      Color
                    </h3>
                    <div className="grid grid-cols-4 gap-2">
                      {colorOptions.map((color) => (
                        <button
                          key={color}
                          type="button"
                          onClick={() => toggleColor(color)}
                          className={`flex items-center justify-center gap-2  border px-3 py-2 text-sm ${selectedColors.includes(color)
                              ? "border-black bg-black text-white"
                              : "border-gray-300 bg-white text-gray-700 hover:bg-gray-100"
                            }`}
                        >
                          <span
                            className="w-3.5 h-3.5 rounded-sm border border-gray-300"
                            style={{ backgroundColor: colorMap[color] }}
                          />

                          <span>{color}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="mt-8 flex justify-between gap-4">
                    <button
                      onClick={clearFilters}
                      className="flex-1 rounded-sm border border-gray-300 px-5 py-3 text-sm  text-[16px] bg-[#eeaea] hover:bg-gray-100"
                    >
                      Clear
                    </button>
                    <button
                      onClick={() => setIsFilterOpen(false)}
                      className="flex-1 rounded-sm bg-black px-5 py-3 text-sm  text-white text-[16px] hover:bg-slate-800"
                    >
                      Apply
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* List of products */}
          <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-2 lg:grid-cols-4 p-3 sm:p-4">
            {sortedProducts.map((item) => (
              <CategoryCard key={item.id} product={item} />
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}

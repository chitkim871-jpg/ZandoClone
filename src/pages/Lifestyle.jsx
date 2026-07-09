import { useState } from "react";
import CategoryCard from "../components/CategoryCard";
import Footer from "../components/Footer";

export default function Lifestyle() {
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
    "Price (High First)",
    "Price: (Low First)",
    "Discount: (High First)",
    "Discount: (Low First)",
  ];

  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [selectedSort, setSelectedSort] = useState("Recommend");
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
    setSelectedSort("Recommend");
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
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/75126041368/JOTOYS%20(8)-cr-450x672.jpg",
      name: "Blind Box",
      category: "Blind Boxes",
      price: 5.99,
      originalPrice: 19.95,
      discount: 70,
      brand: "JOTOYS",
      colors: ["#FF0000", "#008000"],
    },
    {
      id: 2,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/75126041370/JOTOYS%20(8)-cr-450x672.jpg",
      name: "Blind Box",
      category: "Blind Boxes",
      price: 9.32,
      originalPrice: 16.59,
      discount: 25,
      brand: "JOTOYS",
      colors: ["#FF0000", "#008000"],
    },
    {
      id: 3,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/75126041369/JOTOYS%20(7)-cr-450x672.jpg",
      name: "Blind Box",
      category: "Blind Boxes",
      price: 7.98,
      originalPrice: 26.59,
      discount: 60,
      brand: "JOTOYS",
      colors: ["#f4c2c2", "#0000ff"],
    },
    {
      id: 4,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/75126041367/JOTOYS%20(1)-cr-450x672.jpg",
      name: "Blind Box",
      category: "Blind Boxes",
      price: 4.38,
      originalPrice: 14.59,
      discount: 30,
      brand: "JOTOYS",
      colors: ["#f4c2c2", "#0000ff"],
    },
    {
      id: 5,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/75126041366/JOTOYS%20(1)-cr-450x672.jpg",
      name: "Blind Box",
      category: "Blind Boxes",
      price: 4.38,
      originalPrice: 14.59,
      discount: 10,
      brand: "JOTOYS",
      colors: ["#ffff00", "#0000ff"],
    },
    {
      id: 6,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/75126041365/JOTOYS%20(11)-cr-450x672.jpg",
      name: "Blind Box",
      category: "Blind Boxes",
      price: 4.38,
      originalPrice: 14.59,
      discount: 60,
      brand: "JOTOYS",
      colors: ["#f4c2c2", "#008000"],
    },
    {
      id: 7,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/75125111386/2.%20(79)-cr-450x672.png",
      name: "Blind Box",
      category: "Blind Boxes",
      price: 4.38,
      originalPrice: 14.59,
      discount: 20,
      brand: "JOTOYS",
      colors: ["#f4c2c2", "#0000ff"],
    },
    {
      id: 8,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/75126041364/JOTOYS%20(14)-cr-450x672.jpg",
      name: "Blind Box",
      category: "Toys",
      price: 4.38,
      originalPrice: 14.59,
      discount: 12,
      brand: "JOTOYS",
      colors: ["#f4c2c2", "#0000ff"],
    },
    {
      id: 9,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/75126041363/JOTOYS%20(11)-cr-450x672.jpg",
      name: "Blind Box",
      category: "Toys",
      price: 4.38,
      originalPrice: 14.59,
      discount: 20,
      brand: "JOTOYS",
      colors: ["#f4c2c2", "#0000ff"],
    },

    {
      id: 10,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/75126041362/JOTOYS%20(12)-cr-450x672.jpg",
      name: "Blind Box",
      category: "Toys",
      price: 4.38,
      originalPrice: 14.59,
      discount: 20,
      brand: "JOTOYS",
      colors: ["#f4c2c2", "#0000ff"],
    },
    {
      id: 11,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/75126041361/JOTOYS%20(2)-cr-450x672.png",
      name: "Blind Box",
      category: "Toys",
      price: 4.38,
      originalPrice: 14.59,
      discount: 25,
      brand: "JOTOYS",
      colors: ["#f4c2c2", "#0000ff"],
    },
    {
      id: 12,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/75126041360/TOJOYS%20(13)-cr-450x672.jpg",
      name: "Blind Box",
      category: "Toys",
      price: 4.38,
      originalPrice: 14.59,
      discount: 20,
      brand: "JOTOYS",
      colors: ["#f4c2c2", "#0000ff"],
    },
    {
      id: 13,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/75126041359/image_2026-06-20_16-40-19-cr-450x672.jpg",
      name: "Blind Box",
      category: "Toys",
      price: 4.38,
      originalPrice: 14.59,
      discount: 20,
      brand: "JOTOYS",
      colors: ["#f4c2c2", "#0000ff"],
    },
    {
      id: 14,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/75126041358/JOTOYS%20(9)-cr-450x672.jpg",
      name: "Blind Box",
      category: "Toys",
      price: 4.38,
      originalPrice: 14.59,
      discount: 20,
      brand: "JOTOYS",
      colors: ["#f4c2c2", "#ff0000"],
    },
    {
      id: 15,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/75126041363/JOTOYS%20(11)-cr-450x672.jpg",
      name: "Blind Box",
      category: "Toys",
      price: 4.38,
      originalPrice: 14.59,
      discount: 20,
      brand: "JOTOYS",
      colors: ["#f4c2c2", "#0000ff"],
    },
    {
      id: 16,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/75126041357/JOTOYS%20(12)-cr-450x672.jpg",
      name: "Blind Box",
      category: "Toys",
      price: 4.38,
      originalPrice: 14.59,
      discount: 20,
      brand: "JOTOYS",
      colors: ["#f4c2c2", "#0000ff"],
    },
    {
      id: 17,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/75126041356/JOTOYS%20(1)-cr-450x672.jpg",
      name: "Blind Box",
      category: "Board Games",
      price: 4.38,
      originalPrice: 14.59,
      discount: 20,
      brand: "JOTOYS",
      colors: ["#f4c2c2", "#0000ff"],
    },
    {
      id: 18,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/7512507075/2.-cr-450x672.png",
      name: "Blind Box",
      category: "Board Games",
      price: 4.38,
      originalPrice: 14.59,
      discount: 20,
      brand: "JOTOYS",
      colors: ["#f4c2c2", "#0000ff"],
    },
    {
      id: 19,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/75125081335/2.-cr-450x672.png",
      name: "Blind Box",
      category: "Board Games",
      price: 4.38,
      originalPrice: 14.59,
      discount: 20,
      brand: "JOTOYS",
      colors: ["#f4c2c2", "#0000ff"],
    },
    {
      id: 20,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/75125081333/1...-cr-450x672.png",
      name: "Blind Box",
      category: "Board Games",
      price: 10.38,
      originalPrice: 14.59,
      discount: 10,
      brand: "JOTOYS",
      colors: ["#f4c2c2", "#0000ff"],
    },
    {
      id: 21,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/75126041368/JOTOYS%20(8)-cr-450x672.jpg",
      name: "Blind Box",
      category: "Board Games",
      price: 5.99,
      originalPrice: 19.95,
      discount: 70,
      brand: "JOTOYS",
      colors: ["#FF0000", "#008000"],
    },
    {
      id: 22,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/75126041370/JOTOYS%20(8)-cr-450x672.jpg",
      name: "Blind Box",
      category: "Board Games",
      price: 9.32,
      originalPrice: 16.59,
      discount: 25,
      brand: "JOTOYS",
      colors: ["#FF0000", "#008000"],
    },
    {
      id: 23,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/75126041369/JOTOYS%20(7)-cr-450x672.jpg",
      name: "Blind Box",
      category: "Toys",
      price: 7.98,
      originalPrice: 26.59,
      discount: 60,
      brand: "JOTOYS",
      colors: ["#f4c2c2", "#0000ff"],
    },
    {
      id: 24,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/75126041367/JOTOYS%20(1)-cr-450x672.jpg",
      name: "Blind Box",
      category: "Toys",
      price: 4.38,
      originalPrice: 14.59,
      discount: 30,
      brand: "JOTOYS",
      colors: ["#f4c2c2", "#0000ff"],
    },
    {
      id: 25,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/75126041366/JOTOYS%20(1)-cr-450x672.jpg",
      name: "Blind Box",
      category: "Board Games",
      price: 4.38,
      originalPrice: 14.59,
      discount: 10,
      brand: "HYGGE",
      colors: ["#ffff00", "#0000ff"],
    },
    {
      id: 26,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/75126041365/JOTOYS%20(11)-cr-450x672.jpg",
      name: "Blind Box",
      category: "Board Games",
      price: 4.38,
      originalPrice: 14.59,
      discount: 60,
      brand: "HYGGE",
      colors: ["#f4c2c2", "#008000"],
    },
    {
      id: 27,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/75125111386/2.%20(79)-cr-450x672.png",
      name: "Blind Box",
      category: "Toys",
      price: 4.38,
      originalPrice: 14.59,
      discount: 20,
      brand: "HYGGE",
      colors: ["#f4c2c2", "#0000ff"],
    },
    {
      id: 28,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/75126041364/JOTOYS%20(14)-cr-450x672.jpg",
      name: "Blind Box",
      category: "Toys",
      price: 4.38,
      originalPrice: 14.59,
      discount: 12,
      brand: "HYGGE",
      colors: ["#f4c2c2", "#0000ff"],
    },
    {
      id: 29,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/75126041363/JOTOYS%20(11)-cr-450x672.jpg",
      name: "Blind Box",
      category: "Toys",
      price: 4.38,
      originalPrice: 14.59,
      discount: 20,
      brand: "HYGGE",
      colors: ["#f4c2c2", "#0000ff"],
    },

    {
      id: 30,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/75126041362/JOTOYS%20(12)-cr-450x672.jpg",
      name: "Blind Box",
      category: "Toys",
      price: 4.38,
      originalPrice: 14.59,
      discount: 20,
      brand: "HYGGE",
      colors: ["#f4c2c2", "#0000ff"],
    },
    {
      id: 31,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/75126041361/JOTOYS%20(2)-cr-450x672.png",
      name: "Blind Box",
      category: "Toys",
      price: 4.38,
      originalPrice: 14.59,
      discount: 25,
      brand: "HYGGE",
      colors: ["#f4c2c2", "#0000ff"],
    },
    {
      id: 32,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/75126041360/TOJOYS%20(13)-cr-450x672.jpg",
      name: "Blind Box",
      category: "Toys",
      price: 4.38,
      originalPrice: 14.59,
      discount: 20,
      brand: "HYGGE",
      colors: ["#f4c2c2", "#0000ff"],
    },
    {
      id: 33,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/75126041359/image_2026-06-20_16-40-19-cr-450x672.jpg",
      name: "Blind Box",
      category: "Toys",
      price: 4.38,
      originalPrice: 14.59,
      discount: 20,
      brand: "HYGGE",
      colors: ["#f4c2c2", "#0000ff"],
    },
    {
      id: 34,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/75126041358/JOTOYS%20(9)-cr-450x672.jpg",
      name: "Blind Box",
      category: "Toys",
      price: 4.38,
      originalPrice: 14.59,
      discount: 20,
      brand: "HYGGE",
      colors: ["#f4c2c2", "#ff0000"],
    },
    {
      id: 35,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/75126041363/JOTOYS%20(11)-cr-450x672.jpg",
      name: "Blind Box",
      category: "Toys",
      price: 4.38,
      originalPrice: 14.59,
      discount: 20,
      brand: "HYGGE",
      colors: ["#f4c2c2", "#0000ff"],
    },
    {
      id: 36,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/75126041357/JOTOYS%20(12)-cr-450x672.jpg",
      name: "Blind Box",
      category: "Toys",
      price: 4.38,
      originalPrice: 14.59,
      discount: 20,
      brand: "HYGGE",
      colors: ["#f4c2c2", "#0000ff"],
    },
    {
      id: 37,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/75126041356/JOTOYS%20(1)-cr-450x672.jpg",
      name: "Blind Box",
      category: "Toys",
      price: 4.38,
      originalPrice: 14.59,
      discount: 20,
      brand: "JOTOYS",
      colors: ["#f4c2c2", "#0000ff"],
    },
    {
      id: 38,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/7512507075/2.-cr-450x672.png",
      name: "Blind Box",
      category: "Toys",
      price: 4.38,
      originalPrice: 14.59,
      discount: 20,
      brand: "JOTOYS",
      colors: ["#f4c2c2", "#0000ff"],
    },
    {
      id: 39,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/75125081335/2.-cr-450x672.png",
      name: "Blind Box",
      category: "Toys",
      price: 4.38,
      originalPrice: 14.59,
      discount: 20,
      brand: "JOTOYS",
      colors: ["#f4c2c2", "#0000ff"],
    },
    {
      id: 40,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-05/75125081275/3.Pinching%20Toys-cr-450x672.jpg",
      name: "Blind Box",
      category: "Toys",
      price: 10.38,
      originalPrice: 14.59,
      discount: 10,
      brand: "JOTOYS",
      colors: ["#f4c2c2", "#0000ff"],
    },
    {
      id: 41,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-05/75125101311/24-cr-450x672.jpg",
      name: "Blind Box",
      category: "Toys",
      price: 10.38,
      originalPrice: 14.59,
      discount: 10,
      brand: "JOTOYS",
      colors: ["#f4c2c2", "#0000ff"],
    },
    {
      id: 42,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-05/75125111409/image_2026-05-19_18-54-16-cr-450x672.jpg",
      name: "Blind Box",
      category: "Toys",
      price: 10.38,
      originalPrice: 14.59,
      discount: 10,
      brand: "JOTOYS",
      colors: ["#f4c2c2", "#0000ff"],
    },
    {
      id: 43,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-04/75125111389/Untitled%20design%20(2)-cr-450x672.png",
      name: "Blind Box",
      category: "Toys",
      price: 10.38,
      originalPrice: 14.59,
      discount: 10,
      brand: "JOTOYS",
      colors: ["#f4c2c2", "#0000ff"],
    },
    {
      id: 44,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-04/75125111391%20Replace/Blind%20box-cr-450x672.jpg",
      name: "Blind Box",
      category: "Toys",
      price: 10.38,
      originalPrice: 14.59,
      discount: 10,
      brand: "JOTOYS",
      colors: ["#f4c2c2", "#0000ff"],
    },
    {
      id: 45,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-05/7512512031/image_2026-05-10_10-38-33-cr-450x672.jpg",
      name: "Blind Box",
      category: "Toys",
      price: 10.38,
      originalPrice: 14.59,
      discount: 10,
      brand: "JOTOYS",
      colors: ["#f4c2c2", "#0000ff"],
    },
    {
      id: 46,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-04/75125111387/Untitled%20design-cr-450x672.png",
      name: "Blind Box",
      category: "Toys",
      price: 10.38,
      originalPrice: 14.59,
      discount: 10,
      brand: "JOTOYS",
      colors: ["#f4c2c2", "#0000ff"],
    },
    {
      id: 47,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/ZANDO%20HOME/75125121286/75125121291/75125121301/75125121292/75125121310/75125121311/75125121316/75125121317/75125121318/75125121282/75125121283/75125121284/75125121296/75125121300/75125121303/7512512019/Squze%20Toys%20(1)_1-cr-450x672.jpg",
      name: "Blind Box",
      category: "Toys",
      price: 10.38,
      originalPrice: 14.59,
      discount: 10,
      brand: "JOTOYS",
      colors: ["#f4c2c2", "#0000ff"],
    },
    {
      id: 48,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-04/75125121290/Eye%20popper%20(1)-cr-450x672.jpg",
      name: "Blind Box",
      category: "Toys",
      price: 10.38,
      originalPrice: 14.59,
      discount: 10,
      brand: "JOTOYS",
      colors: ["#f4c2c2", "#0000ff"],
    },
    {
      id: 49,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-04/75125121288/Wing%20Up%20Toy%20(2)-cr-450x672.jpg",
      name: "Blind Box",
      category: "Toys",
      price: 10.38,
      originalPrice: 14.59,
      discount: 10,
      brand: "JOTOYS",
      colors: ["#f4c2c2", "#0000ff"],
    },
    {
      id: 50,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-05/75125061233/75125061233/1f24e922-52ed-4707-9140-2e3d8d3ed28e-cr-450x672.jpg",
      name: "Blind Box",
      category: "Toys",
      price: 10.38,
      originalPrice: 14.59,
      discount: 10,
      brand: "JOTOYS",
      colors: ["#f4c2c2", "#0000ff"],
    },
    {
      id: 51,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-05/75125111411/image_2026-05-20_14-59-03-cr-450x672.jpg",
      name: "Blind Box",
      category: "Toys",
      price: 10.38,
      originalPrice: 14.59,
      discount: 10,
      brand: "JOTOYS",
      colors: ["#f4c2c2", "#0000ff"],
    },
    {
      id: 52,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/ZANDO%20HOME/7512512017/7512512018/7512512022/Puzzle%20(2)-cr-450x672.jpg",
      name: "Blind Box",
      category: "Toys",
      price: 10.38,
      originalPrice: 14.59,
      discount: 10,
      brand: "JOTOYS",
      colors: ["#f4c2c2", "#0000ff"],
    },
    {
      id: 53,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-04/7512512023/Puzzle%20(1)%20(4)-cr-450x672.jpg",
      name: "Blind Box",
      category: "Board Games",
      price: 10.38,
      originalPrice: 14.59,
      discount: 10,
      brand: "JOTOYS",
      colors: ["#f4c2c2", "#0000ff"],
    },
    {
      id: 54,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-04/7512512024/Puzzle%20(2)-cr-450x672.jpg",
      name: "Blind Box",
      category: "Blind Boxes",
      price: 10.38,
      originalPrice: 14.59,
      discount: 10,
      brand: "JOTOYS",
      colors: ["#f4c2c2", "#0000ff"],
    },
    {
      id: 55,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-05/7512507054/image_2026-05-09_16-22-27-cr-450x672.jpg",
      name: "Blind Box",
      category: "Board Games",
      price: 10.38,
      originalPrice: 14.59,
      discount: 10,
      brand: "JOTOYS",
      colors: ["#f4c2c2", "#0000ff"],
      isNew: false,
      recommendScore: 90,
    },
    {
      id: 56,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-05/7512507056/1.%20(53)-cr-450x672.jpg",
      name: "Blind Box",
      category: "Board Games",
      price: 10.38,
      originalPrice: 14.59,
      discount: 10,
      brand: "JOTOYS",
      colors: ["#f4c2c2", "#0000ff"],
      isNew: true,
      recommendScore: 86,
    },
    {
      id: 57,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-05/7512512031/image_2026-05-10_10-38-33-cr-450x672.jpg",
      name: "Blind Box",
      category: "Blind Boxes",
      price: 10.38,
      originalPrice: 14.59,
      discount: 10,
      brand: "JOTOYS",
      colors: ["#f4c2c2", "#0000ff"],
      isNew: true,
      recommendScore: 87,
    },
    {
      id: 58,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-06/75126041361/JOTOYS%20(9)-cr-450x672.png",
      name: "Blind Box",
      category: "Blind Boxes",
      price: 10.38,
      originalPrice: 14.59,
      discount: 10,
      brand: "JOTOYS",
      colors: ["#f4c2c2", "#0000ff"],
      isNew: true,
      recommendScore: 88,
    },
    {
      id: 59,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-04/75125121396/10-cr-450x672.jpg",
      name: "Blind Box",
      category: "Blind Boxes",
      price: 10.38,
      originalPrice: 14.59,
      discount: 10,
      brand: "JOTOYS",
      colors: ["#f4c2c2", "#0000ff"],
      isNew: true,
      recommendScore: 89,
    },
    {
      id: 60,
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/cache/catalog/products/2026-04/75125121397/IMG_5265_%E7%94%BB%E6%9D%BF%201-cr-450x672.jpg",
      name: "Blind Box",
      category: "Blind Boxes",
      price: 10.38,
      originalPrice: 14.59,
      discount: 10,
      brand: "JOTOYS",
      colors: ["#f4c2c2", "#0000ff"],
      isNew: true,
      recommendScore: 90,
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
      case "Recommend":
        return b.recommendScore - a.recommendScore;

      case "New Items":
        return b.isNew - a.isNew;

      case "Price (High First)":
        return b.price - a.price;

      case "Price (Low First)":
        return a.price - b.price;

      case "Discount (High First)":
        return b.discount - a.discount;

      case "Discount (Low First)":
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
          <div className="flex items-center justify-between h-[60px] pl-10 pr-10">
            {/* Left */}
            <div className="flex items-center gap-3">
              <h1 className="text-[16px] font-normal">
                Toys & Collectibles
                <span className="ml-1">(148 Items)</span>
              </h1>

              <button
                onClick={() => setIsFilterOpen(true)}
                className="h-9 px-5 border border-gray-300  text-[16px] bg-white hover:bg-gray-50 transition"
              >
                ☰ Filter
              </button>

              {categories.map((category) => (
                <button
                  key={category.name}
                  onClick={() => setActiveCategory(category.name)}
                  className={`h-9 px-5 rounded border transition-colors ${
                    activeCategory === category.name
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
              <button className="w-[260px] h-10 px-5 border border-gray-300 rounded text-[16px] bg-white hover:bg-gray-50 transition-all duration-2000">
                ⇅ Sort by: {selectedSort}
              </button>

              <div className="absolute right-0 top-full mt-1 hidden group-hover:block w-56 bg-white border border-gray-300 rounded-md shadow-lg z-50">
                {sortOptions.map((option) => (
                  <button
                    key={option}
                    onClick={() => setSelectedSort(option)}
                    
                    className="block w-full px-4 py-2 text-left text-[15px] hover:bg-gray-100"
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
          </div>
          {/* filter items */}
          {isFilterOpen && (
            <div className="fixed inset-0 z-50 bg-black/40">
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
                          key={option}
                          onClick={() => setSelectedSort(option)}
                          className="flex cursor-pointer items-center gap-2 px-4 py-2 text-sm text-[#211e1e]"
                        >
                          <span className="relative inline-flex h-4 w-4 items-center justify-center rounded-full border border-black bg-white">
                            {selectedSort === option && (
                              <span className="h-2 w-2 rounded-full bg-black" />
                            )}
                          </span>
                          <span>{option}</span>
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
                        className={`rounded-sm border px-4 py-2 text-[16px] transition-all ${
                          selectedBrand === brand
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
                        className={`rounded-sm border px-4 py-2 text-[16px] ${
                          selectedSize === size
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
                          className={`flex items-center justify-center gap-2  border px-3 py-2 text-sm ${
                            selectedColors.includes(color)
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
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-4">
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

import Footer from "../components/Footer";
import home from "../assets/images/home/home.jpg";
import ProductCard from "../components/ProductCard";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import { Autoplay } from "swiper/modules";
import ProductSection from "../components/HeroSection";
import "swiper/css";
import "swiper/css/navigation";
import slider1 from "../assets/images/home/slider1.png";
import slider2 from "../assets/images/home/slider2.png";
import slider3 from "../assets/images/home/slider3.png";
import slider4 from "../assets/images/home/slider4.png";

export default function Home() {
  const brands = [
    "https://zandokh.com/image/catalog/banner/2026/ZANDO%20Web/Voucher/Zando_Web%20(8).png",
    "https://zandokh.com/image/catalog/banner/2026/ZANDO%20Web/Voucher/Ten11_Web%20(8).png",
    "https://zandokh.com/image/catalog/banner/2026/ZANDO%20Web/Voucher/Routine_Web%20(8).png",
    "https://zandokh.com/image/catalog/banner/2026/ZANDO%20Web/Voucher/TagSpace_Web%20(8).png",
    "https://zandokh.com/image/catalog/banner/2026/ZANDO%20Web/Voucher/Gatoni_Web%20(8).png",
    "https://zandokh.com/image/catalog/banner/2026/ZANDO%20Web/Voucher/Sisburma_Web%20(8).png",
    "https://zandokh.com/image/catalog/banner/2026/ZANDO%20Web/Voucher/Routine_Web%20(8).png",
    "https://zandokh.com/image/catalog/banner/2026/ZANDO%20Web/Voucher/TagSpace_Web%20(8).png",
    "https://zandokh.com/image/catalog/banner/2026/ZANDO%20Web/Voucher/361_Web%20(8).png",
    "https://zandokh.com/image/catalog/banner/2026/ZANDO%20Web/Voucher/Pomelo_Web%20(8).png",
  ];
  const brandAutoplay = [
    slider1,
    slider2,
    slider3,
    slider4,
  ];
  const categories = [
    "https://zandokh.com/image/catalog/banner/2026/ZANDO%20Web/1.jpg",
    "https://zandokh.com/image/catalog/banner/2026/ZANDO%20Web/2.jpg",
    "https://zandokh.com/image/catalog/banner/2026/ZANDO%20Web/3.jpg",
    "https://zandokh.com/image/catalog/banner/2026/ZANDO%20Web/4.jpg",
    "https://zandokh.com/image/catalog/banner/2026/ZANDO%20Web/5.jpg",
    "https://zandokh.com/image/catalog/banner/2026/ZANDO%20Web/6.jpg",
  ];
  const products = [
    {
      id: 1,
      image: "https://zandokh.com/image/cache/catalog/products/2025-08/21225061347/ZANDO120820256287-cr-450x672.jpg",
      title: "Regular Sweatshirt",
      price: "US $5.99",
      oldPrice: "US $19.95",
      discount: "-70%",
      brand: "TEN11",
      colors: ["#000000", "#8BC34A"],
    },
    {
      id: 2,
      image: "https://zandokh.com/image/cache/catalog/products/2025-08/22225041452/ZD__0746-cr-450x672.jpg",
      title: "Mini Karo Skirt",
      price: "US $3.32US ",
      oldPrice: "US $16.59",
      discount: "-60%",
      brand: "TEN11",
    },
    {
      id: 3,
      image: "https://zandokh.com/image/cache/catalog/products/2025-09/12225081721/ZD__2848-cr-450x672.jpg",
      title: "Denim Cargo Jeans",
      price: "US $7.98",
      oldPrice: "US $26.59",
      discount: "-60%",
      brand: "ZANDO",
    },
    {
      id: 4,
      image: "https://zandokh.com/image/cache/catalog/products/2025-06/22225031268/AFTERNOON4964-cr-450x672.jpg",
      title: "Regular T-Shirts With Printed",
      price: "US $4.38",
      oldPrice: "US $14.59",
      discount: "-60%",
      brand: "TEN11",
      colors: ["pink", "black"],
    },
  ];
  const Catch = [
    {
      id: 1,
      image: "https://zandokh.com/image/cache/catalog/products/2026-05/75125101376/image_2026-05-10_14-58-35-cr-450x672.jpg",
      title: "Calculator",
      price: "US $2.51",
      oldPrice: "US $2.95",
      discount: "-70%",
      brand: "HYGGE",
      colors: ["pink", "#8BC34A", "#C481E6"],
    },
    {
      id: 2,
      image: "https://zandokh.com/image/cache/catalog/products/2026-04/75125061261/Book%20(4)-cr-450x672.jpg",
      title: "Spiral Notebook",
      price: "US $1.35",
      oldPrice: "US $1.59",
      discount: "-60%",
      brand: "HYGGE",
      colors: ["#000000", "#8BC34A", "#FF0000"],
    },
    {
      id: 3,
      image: "https://zandokh.com/image/cache/catalog/products/2026-06/15225111228/image_2026-05-24_18-29-40-cr-450x672.jpg",
      title: "Plush Bubble Blanket",
      price: "US $12.53",
      oldPrice: "US $14.74",
      discount: "-60%",
      brand: "ZANDO",
      colors: ["pink", "#8BC34A", "#FF0000"],
    },
    {
      id: 4,
      image: "https://zandokh.com/image/cache/catalog/products/2026-05/11512512147/1.%20(3)-cr-450x672.png",
      title: "Pillowcase Set",
      price: "US $3.05",
      oldPrice: "US $3.59",
      discount: "-60%",
      brand: "ZANDO",
    },
  ];
  const Accessories = [
    {
      id: 1,
      image: "https://zandokh.com/image/cache/catalog/products/2025-10/2522505877/3-cr-450x672.jpg",
      title: "TEN11 Umbrella",
      price: "US $10.95",
      oldPrice: "US $17.95",
      discount: "-70%",
      brand: "TEN11",
    },
    {
      id: 2,
      image: "https://zandokh.com/image/cache/catalog/products/2025-11/15225091184/ZD__9464-cr-450x672.jpg",
      title: "Cargo Shoulder Bag",
      price: "US $11.48",
      oldPrice: "US $22.95",
      discount: "-60%",
      brand: "Routine",
    },
    {
      id: 3,
      image: "https://zandokh.com/image/cache/catalog/products/2025-11/15225091181/ZD__9435-cr-450x672.jpg",
      title: "Rounded Bag",
      price: "US $9.30",
      oldPrice: "US $18.59",
      discount: "-60%",
      brand: "Routine",
    },
    {
      id: 4,
      image: "https://zandokh.com/image/cache/catalog/products/2026-04/5582507133/H7_01206-cr-450x672.jpg",
      title: "Backpack",
      price: "US $24.35",
      oldPrice: "US $40.59",
      discount: "-60%",
      brand: "Routine",
    },
  ];
  const TrendStyles = [
    {
      id: 1,
      image: "https://zandokh.com/image/cache/catalog/products/2026-06/22226022092/PTAK0331-cr-450x672.jpg",
      title: " Graphic Off-Shoulder T-shirt",
      price: "US $11.67",
      oldPrice: "US $14.59",
      discount: "-70%",
      brand: "TEN11",
    },
    {
      id: 2,
      image: "https://zandokh.com/image/cache/catalog/products/2026-06/12226042757/PTAK3440-cr-450x672.jpg",
      title: "Off-Shoulder Top",
      price: "US $10.87",
      oldPrice: "US $13.59",
      discount: "-60%",
      brand: "Routine",
    },
    {
      id: 3,
      image: "https://zandokh.com/image/cache/catalog/products/2026-06/11226041804/PTAK0227-cr-450x672.jpg",
      title: "Waffle Knit Zip Polo",
      price: "US $16.76",
      oldPrice: "US $20.95",
      discount: "-60%",
      brand: "Routine",
    },
    {
      id: 4,
      image: "https://zandokh.com/image/cache/catalog/products/2026-06/11226051990/PTAK0549-cr-450x672.jpg",
      title: "Long Sleeves Polo Shirt",
      price: "US $17.06",
      oldPrice: "US $18.95",
      discount: "-60%",
      brand: "Routine",
    },
  ];
  const OxfitAtelier = [
    {
      id: 1,
      image: "https://zandokh.com/image/cache/catalog/products/2026-17/21226021779/PTAK6997-cr-450x672.jpg",
      title: "Regular Karo Shirt",
      price: "US $22.95",
      discount: "-70%",
      brand: "TEN11",
    },
    {
      id: 2,
      image: "https://zandokh.com/image/cache/catalog/products/2026-05/21226021706/PTAK0084-cr-450x672.jpg",
      title: "Regular Sweatshirt",
      price: "US $17.63",
      oldPrice: "US $19.59",
      discount: "-60%",
      brand: "Routine",
    },
    {
      id: 3,
      image: "https://zandokh.com/image/cache/catalog/products/2026-05/22226022181/STU_1343-cr-450x672.jpg",
      title: "Cropped Tank Top",
      price: "US $12.59",
      discount: "-60%",
      brand: "Routine",
    },
    {
      id: 4,
      image: "https://zandokh.com/image/cache/catalog/products/2026-17/21226021727/PTAK6954-cr-450x672.jpg",
      title: "Wide A-Line Trousers",
      price: "US $22.95",
      discount: "-60%",
      brand: "Routine",
    },
  ];
  const AllUnder = [
    {
      id: 1,
      image: "https://zandokh.com/image/cache/catalog/products/2026-04/22226011979/STU_0012-cr-450x672.jpg",
      title: "Tube Top",
      price: "US $5.57",
      oldPrice: "US $7.95",
      discount: "-70%",
      brand: "TEN11",
    },
    {
      id: 2,
      image: "https://zandokh.com/image/cache/catalog/products/2026-04/12225122531/STU_9938-cr-450x672.jpg",
      title: "Cami Bow Top",
      price: "US $6.97",
      oldPrice: "US $9.95",
      discount: "-60%",
      brand: "Routine",
    },
    {
      id: 3,
      image: "https://zandokh.com/image/cache/catalog/products/2026-03/5162603004/STU_0155-cr-450x672.jpg",
      title: "Sport Life T-Shirt",
      price: "US $5.79",
      oldPrice: "US $28.95",
      discount: "-60%",
      brand: "Routine",
    },
    {
      id: 4,
      image: "https://zandokh.com/image/cache/catalog/products/2026-03/22226011949/STU_8078-cr-450x672.jpg",
      title: "Halter Top",
      price: "US $6.27",
      oldPrice: "US $8.95",
      discount: "-60%",
      brand: "Routine",
    },
  ];
  const Footwear = [
    {
      id: 1,
      image: "https://zandokh.com/image/cache/catalog/products/2026-03/5152602123z%20%20replace/PTAK8089-cr-450x672.jpg",
      title: "Lifestyle Sneakers",
      price: "US $14.12",
      oldPrice: "US $70.59",
      discount: "-70%",
      brand: "TEN11",
    },
    {
      id: 2,
      image: "https://zandokh.com/image/cache/catalog/products/2026-03/5262508042/TAKK8109-cr-450x672.jpg",
      title: "Cushion Running Sneakers",
      price: "US $53.80",
      oldPrice: "US $107.59",
      discount: "-60%",
      brand:"Routine",
    },
    {
      id: 3,
      image: "https://zandokh.com/image/cache/catalog/products/2026-01/5272505006BK/TAKK3425-cr-450x672.jpg",
      title: "Multifunctional Outdoor Sneakers",
      price: "US $24.30",
      oldPrice: "US $48.59",
      discount: "-60%",
      brand: "Routine",
    },
    {
      id: 4,
      image: "https://zandokh.com/image/cache/catalog/products/2026-01/5252512132/8J6A8968-cr-450x672.jpg",
      title: "Retro Culture Sneakers",
      price: "US $28.30",
      oldPrice: "US $56.59",
      discount: "-60%",
      brand: "Routine",
    },
  ];

  return (
    <div className="max-w-7xl mx-auto">

      {/* Hero Banner */}
      <div className="relative px-4 lg:px-8">
        <img
          src={home}
          alt="Home"
          className="w-full object-cover"
        />

        {/* Buttons */}
        <div className="absolute bottom-6 sm:bottom-10 left-1/2 -translate-x-1/2 flex gap-4">
          <button className="px-8 py-3 border border-black text-black rounded-sm uppercase font-semibold hover:bg-black hover:text-white transition cursor-pointer">
            Man
          </button>

          <button className="px-8 py-3 border border-black text-black rounded-sm uppercase font-semibold hover:bg-black hover:text-white transition cursor-pointer">
            Woman
          </button>
        </div>
      </div>

      {/* Brand Slider */}
      <section className="py-1 px-4">
        <Swiper
          modules={[Navigation]}
          navigation
          loop={true}
          spaceBetween={20}
          slidesPerView={6}
          breakpoints={{
            320: {
              slidesPerView: 2,
              spaceBetween: 10,
            },
            640: {
              slidesPerView: 3,
              spaceBetween: 15,
            },
            768: {
              slidesPerView: 4,
              spaceBetween: 20,
            },
            1024: {
              slidesPerView: 5,
              spaceBetween: 20,
            },
            1280: {
              slidesPerView: 6,
              spaceBetween: 20,
            },
          }}
          className="overflow-hidden"
        >
          {brands.map((brand, index) => (
            <SwiperSlide key={index}>
              <div className="overflow-hidden rounded-lg cursor-pointer">
                <img
                  src={brand}
                  alt={`Brand ${index + 1}`}
                  className="w-full transition-transform duration-300 hover:scale-105"
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </section>
      <div className="px-4">
        <Swiper
          modules={[Autoplay]}
          loop
          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          slidesPerView={1}
        >
          {brandAutoplay.map((brand, index) => (
            <SwiperSlide key={index}>
              <img
                src={brand}
                alt={`Slide ${index + 1}`}
                className="w-full object-cover"
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
      <ProductSection
        title="🤑 Mid Year Sale 🤑"
        buttonText="Shop More →"
        products={products}
      />
      <ProductSection
        title="🤑 Mid Year Sale 🤑"
        buttonText="Shop More →"
        products={Catch}
      />
      <ProductSection
        title="🛒 Shop Accessories 🛒"
        buttonText="Shop More →"
        products={Accessories}
      />
      <ProductSection
        title="🔥 On Trend Styles 🔥"
        buttonText="Shop More →"
        products={TrendStyles}
      />
      <div className="my-8">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 gap-4">
          {categories.map((image, index) => (
            <div
              key={index}
              className="overflow-hidden rounded-md cursor-pointer group"
            >
              <img
                src={image}
                alt={`Category ${index + 1}`}
                className="w-full h-auto object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>
          ))}
        </div>
      </div>
      <ProductSection
        title="⚡️ Oxfit Atelier Collection ⛓️"
        buttonText="Shop More →"
        products={OxfitAtelier}
      />
      <ProductSection
        title="⚡All Under $9.99 🛒"
        buttonText="Shop More →"
        products={AllUnder}
      />
      <ProductSection
        title="Footwear Savings, Every Day Vibes 👟"
        buttonText="Shop More →"
        products={Footwear}
      />

      <Footer />
    </div>
  );
}
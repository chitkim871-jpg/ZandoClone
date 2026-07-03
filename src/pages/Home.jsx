import Footer from "../components/Footer";
import home from "../assets/images/home/home.jpg";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import { Autoplay } from "swiper/modules";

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

      <Footer />
    </div>
  );
}
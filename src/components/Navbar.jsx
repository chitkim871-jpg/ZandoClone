import { Link } from "react-router-dom";
import {useState} from "react";
import SearchBar from "./SearchBar";
import { useRef, useEffect } from "react";

export default function Navbar() {

  const [openNotification, setOpenNotification] = useState(false);
  const [openshopping, setOpenshopping] = useState(false);
  const [openLogin, setOpenLogin] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [activeMenu, setActiveMenu] = useState(null);
  const [activeTab, setActiveTab] = useState("login");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const provinces = [
    "Banteay Meanchey",
    "Battambang",
    "Kampong Cham",
    "Kampong Chhnang",
    "Kampong Speu",
    "Kampong Thom",
    "Kampot",
    "Kandal",
    "Kep",
    "Koh Kong",
    "Kratie",
    "Mondulkiri",
    "Oddar Meanchey",
    "Pailin",
    "Phnom Penh",
    "Preah Vihear",
    "Prey Veng",
    "Pursat",
    "Ratanakiri",
    "Siem Reap",
    "Preah Sihanouk",
    "Stung Treng",
    "Svay Rieng",
    "Takeo",
    "Tboung Khmum",
  ];

  const [openProvince, setOpenProvince] = useState(false);
  const [selectedProvince, setSelectedProvince] = useState("");
  useEffect(() => {
    function handleClickOutside(e) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target)
      ) {
        setOpenProvince(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);

    return () =>
      document.removeEventListener(
        "mousedown",
        handleClickOutside
      );
  }, []);
  const dropdownRef = useRef(null);
  return (
    <header className="relative z-50 bg-white shadow-md">
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 lg:px-6">
        <div className="flex items-center">
          <button
            type="button"
            className="mr-3 lg:hidden"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
          >
            <span className="material-symbols-outlined text-3xl">menu</span>
          </button>

          {/* LEFT MENU */}
          <ul className="hidden gap-8 font-medium lg:flex">

          {/* WOMEN */}
          <li
            className="relative"
            onMouseEnter={() => setActiveMenu("women")}
            onMouseLeave={() => setActiveMenu(null)}
          >
            <span className="cursor-pointer py-6 block">WOMEN</span>

            {/* Mega Menu */}
            <div
              className={`fixed left-0 top-20 w-full bg-white shadow-lg border-t z-50 transition-all duration-300 ${activeMenu === "women"
                ? "opacity-100 visible"
                : "opacity-0 invisible"
                }`}
            >
              <div className="max-w-7xl mx-auto px-10 py-8 grid grid-cols-6 gap-10 text-[14px]">

                {/* New In */}
                <div>
                  <h3 className="font-bold mb-4"><Link to="/women">New In</Link></h3>
                  <ul className="space-y-2 text-gray-600">
                    <li>KIDS</li>
                    <li>Lifestyle</li>
                    <li>Smart Casual</li>
                    <li>Sportlife</li>
                    <li>New In Top</li>
                    <li>New In Bottom</li>
                    <li>New In Dress</li>
                  </ul>
                </div>

                {/* Clothing */}
                <div>
                  <h3 className="font-bold mb-4"><Link to="/womenclothing">Clothing</Link></h3>
                  <ul className="space-y-2 text-gray-600">
                    <li>All</li>
                    <li>Tops</li>
                    <li>Dresses</li>
                    <li>T-Shirts</li>
                    <li>Polo Shirts</li>
                    <li>Shirts & Blouses</li>
                    <li>Jumpsuits</li>
                    <li>Blazers & Jackets</li>
                    <li>Vests & Cardigans</li>
                    <li>Hoodies & Sweatshirts</li>
                    <li>Sportswear</li>
                    <li>Skorts & Skirts</li>
                    <li>Trousers</li>
                    <li>Shorts</li>
                    <li>Jeans</li>
                    <li>Sleepwear</li>
                    <li>Undergarments</li>
                  </ul>
                </div>

                {/* Accessories */}
                <div>
                  <h3 className="font-bold mb-4">Accessories</h3>
                  <ul className="space-y-2 text-gray-600">
                    <li>All</li>
                    <li>Bags</li>
                    <li>Socks</li>
                    <li>Belts</li>
                    <li>Caps & Hats</li>
                    <li>Glasses</li>
                    <li>Merchandise</li>
                  </ul>
                </div>

                {/* Shoes */}
                <div>
                  <h3 className="font-bold mb-4">Shoes</h3>
                  <ul className="space-y-2 text-gray-600">
                    <li>All</li>
                    <li>Running Shoes</li>
                    <li>Heels</li>
                    <li>Sandals</li>
                    <li>Sneakers</li>
                    <li>Flats & Loafers</li>
                  </ul>
                </div>

                {/* Shop by collection */}
                <div>
                  <h3 className="font-bold mb-4">Collection</h3>
                  <ul className="space-y-2 text-gray-600">
                    <li>All</li>
                    <li>CLOCK IT</li>
                    <li>Oxfit Atelier</li>
                  </ul>
                </div>

                {/* Sale */}
                <div>
                  <h3 className="font-bold mb-4 text-red-500">SALE</h3>
                  <ul className="space-y-2 text-red-500">
                    <li>Clothing</li>
                    <li>Accessories</li>
                    <li>Shoes</li>
                    <li>Shop by Collection</li>
                  </ul>
                </div>

              </div>
            </div>
          </li>

          {/* Man */}
          <li className="relative group"
            onMouseEnter={() => setActiveMenu("men")}
            onMouseLeave={() => setActiveMenu(null)}
          >
            <span className="cursor-pointer py-6 block">MEN</span>

            {/* Mega Menu */}
            <div
              className={`fixed left-0 top-20 w-full bg-white shadow-lg border-t z-50 transition-all duration-300 ${activeMenu === "men"
                ? "opacity-100 visible"
                : "opacity-0 invisible"
                }`}
            >
              <div className="max-w-7xl mx-auto px-10 py-8 grid grid-cols-6 gap-10 text-[14px]">

                <div>
                  <h3 className="font-bold mb-4"><Link to="/men">New In</Link></h3>
                  <ul className="space-y-2 text-gray-600">
                    <li>All</li>
                    <li>Lifestyle</li>
                    <li>Smart Casual</li>
                    <li>Sportlife</li>
                    <li>New In Top</li>
                    <li>New In Bottom</li>
                    <li>New In Outerwear</li>
                  </ul>
                </div>

                <div>
                  <h3 className="font-bold mb-4"><Link to="/clothing">Clothing</Link></h3>
                  <ul className="space-y-2 text-gray-600">
                    <li>All</li>
                    <li>Tops</li>
                    <li>Shirts</li>
                    <li>T-Shirts</li>
                    <li>Polo Shirts</li>
                    <li>Blazers & Jackets</li>
                    <li>Jackets & Coats</li>
                    <li>Vests & Cardigans</li>
                    <li>Hoodies & Sweatshirts</li>
                    <li>Sportswear</li>
                    <li>Pants & Sweatpants</li>
                    <li>Trousers</li>
                    <li>Jeans</li>
                    <li>Boxers</li>
                    <li>Sleepwear</li>

                  </ul>
                </div>

                <div>
                  <h3 className="font-bold mb-4">Accessories</h3>
                  <ul className="space-y-2 text-gray-600">
                    <li>All</li>
                    <li>Bags</li>
                    <li>Caps & Hats</li>
                    <li>Glasses</li>
                    <li>Socks</li>
                    <li>Merchandise</li>
                  </ul>
                </div>

                <div>
                  <h3 className="font-bold mb-4 ">Shoes</h3>
                  <ul className="space-y-2 ">
                    <li>All</li>
                    <li>Running Shoes</li>
                    <li>Sandals</li>
                    <li>Sneakers</li>
                  </ul>
                </div>

                <div>
                  <h3 className="font-bold mb-4 ">Shop by collection</h3>
                  <ul className="space-y-2 ">
                    <li>All</li>
                    <li>CLOCK IT</li>
                    <li>Oxfit Atelier</li>
                  </ul>
                </div>

                <div>
                  <h3 className="font-bold mb-4 text-red-500">SALE</h3>
                  <ul className="space-y-2 text-red-500">
                    <li>Clothing</li>
                    <li>Accessories</li>
                    <li>Shoes</li>
                    <li>Shop by Collection</li>
                  </ul>
                </div>

              </div>
            </div>
          </li>

          {/* KIDS */}
          <li className="relative group"
            onMouseEnter={() => setActiveMenu("kids")}
            onMouseLeave={() => setActiveMenu(null)}>
            <span className="cursor-pointer py-6 block">KIDS</span>

            {/* Mega Menu */}
            <div
              className={`fixed left-0 top-20 w-full bg-white shadow-lg border-t z-50 transition-all duration-300 ${activeMenu === "kids"
                ? "opacity-100 visible"
                : "opacity-0 invisible"
                }`}
            >
              <div className="max-w-7xl mx-auto px-10 py-8 grid grid-cols-6 gap-10 text-[14px]">

                {/* Boys */}
                <div>
                  <h3 className="font-bold text-[16px] mb-4">
                    <Link to="/kids">Boys</Link>
                  </h3>

                  <ul className="space-y-2 text-[16px] text-gray-600">
                    <li>All</li>
                    <li>Clothing</li>
                    <li>Accessories</li>
                    <li>Shoes</li>
                    <li className="text-red-500">SALE</li>
                  </ul>
                </div>

                {/* Girls */}
                <div>
                  <h3 className="font-bold text-[16px] mb-4">
                    <Link to="/girl">Girls</Link>
                  </h3>

                  <ul className="space-y-2 text-[16px] text-gray-600">
                    <li>All</li>
                    <li>Clothing</li>
                    <li>Accessories</li>
                    <li>Shoes</li>
                    <li className="text-red-500">SALE</li>
                  </ul>
                </div>

              </div>
            </div>
          </li>
          {/* Z.HOME */}
          <li className="relative group"
            onMouseEnter={() => setActiveMenu("zhome")}
            onMouseLeave={() => setActiveMenu(null)}>
            <span className="cursor-pointer py-6 block">Z.HOME</span>

            {/* Mega Menu */}
            <div
              className={`fixed left-0 top-20 w-full bg-white shadow-lg border-t z-50 transition-all duration-300 ${activeMenu === "zhome"
                ? "opacity-100 visible"
                : "opacity-0 invisible"
                }`}
            >
              <div className="max-w-7xl mx-auto px-10 py-8 grid grid-cols-6 gap-10 text-[14px]">

                <div>
                  <h3 className="font-bold mb-4"><Link to="/zhome">Bedroom Essentials</Link></h3>
                  <ul className="space-y-2 text-gray-600">
                    <li>All</li>
                    <li>Pillow</li>
                    <li>Cushions</li>
                    <li>Mattress</li>
                    <li>Quilt</li>
                    <li>Pillow Case</li>
                  </ul>
                </div>

                <div>
                  <h3 className="font-bold mb-4"><Link to="/bathessential">Bath Essentials</Link></h3>
                  <ul className="space-y-2 text-gray-600">
                    <li>All</li>
                    <li>Towels</li>
                    <li>Accessories</li>
                  </ul>
                </div>

                <div>
                  <h3 className="font-bold mb-4">Living Essentials</h3>
                  <ul className="space-y-2 text-gray-600">
                    <li>All</li>
                    <li>Mat</li>
                    <li>Slippers</li>
                    <li>Home Decoration</li>
                    <li>Basket & Organizer</li>
                  </ul>
                </div>

              </div>
            </div>
          </li>

          {/* Lifestyle */}
          <li className="relative group"
            onMouseEnter={() => setActiveMenu("lifestyle")}
            onMouseLeave={() => setActiveMenu(null)}>
            <span className="cursor-pointer py-6 block">LIFESTYLE</span>

            {/* Mega Menu */}
            <div
              className={`fixed left-0 top-20 w-full bg-white shadow-lg border-t z-50 transition-all duration-300 ${activeMenu === "lifestyle"
                ? "opacity-100 visible"
                : "opacity-0 invisible"
                }`}
            >
              <div className="max-w-7xl mx-auto px-2 py-14 grid grid-cols-7 gap-10 text-[14px]">

                <div>
                  <h3 className="font-bold mb-3"><Link to="/lifestyle">Bedroom Essentials</Link></h3>
                  <ul className="space-y-1 text-gray-600">
                    <li>All</li>
                    <li>Board Games</li>
                    <li>Blind Boxes</li>
                    <li>Toys</li>
                  </ul>
                </div>

                <div>
                  <h3 className="font-bold mb-3"><Link to="/lifestyle_living">Home & Living</Link></h3>
                  <ul className="space-y-1 text-gray-600">
                    <li>All</li>
                    <li>Storage</li>
                    <li>Kitchen & Dining</li>
                    <li>Home Accessories</li>
                  </ul>
                </div>

                <div>
                  <h3 className="font-bold mb-3 whitespace-nowrap">
                    Fragrance & Personal Care
                  </h3>
                  <ul className="space-y-1 text-gray-600">
                    <li>All</li>
                    <li>Fragrance</li>
                    <li>Personal Care</li>
                  </ul>
                </div>

                <div>
                  <h3 className="font-bold mb-3">Travel & Outdoor</h3>
                  <ul className="space-y-1 text-gray-600">
                    <li>All</li>
                    <li>Drinkware</li>
                    <li>Outdoor Essential</li>
                    <li>Luggage</li>
                  </ul>
                </div>

                <div>
                  <h3 className="font-bold mb-3">Accessories</h3>
                  <ul className="space-y-1 text-gray-600">
                    <li>All</li>
                    <li>Keychains & Charms</li>
                    <li>Jewelry</li>
                    <li>Hair Accessories</li>
                    <li>Hats & Caps</li>
                    <li>Socks</li>
                    <li>Umbrellas</li>
                  </ul>
                </div>

                <div>
                  <h3 className="font-bold mb-3">Plushies</h3>
                  <ul className="space-y-1 text-gray-600">
                    <li>All</li>
                    <li>Plush Toys</li>
                    <li>Plush pillows</li>
                  </ul>
                </div>

                <div>
                  <h3 className="font-bold mb-3">Stationery</h3>
                  <ul className="space-y-1 text-gray-600">
                    <li>All</li>
                    <li>Stickers</li>
                    <li>Books</li>
                    <li>Stationery Sets</li>
                    <li>Writing Supplies</li>
                  </ul>
                </div>
              </div>
            </div>
          </li>

        </ul>
        </div>

        <Link to="/" className="text-3xl font-bold tracking-wider">
          ZANDO
        </Link>

        <div className="flex items-center gap-3">
          <div className="hidden lg:block">
            <SearchBar onSearch={(query) => console.log(query)} />
          </div>

          <button type="button" className="hidden md:block lg:hidden">
            <span className="material-symbols-outlined">search</span>
          </button>

          <button
            type="button"
            className="hidden lg:block"
            onClick={() => {
              setOpenshopping(false);
              setOpenNotification(true);
            }}
          >
            <span className="material-symbols-outlined">notifications</span>
          </button>

          <Link to="/favorites" className="hidden lg:block">
            <span className="material-symbols-outlined">favorite</span>
          </Link>

          <button
            type="button"
            onClick={() => {
              setOpenNotification(false);
              setOpenshopping(true);
            }}
          >
            <span className="material-symbols-outlined">shopping_bag</span>
          </button>

          <button
            type="button"
            className="hidden bg-black px-4 py-2 rounded text-white lg:block"
            onClick={() => setOpenLogin(true)}
          >
            LOGIN
          </button>

          <button
            type="button"
            className="hidden bg-black px-4 py-2 rounded text-white lg:block"
            onClick={() => setOpenLogin(true)}
          >
            REGISTER
          </button>
        </div>
      </nav>

      {mobileMenuOpen && (
        <div className="border-t bg-white px-4 py-4 lg:hidden">
          <div className="flex flex-col gap-3 text-sm font-semibold uppercase">
            <Link to="/women" className="py-2">
              Women
            </Link>
            <Link to="/men" className="py-2">
              Men
            </Link>
            <Link to="/kids" className="py-2">
              Kids
            </Link>
            <Link to="/zhome" className="py-2">
              Z.Home
            </Link>
            <Link to="/lifestyle" className="py-2">
              Lifestyle
            </Link>
          </div>
        </div>
      )}
      {/* Overlay */}
      <div
        onClick={() => setOpenNotification(false)}
        className={`fixed inset-0 bg-black/40 transition-opacity duration-300 z-40 ${openNotification
          ? "opacity-100 visible"
          : "opacity-0 invisible"
          }`}
      />

      {/* Drawer */}
      <div
        className={`fixed top-0 right-0 h-screen w-full sm:w-130 bg-white shadow-2xl z-50 flex flex-col transition-transform duration-300 ${openNotification ? "translate-x-0" : "translate-x-full"
          }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b shrink-0 ">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <span className="text-base">
              Notifications
            </span>
          </h2>

          <button onClick={() => setOpenNotification(false)}>
            ✕
          </button>
        </div>

        {/* Notification List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {/* Notifications */}
          <div className="flex items-start gap-3 p-4 border-b border-gray-200">
            <span className="material-symbols-outlined ">
              notifications
            </span>
            <div>
              <p className="font-semibold text-gray-900">
                🚨 Mid-Year Sale Last Call 🚨
              </p>
            </div>
          </div>
          <div className="m-1.5 flex items-center justify-center">
            <img
              src="https://zandokh.com/image/catalog/banner/2026/ZANDO%20App/Big%20Sale%20/l/MidYearSale_PopUp_ZANDO%20(1000x1000)%20(3).jpg"
              alt="Example"
              className="w-117.5 h-117.5 object-cover"
            />
          </div>
          <p className="flex items-start gap-3 p-2 text-sm">
            Get up to 80% OFF your favorites. Be the first one to get the deal on ZANDO APP today! 🤩
          </p>
          <button className="w-117.5 h-10 bg-black text-white px-4 py-2 rounded-sm hover:bg-gray-800 ">
            Shop Now
          </button>

          <div className="flex items-start gap-3 p-4 border-b border-gray-200">
            <span className="material-symbols-outlined ">
              notifications
            </span>
            <div>
              <p className="font-semibold text-gray-900">
                ✨ First Trip, Big Savings! 🚌
              </p>
            </div>
          </div>
          <div className="m-1.5 flex items-center justify-center">
            <img
              src="https://zandokh.com/image/catalog/ZANDO%202026/kkkk/ZandoXBookmebus_1.png"
              alt="Example"
              className="w-117.5 h-117.5 object-cover"
            />
          </div>
          <p className="flex items-start gap-3 p-2 text-sm">
            Enjoy $3 OFF your first BookMeBus booking with code BMBZD! Travel with ease and discover your next fashion favorite on ZANDO.
            Exclusive to first-time users. Offer valid until 30 June 2026. 🛍️🥳
          </p>
          <button className="w-117.5 h-10 bg-black text-white px-4 py-2 rounded-sm hover:bg-gray-800 ">
            Shop Now
          </button>
        </div>
      </div>

      {/* Overlay shopping */}
      {/* Overlay */}
      <div
        onClick={() => setOpenshopping(false)}
        className={`fixed inset-0 bg-black/40 transition-opacity duration-300 z-40 ${openshopping
          ? "opacity-100 visible"
          : "opacity-0 invisible"
          }`}
      />

      {/* Drawer */}
      <div
        className={`fixed top-0 right-0 h-screen w-full sm:w-130 bg-white shadow-2xl z-50 flex flex-col transition-transform duration-300 ${openshopping
          ? "translate-x-0"
          : "translate-x-full"
          }`}
      >
        <div className="flex items-center justify-between p-5 border-b shrink-0">
          <button onClick={() => setOpenshopping(false)}>
            ✕
          </button>
          <span className="material-symbols-outlined">
            favorite
          </span>
        </div>

        <div className="flex-1 flex flex-col items-center justify-center px-8 text-center">
          <h1 className="text-3xl font-bold mb-4">
            Your bag is empty
          </h1>

          <p className="text-gray-600 text-1xl max-w-sm mb-2">
            Check out our latest arrivals stay up-to-date with latest styles
          </p>

          <h2 className="text-2xl font-medium mb-2">
            Start shopping
          </h2>

          <div className="w-full max-w-md space-y-2">
            <button className="w-full h-12 bg-black text-white rounded hover:bg-gray-800">
              Shop women
            </button>

            <button className="w-full h-12 bg-black text-white rounded hover:bg-gray-800">
              Shop men
            </button>
          </div>
        </div>
      </div>
      {/* Login Modal */}
      {openLogin && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white w-100 max-w-[95%] rounded-lg shadow-lg p-6">

            {/* Header */}
            <div className="flex items-center justify-between border-b mb-6">
              <div className="flex">
                <button
                  onClick={() => setActiveTab("login")}
                  className={`pb-3 mr-8 font-semibold border-b-2 ${activeTab === "login"
                    ? "border-black text-black"
                    : "border-transparent text-gray-500"
                    }`}
                >
                  LOGIN
                </button>

                <button
                  onClick={() => setActiveTab("register")}
                  className={`pb-3 font-semibold border-b-2 ${activeTab === "register"
                    ? "border-black text-black"
                    : "border-transparent text-gray-500"
                    }`}
                >
                  REGISTER
                </button>
              </div>

              <button
                onClick={() => setOpenLogin(false)}
                className="text-2xl"
              >
                ✕
              </button>
            </div>

            {/* LOGIN */}
            {activeTab === "login" ? (
              <>
                <p className="text-gray-500 mb-2">Mobile number</p>

                <input
                  type="tel"
                  placeholder="Enter phone number"
                  className="w-full border rounded p-3 mb-4"
                />

                <p className="text-gray-500 mb-2">Password</p>

                <div className="relative mb-5">
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter password"
                    className="w-full border rounded p-3 pr-12"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2"
                  >
                    <span className="material-symbols-outlined">
                      {showPassword ? "visibility_off" : "visibility"}
                    </span>
                  </button>
                </div>

                <button className="w-full bg-black text-white py-3 rounded font-semibold hover:bg-gray-800">
                  LOGIN
                </button>

                <p className="text-center mt-5 font-semibold hover:underline cursor-pointer">
                  Forgot your password?
                </p>

                <p className="text-center my-5">OR</p>

                <button className="w-full border rounded py-3 flex items-center justify-center gap-3 hover:bg-gray-50">
                  <img
                    src="https://www.svgrepo.com/show/475656/google-color.svg"
                    alt="Google"
                    className="w-5 h-5"
                  />
                  Continue with Google
                </button>

                <p className="text-center mt-8 text-gray-600">
                  New to ZANDO?
                  <button
                    onClick={() => setActiveTab("register")}
                    className="ml-1 font-semibold text-black hover:underline"
                  >
                    Register
                  </button>
                </p>
              </>
            ) : (
              <>
                <div className="flex items-center gap-4 mb-5 flex-wrap">
                  <p className="text-gray-700">
                    Gender <span className="text-gray-500">(Required)</span>
                  </p>

                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="radio" name="gender" className="accent-black" />
                    <span>Male</span>
                  </label>

                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="radio" name="gender" className="accent-black" />
                    <span>Female</span>
                  </label>
                </div>

                {/* First & Last Name */}
                <div className="grid grid-cols-2 gap-3 mb-4">
                  <div>
                    <p className="text-gray-700 mb-2">First name</p>

                    <input
                      type="text"
                      placeholder="Enter first name"
                      className="w-full border rounded p-3 outline-none focus:border-black"
                    />
                  </div>

                  <div>
                    <p className="text-gray-700 mb-2">Last name</p>

                    <input
                      type="text"
                      placeholder="Enter last name"
                      className="w-full border rounded p-3 outline-none focus:border-black"
                    />
                  </div>
                </div>

                {/* Mobile */}
                <div className="mb-4">
                  <p className="text-gray-700 mb-2">Mobile number</p>

                  <input
                    type="tel"
                    placeholder="Enter phone number"
                    className="w-full border rounded p-3 outline-none focus:border-black"
                  />
                </div>

                {/* Email */}
                <div className="mb-6">
                  <p className="text-gray-700 mb-2">Email</p>

                  <input
                    type="email"
                    placeholder="Enter email"
                    className="w-full border rounded p-3 outline-none focus:border-black"
                  />
                </div>

                {/* Country & Province */}
                <div className="grid grid-cols-2 gap-3 mb-8">

                  {/* Country */}
                  <button
                    className="border rounded p-3 flex justify-between items-center"
                  >
                    Cambodia

                    <span className="material-symbols-outlined">
                      keyboard_arrow_down
                    </span>
                  </button>

                  {/* Province */}
                  <div className="relative" ref={dropdownRef}>

                    <button
                      type="button"
                      onClick={() => setOpenProvince(!openProvince)}
                      className="w-full border rounded p-3 flex justify-between items-center"
                    >
                      <span
                        className={
                          selectedProvince
                            ? "text-black"
                            : "text-gray-400"
                        }
                      >
                        {selectedProvince || "City/Province"}
                      </span>

                      <span
                        className={`material-symbols-outlined transition ${openProvince ? "rotate-180" : ""
                          }`}
                      >
                        keyboard_arrow_down
                      </span>
                    </button>

                    {openProvince && (
                      <div className="absolute left-0 right-0 top-full mt-1 bg-white border rounded shadow-lg max-h-60 overflow-y-auto z-50">

                        {provinces.map((province) => (
                          <button
                            key={province}
                            type="button"
                            onClick={() => {
                              setSelectedProvince(province);
                              setOpenProvince(false);
                            }}
                            className={`w-full text-left px-4 py-3 hover:bg-gray-100 ${selectedProvince === province
                                ? "bg-gray-100 font-medium"
                                : ""
                              }`}
                          >
                            {province}
                          </button>
                        ))}

                      </div>
                    )}

                  </div>

                </div>

                {/* Create Account */}
                <button className="w-full bg-black text-white py-3 rounded font-semibold hover:bg-gray-800">
                  CREATE ACCOUNT
                </button>

                <p className="text-center my-5">OR</p>

                {/* Google */}
                <button className="w-full border rounded py-3 flex items-center justify-center gap-3 hover:bg-gray-50">
                  <img
                    src="https://www.svgrepo.com/show/475656/google-color.svg"
                    alt="Google"
                    className="w-5 h-5"
                  />

                  Continue with Google
                </button>

                {/* Login */}
                <p className="text-center mt-8 text-gray-600">
                  Already have an account?
                  <button
                    onClick={() => setActiveTab("login")}
                    className="ml-1 font-medium text-black hover:underline"
                  >
                    Login
                  </button>
                </p>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
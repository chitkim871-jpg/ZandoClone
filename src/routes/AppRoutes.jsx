import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home.jsx";
import Women from "../pages/Women.jsx";
import Men from "../pages/Men.jsx";
import Kids from "../pages/Kids.jsx";
import ZHome from "../pages/ZHome.jsx";
import Lifestyle from "../pages/Lifestyle.jsx";
import Favorites from "../pages/Favorites.jsx";
import Cart from "../pages/Cart.jsx";
import Login from "../pages/Login.jsx";
import Register from "../pages/Register.jsx";
import BathEssential from "../pages/BathEssential.jsx";
import WomenClothing from "../pages/WomenClothing.jsx";
import Girl from "../pages/Girl.jsx";
import Clothing from "../pages/Clothing.jsx";
import Lifestyle_living from "../pages/Lifestyle_living.jsx"

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/women" element={<Women />} />
      <Route path="/men" element={<Men />} />
      <Route path="/kids" element={<Kids />} />
      <Route path="/zhome" element={<ZHome />} />
      <Route path="/lifestyle" element={<Lifestyle />} />
      <Route path="/favorites" element={<Favorites />} />
      <Route path="/cart" element={<Cart />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/bathessential" element={<BathEssential />} />
      <Route path="/womenclothing" element={<WomenClothing />} />
      <Route path="/girl" element={<Girl />} />
      <Route path="/clothing" element={<Clothing />} />
      <Route path="/lifestyle_living" element={<Lifestyle_living />} />
    </Routes>
  );
}
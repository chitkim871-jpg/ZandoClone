import {
  FaFacebook,
  FaInstagram,
  FaTiktok,
  FaYoutube,
  FaPhoneAlt,
  FaTelegramPlane,
  FaMapMarkerAlt,
  FaQuestionCircle,
  FaShieldAlt,
  FaEnvelope,
  FaHeart,
} from "react-icons/fa";

import { HiMiniBuildingStorefront } from "react-icons/hi2";

export default function Footer() {
  return (
    <footer className="bg-white ">
      <div className="max-w-350 mx-auto px-6 py-12">

        {/* Top */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">

          {/* Zando App */}
          <div>
            <h3 className="font-bold text-16px mb-6 uppercase">
              Zando App
            </h3>

            <img
              src="https://zandokh.com/image/catalog/logo/qr_code_app.png"
              alt="QR Code"
              className="w-28 h-28 border"
            />

            <h3 className="font-bold text-16px mt-12 mb-5 uppercase">
              We Accept
            </h3>

            <div className="flex flex-wrap gap-3">
              <img src="https://zandokh.com/image/catalog/logo/web-footer/We-accept-payment%E2%80%93for-web-footer-2.png" className="h-8" />
            </div>

            <div className="flex flex-wrap gap-4 mt-4 text-sm text-gray-700">
              <span>🏦 Bank Transfer</span>
              <span>💵 Cash on Delivery</span>
            </div>
          </div>

          {/* Loyalty */}
          <div>
            <h3 className="font-bold text-16px mb-6 uppercase">
              Loyalty
            </h3>

            <div className="flex items-center gap-3 hover:text-gray-500 cursor-pointer">
              <FaHeart />
              Membership & Benefits
            </div>
          </div>

          {/* Follow */}
          <div>
            <h3 className="font-bold text-16px mb-6 uppercase">
              Follow Us
            </h3>

            <div className="space-y-4">

              <div className="flex items-center gap-3 hover:text-blue-600 cursor-pointer">
                <FaFacebook />
                Facebook
              </div>

              <div className="flex items-center gap-3 hover:text-pink-500 cursor-pointer">
                <FaInstagram />
                Instagram
              </div>

              <div className="flex items-center gap-3 cursor-pointer">
                <FaTiktok />
                TikTok
              </div>

              <div className="flex items-center gap-3 cursor-pointer">
                <FaYoutube />
                Youtube
              </div>

            </div>
          </div>

          {/* Customer */}
          <div>
            <h3 className="font-bold text-16px mb-6 uppercase">
              Customer Services
            </h3>

            <div className="space-y-4">

              <div className="flex items-center gap-3">
                <FaQuestionCircle />
                Online exchange policy
              </div>

              <div className="flex items-center gap-3">
                <FaShieldAlt />
                Privacy Policy
              </div>

              <div className="flex items-center gap-3">
                <FaQuestionCircle />
                FAQs & Guides
              </div>

              <div className="flex items-center gap-3">
                <HiMiniBuildingStorefront />
                Find a store
              </div>

            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold text-16px mb-6 uppercase">
              Contact Us
            </h3>

            <div className="space-y-4">

              <div className="flex items-center gap-3">
                <FaEnvelope />
                customer.care@zandokh.com
              </div>

              <div className="flex items-center gap-3">
                <FaPhoneAlt />
                (+855) 085 330 330
              </div>

              <div className="flex items-center gap-3">
                <FaTelegramPlane />
                Telegram
              </div>

            </div>
          </div>

        </div>

        {/* Bottom */}
        <div className="border-t mt-12 pt-6 flex flex-col md:flex-row justify-end items-center text-sm text-gray-600">
          <p>© 2015 - 2026 Zando. All rights reserved.</p>
        </div>

      </div>
    </footer>
  );
}
import { useState } from "react";
import { Heart, SquareIcon } from "lucide-react";

export default function CategoryCard() {
  const [liked, setLiked] = useState(false);

  return (
    <div className="flex gap-5">
      <div className="w-[335px] bg-white pt-10">
        {/* Image Container */}
        <div className="relative">
          <img
            src="https://zandokh.com/image/cache/catalog/products/2026-06/75126041370/JOTOYS%20(2)-cr-450x672.jpg"
            alt="Toy"
            className="w-full h-[450px] object-cover"
          />

          {/* Text on Image */}
          <div className="absolute bottom-7 right-0 rotate-[-90deg] text-[16px] px-0 py-0">
            JOTOYS
          </div>
        </div>

        {/* Product Info */}
        <div className="mt-3">
          <div className="flex items-center justify-between">
            <p className="text-lg font-semibold">$12.99</p>

            <button
              onClick={() => setLiked(!liked)}
              className="p-0 leading-none"
            >
              <Heart
                size={18}
                className={liked ? "fill-black text-black" : "text-black"}
              />
            </button>
          </div>

          <p className="text-lg">Blind Box</p>
          <div className="flex gap-1 pt-2">
            <SquareIcon size={14} className="text-black" />
            <SquareIcon size={14} className="text-black" />
            <SquareIcon size={14} className="text-black" />
            <SquareIcon size={14} className="text-black" />
          </div>
        </div>
      </div>
      
    </div>
  );
}

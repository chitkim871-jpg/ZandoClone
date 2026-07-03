export default function ProductCard({
    image,
    title,
    price,
    oldPrice,
    discount,
    brand,
    colors,
}) {
    return (
        <div className="bg-white overflow-hidden">
            <div className="relative">
                <img
                    src={image}
                    alt={title}
                    className="w-full h-105 object-cover"
                />

                <div className="absolute top-3 left-3 bg-red-600 text-white px-2 py-1 rounded">
                    {discount}
                </div>

                <div className="absolute bottom-19 right-2 -rotate-90 origin-bottom-right text-sm font-medium tracking-widest uppercase">
                    {brand}
                </div>
            </div>

            <div className="p-3">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <span className="text-red-600 font-bold">{price}</span>

                        <span className="line-through text-gray-400">
                            {oldPrice}
                        </span>
                    </div>

                    <button className="hover:text-red-500 transition">
                        <span className="material-symbols-outlined">
                            favorite
                        </span>
                    </button>
                </div>

                <p >{title}</p>
                <div className="flex gap-2 mt-3">
                    {colors?.map((color, index) => (
                        <span
                            key={index}
                            className="w-4 h-4 rounded-sm border border-gray-950"
                            style={{ backgroundColor: color }}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
}
import React, { useState } from "react";

export default function Filter() {
    const [isOpen, setIsOpen] = useState(false);
    const [sortBy, setSortBy] = useState("Recommend");
    const [selectedBrands, setSelectedBrands] = useState([]);
    const [priceRange, setPriceRange] = useState([2, 35]);
    const [selectedSizes, setSelectedSizes] = useState([]);
    const [selectedColors, setSelectedColors] = useState([]);

    const sortOptions = [
        "Recommend",
        "New items",
        "Price (High First)",
        "Price (Low First)",
        "Discount (High First)",
        "Discount (Low First)",
    ];

    const brands = [
        { name: "Brand A", count: 89 },
        { name: "Brand B", count: 55 },
    ];

    const sizes = [
        "22", "23", "24", "25", "26", "27", "28", "29", "30",
        "31", "32", "33", "34", "35", "36", "37", "38", "39",
        "100", "110", "120", "130", "140", "150", "160", "Free size",
        "2-3Y", "3-4Y", "4-5Y", "5-6Y", "6-7Y", "7-8Y", "8-9Y",
        "9-10Y", "10-11Y", "11-12Y", "12-13Y", "13-14Y", "14-15Y", "21",
    ];

    const colors = [
        { name: "Black", hex: "#111111" },
        { name: "Blue", hex: "#1d4ed8" },
        { name: "Brown", hex: "#7c4a2d" },
        { name: "Cream", hex: "#f5f0e1" },
        { name: "Gray", hex: "#9ca3af" },
        { name: "Green", hex: "#16a34a" },
        { name: "Orange", hex: "#f97316" },
        { name: "Pink", hex: "#ec4899" },
        { name: "Purple", hex: "#7c3aed" },
        { name: "Red", hex: "#dc2626" },
        { name: "White", hex: "#ffffff" },
        { name: "Yellow", hex: "#eab308" },
    ];

    const toggleBrand = (name) =>
        setSelectedBrands((prev) =>
            prev.includes(name) ? prev.filter((b) => b !== name) : [...prev, name]
        );

    const toggleSize = (size) =>
        setSelectedSizes((prev) =>
            prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size]
        );

    const toggleColor = (name) =>
        setSelectedColors((prev) =>
            prev.includes(name) ? prev.filter((c) => c !== name) : [...prev, name]
        );

    const handleClear = () => {
        setSortBy("Recommend");
        setSelectedBrands([]);
        setPriceRange([2, 35]);
        setSelectedSizes([]);
        setSelectedColors([]);
    };

    const handleApply = () => {
        setIsOpen(false);
        // hook your actual filtering/query logic here
    };

    return (
        <div className="p-5 font-sans">
            <button
                onClick={() => setIsOpen(true)}
                className="h-9 px-5 border border-gray-300 rounded text-[16px]"
            >
                ☰ Filter
            </button>

            {isOpen && (
                <div
                    className="fixed inset-0 z-50 flex justify-end bg-black/40"
                    onClick={() => setIsOpen(false)}
                >
                    <div
                        className="flex h-full w-full max-w-105 flex-col bg-white"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Header */}
                        <div className="flex items-center justify-between border-b border-gray-200 px-6 py-5">
                            <h2 className="text-xl font-bold">Filter</h2>
                            <button
                                onClick={() => setIsOpen(false)}
                                className="p-1 text-2xl leading-none text-gray-700"
                            >
                                ×
                            </button>
                        </div>

                        {/* Scrollable body */}
                        <div className="flex-1 overflow-y-auto px-6 py-6">
                            {/* Sort by */}
                            <div className="mb-8">
                                <div className="mb-4 text-lg font-bold">Sort by</div>
                                {sortOptions.map((option) => (
                                    <label
                                        key={option}
                                        className="flex cursor-pointer items-center gap-2.5 py-2"
                                    >
                                        <input
                                            type="radio"
                                            name="sort"
                                            checked={sortBy === option}
                                            onChange={() => setSortBy(option)}
                                            className="h-4 w-4 accent-black"
                                        />
                                        <span className="text-sm text-gray-700">{option}</span>
                                    </label>
                                ))}
                            </div>

                            {/* Brand */}
                            <div className="mb-8">
                                <div className="mb-4 text-lg font-bold">Brand</div>
                                <div className="flex flex-wrap gap-2.5">
                                    {brands.map((brand) => (
                                        <button
                                            key={brand.name}
                                            onClick={() => toggleBrand(brand.name)}
                                            className={`rounded-md border px-4 py-2.5 text-sm ${selectedBrands.includes(brand.name)
                                                    ? "border-black font-semibold"
                                                    : "border-gray-300"
                                                }`}
                                        >
                                            {brand.name} ({brand.count})
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Price Range */}
                            <div className="mb-8">
                                <div className="mb-4 text-lg font-bold">Price Range</div>
                                <div className="mb-3 text-center text-base font-bold">
                                    ${priceRange[0]} - ${priceRange[1]}
                                </div>
                                <div className="relative h-6">
                                    <input
                                        type="range"
                                        min="2"
                                        max="35"
                                        value={priceRange[0]}
                                        onChange={(e) =>
                                            setPriceRange([
                                                Math.min(Number(e.target.value), priceRange[1]),
                                                priceRange[1],
                                            ])
                                        }
                                        className="absolute left-0 top-0 w-full accent-black"
                                    />
                                    <input
                                        type="range"
                                        min="2"
                                        max="35"
                                        value={priceRange[1]}
                                        onChange={(e) =>
                                            setPriceRange([
                                                priceRange[0],
                                                Math.max(Number(e.target.value), priceRange[0]),
                                            ])
                                        }
                                        className="absolute left-0 top-0 w-full accent-black"
                                    />
                                </div>
                                <div className="mt-1 flex justify-between text-sm text-gray-600">
                                    <span>$2</span>
                                    <span>$35</span>
                                </div>
                            </div>

                            {/* Size */}
                            <div className="mb-8">
                                <div className="mb-4 text-lg font-bold">Size</div>
                                <div className="grid grid-cols-3 gap-2.5">
                                    {sizes.map((size) => (
                                        <button
                                            key={size}
                                            onClick={() => toggleSize(size)}
                                            className={`rounded-md border py-3 text-sm ${selectedSizes.includes(size)
                                                    ? "border-black font-semibold"
                                                    : "border-gray-300"
                                                }`}
                                        >
                                            {size}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Color */}
                            <div className="mb-8">
                                <div className="mb-4 text-lg font-bold">Color</div>
                                <div className="grid grid-cols-3 gap-2.5">
                                    {colors.map((color) => (
                                        <button
                                            key={color.name}
                                            onClick={() => toggleColor(color.name)}
                                            className={`flex items-center gap-2 rounded-md border px-3 py-2.5 text-sm ${selectedColors.includes(color.name)
                                                    ? "border-black font-semibold"
                                                    : "border-gray-300"
                                                }`}
                                        >
                                            <span
                                                className="inline-block h-3.5 w-3.5 rounded-sm"
                                                style={{
                                                    backgroundColor: color.hex,
                                                    border:
                                                        color.hex === "#ffffff" ? "1px solid #ddd" : "none",
                                                }}
                                            />
                                            {color.name}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Footer */}
                        <div className="flex gap-3 border-t border-gray-200 px-6 py-4">
                            <button
                                onClick={handleClear}
                                className="flex-1 rounded-md bg-gray-100 py-3.5 text-sm font-semibold text-black"
                            >
                                Clear
                            </button>
                            <button
                                onClick={handleApply}
                                className="flex-2 rounded-md bg-black py-3.5 text-sm font-bold tracking-wide text-white"
                            >
                                APPLY
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
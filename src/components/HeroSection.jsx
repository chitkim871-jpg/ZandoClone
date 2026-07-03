import ProductCard from "./ProductCard";

export default function ProductSection({ title, products }) {
  return (
    <section className="py-2">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-3xl font-bold">{title}</h2>

        <button className="text-gray-600 hover:underline">
          Shop More →
        </button>
      </div>

      {/* Products */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <ProductCard key={product.id} {...product} />
        ))}
      </div>
    </section>
  );
}
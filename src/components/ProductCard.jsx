import { Heart } from "lucide-react";

export default function ProductCard({ product }) {
  const shortTitle =
    product.title.length > 40
      ? product.title.substring(0, 40) + "..."
      : product.title;

  const hasDiscount = product.oldPrice && product.oldPrice > product.price;
  const discountPercent = hasDiscount
    ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
    : 0;

  return (
    <div className="group relative border rounded-2xl shadow-sm hover:shadow-xl transition-all bg-white p-5 flex flex-col items-center text-center">
      {/* Wishlist Icon */}
      <button className="absolute top-3 right-3 text-gray-400 hover:text-red-500 transition">
        <Heart className="w-5 h-5" />
      </button>

      {/* Product Image */}
      <div className="w-44 h-44 overflow-hidden rounded-xl mb-4">
        <img
          src={product.image}
          alt={product.title}
          className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
        />
      </div>

      {/* Product Title */}
      <h2
        className="font-semibold text-base md:text-lg text-gray-900 leading-tight h-12 overflow-hidden"
        title={product.title}
      >
        {shortTitle}
      </h2>

      {/* Price and Discount */}
      <div className="flex items-center justify-center gap-2 mt-2">
        <p className="text-lg font-semibold text-black">
          ${product.price.toLocaleString()}
        </p>
        {hasDiscount && (
          <>
            <p className="text-sm text-gray-400 line-through">
              ${product.oldPrice.toLocaleString()}
            </p>
            <p className="text-sm text-green-600 font-medium">
              {discountPercent}% OFF
            </p>
          </>
        )}
      </div>

      {/* Button */}
      <button className="mt-4 w-full bg-black text-white py-2 rounded-xl font-medium hover:bg-gray-800 transition-all">
        View Details
      </button>
    </div>
  );
}

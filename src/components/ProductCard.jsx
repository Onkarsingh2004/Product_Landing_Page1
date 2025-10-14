import { Heart, ShoppingCart } from "lucide-react";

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
    <div className="group relative border border-gray-200 rounded-2xl shadow-md hover:shadow-2xl transition-all bg-gradient-to-br from-white via-blue-50 to-blue-100 p-5 flex flex-col items-center text-center">
      {/* Wishlist Icon */}
      <button className="absolute top-3 right-3 text-pink-400 hover:text-pink-600 transition">
        <Heart className="w-6 h-6" />
      </button>

      {/* Cart Icon */}
      <button className="absolute top-3 left-3 text-blue-400 hover:text-blue-600 transition">
        <ShoppingCart className="w-6 h-6" />
      </button>

      {/* Product Image */}
      <div className="w-44 h-44 overflow-hidden rounded-xl mb-4 bg-white flex items-center justify-center shadow">
        <img
          src={product.image}
          alt={product.title}
          className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
        />
      </div>

      {/* Product Title */}
      <h2
        className="font-bold text-lg md:text-xl text-blue-900 leading-tight h-12 overflow-hidden"
        title={product.title}
      >
        {shortTitle}
      </h2>

      {/* Price and Discount */}
      <div className="flex items-center justify-center gap-2 mt-2">
        <p className="text-xl font-bold text-blue-800">
          ${product.price.toLocaleString()}
        </p>
        {hasDiscount && (
          <>
            <p className="text-sm text-gray-400 line-through">
              ${product.oldPrice.toLocaleString()}
            </p>
            <p className="text-xs px-2 py-1 rounded-full bg-green-100 text-green-700 font-semibold">
              {discountPercent}% OFF
            </p>
          </>
        )}
      </div>

      {/* Button */}
      <button className="mt-4 w-full bg-gradient-to-r from-blue-600 to-pink-500 text-white py-2 rounded-xl font-semibold hover:from-blue-700 hover:to-pink-600 transition-all flex items-center justify-center gap-2">
        <ShoppingCart className="w-5 h-5" />
        Add to Cart
      </button>
      <button className="mt-2 w-full bg-white border border-blue-500 text-blue-700 py-2 rounded-xl font-semibold hover:bg-blue-50 transition-all">
        View Details
      </button>
    </div>
  );
}

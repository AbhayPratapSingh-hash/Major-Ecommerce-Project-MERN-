import React from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  addToCart,
  increaseQuantity,
  decreaseQuantity,
} from "../redux/reducer/cartSlice.js";
// import products from "../product-api/product.js";

const Card = ({ product, onQuickView }) => {
  // Prevent rendering if product is not passed, to avoid crashes.
  if (!product) {
    return null;
  }

  const dispatch = useDispatch();
  const productInCart = useSelector((state) =>
    state.cart.find((item) => item && item.id === product.id)
  );

  const quantity = productInCart?.quantity || 0;

  const discountedPrice = (
    product.price -
    (product.price * product.discountPercentage) / 100
  ).toFixed(2);

  const renderStars = (rating) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <svg
          key={i}
          className={`w-5 h-5 ${
            i <= Math.round(rating) ? "text-[#E0C097]" : "text-gray-200"
          }`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
        </svg>
      );
    }
    return stars;
  };

  return (
    <div className="bg-[#FDFDFD] rounded-[6px] border border-[#eeeeee] overflow-hidden w-72 group relative transition-all duration-300 hover:shadow-lg hover:scale-[1.02]">
      <figure className="relative w-full h-64 overflow-hidden bg-gray-50">
        <img
          className="w-full h-full object-cover transition-all duration-500 ease-in-out group-hover:scale-105 group-hover:blur-[4px]"
          src={product.thumbnail}
          alt={product.title}
        />
        <div className="absolute top-3 right-3 bg-[#E0C097] text-[#121212] text-xs font-medium px-3 py-1 rounded-[4px]">
          {product.discountPercentage.toFixed(0)}% OFF
        </div>
        <div className="absolute inset-0 bg-white/10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
          <button
            onClick={() => onQuickView && onQuickView(product)}
            className="bg-white/30 backdrop-blur-md border border-white/40 text-[#121212] px-6 py-2 rounded-[4px] font-medium hover:bg-white/50 transition-all shadow-sm"
          >
            Quick View
          </button>
        </div>
      </figure>
      <div className="p-5 flex flex-col grow">
        <h2
          className="text-base font-medium text-[#121212] truncate font-sans"
          title={product.title}
        >
          {product.title}
        </h2>
        <div className="flex items-center mt-2">
          <div className="flex">{renderStars(product.rating)}</div>
          <span className="ml-2 text-xs text-gray-400">
            ({product.rating.toFixed(1)})
          </span>
        </div>
        <div className="mt-3 flex items-baseline space-x-2">
          <p className="text-lg font-semibold text-[#121212]">${discountedPrice}</p>
          <p className="text-sm text-gray-400 line-through decoration-gray-300">
            ${product.price.toFixed(2)}
          </p>
        </div>
        <div className="mt-5 pt-4 border-t border-gray-50 grow flex items-end">
          {productInCart ? (
            <div className="w-full flex items-center justify-between bg-gray-50 rounded-[4px] p-1 border border-gray-100">
              <button
                onClick={() => dispatch(decreaseQuantity(product))}
                className="w-8 h-8 flex items-center justify-center text-[#121212] hover:bg-white rounded-[3px] transition-colors"
              >
                -
              </button>
              <span className="text-sm font-medium text-[#121212]">{quantity}</span>
              <button
                onClick={() => dispatch(increaseQuantity(product))}
                className="w-8 h-8 flex items-center justify-center text-[#121212] hover:bg-white rounded-[3px] transition-colors"
              >
                +
              </button>
            </div>
          ) : (
            <button
              onClick={() => dispatch(addToCart(product))}
              className="w-full bg-[#121212] hover:bg-gray-800 text-white px-4 py-2.5 rounded-[4px] text-sm font-medium transition-all duration-300 shadow-sm hover:shadow-md"
            >
              Add to Cart
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Card;
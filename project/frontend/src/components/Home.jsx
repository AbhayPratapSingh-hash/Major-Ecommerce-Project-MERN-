import React, { useState } from "react";
import Card from "./Card";
import products from "../product-api/product";
import { Filter, Grid3x3, LayoutGrid, X } from "lucide-react";

const Home = () => {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [gridColumns, setGridColumns] = useState(3);
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  // Get unique categories
  const categories = [
    "all",
    ...new Set(products.map((products) => products.category)),
  ];

  // Filter products based on selected category
  const filteredProducts =
    selectedCategory === "all"
      ? products
      : products.filter((products) => products.category === selectedCategory);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="relative bg-white border-b border-gray-100 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-amber-50/40 via-transparent to-rose-50/40"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
          <div className="text-center space-y-4">
            <h1 className="text-5xl md:text-7xl font-serif italic font-bold bg-gradient-to-r from-amber-600 via-orange-600 to-rose-600 bg-clip-text text-transparent tracking-tight drop-shadow-sm">
              Premium Collection
            </h1>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto font-light leading-relaxed">
              Discover our curated selection of high-quality products defined by
              elegance and style.
            </p>
            <div className="flex items-center justify-center space-x-3 pt-4">
              <div className="h-px w-16 bg-gradient-to-r from-transparent to-amber-400"></div>
              <span className="text-sm font-semibold text-amber-700 bg-amber-50 px-4 py-1.5 rounded-full border border-amber-100 shadow-sm">
                {filteredProducts.length} Current Products
              </span>
              <div className="h-px w-16 bg-gradient-to-r from-rose-400 to-transparent"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Filter & Grid Controls */}
      <div className="sticky top-16 z-40 bg-white/80 backdrop-blur-md border-b border-gray-200/50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            {/* Category Filter */}
            <div className="flex items-center space-x-3 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-hide">
              <Filter className="h-5 w-5 text-gray-400 shrink-0" />
              <div className="flex space-x-2">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-4 py-1.5 rounded-full font-medium text-sm transition-all duration-300 whitespace-nowrap border ${
                      selectedCategory === category
                        ? "bg-[#121212] text-white border-[#121212] shadow-md"
                        : "bg-white text-gray-600 border-gray-200 hover:border-gray-400 hover:text-[#121212]"
                    }`}
                  >
                    {category.charAt(0).toUpperCase() + category.slice(1)}
                  </button>
                ))}
              </div>
            </div>

            {/* Grid Layout Controls */}
            <div className="flex items-center space-x-1 bg-gray-100 rounded-lg p-1 border border-gray-200">
              <button
                onClick={() => setGridColumns(2)}
                className={`p-1.5 rounded-md transition-all duration-300 ${
                  gridColumns === 2
                    ? "bg-white text-[#121212] shadow-sm ring-1 ring-gray-200"
                    : "text-gray-400 hover:text-gray-600"
                }`}
                title="2 Columns"
              >
                <LayoutGrid className="h-5 w-5" />
              </button>
              <button
                onClick={() => setGridColumns(3)}
                className={`p-1.5 rounded-md transition-all duration-300 ${
                  gridColumns === 3
                    ? "bg-white text-[#121212] shadow-sm ring-1 ring-gray-200"
                    : "text-gray-400 hover:text-gray-600"
                }`}
                title="3 Columns"
              >
                <Grid3x3 className="h-5 w-5" />
              </button>
              <button
                onClick={() => setGridColumns(4)}
                className={`p-1.5 rounded-md transition-all duration-300 ${
                  gridColumns === 4
                    ? "bg-white text-[#121212] shadow-sm ring-1 ring-gray-200"
                    : "text-gray-400 hover:text-gray-600"
                }`}
                title="4 Columns"
              >
                <svg
                  className="h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <rect x="3" y="3" width="7" height="7" />
                  <rect x="14" y="3" width="7" height="7" />
                  <rect x="3" y="14" width="7" height="7" />
                  <rect x="14" y="14" width="7" height="7" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Products Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {filteredProducts.length > 0 ? (
          <div
            className={`grid gap-8 ${
              gridColumns === 2
                ? "grid-cols-1 md:grid-cols-2"
                : gridColumns === 3
                ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
                : "grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
            }`}
          >
            {filteredProducts.map((product) => (
              <Card key={product.id} product={product} onQuickView={setQuickViewProduct} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-2xl border border-gray-100 shadow-sm">
            <div className="text-gray-400 text-xl font-light">
              No products found in this category
            </div>
          </div>
        )}
      </div>

      {/* Quick View Modal */}
      {quickViewProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm transition-opacity duration-300">
          <div 
            className="absolute inset-0" 
            onClick={() => setQuickViewProduct(null)}
          ></div>
          <div className="relative bg-[#FDFDFD] rounded-lg shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col justify-center items-center p-2 animate-in fade-in zoom-in duration-200">
            <button
              onClick={() => setQuickViewProduct(null)}
              className="absolute top-4 right-4 z-20 p-2 bg-white/80 backdrop-blur-md rounded-full text-[#121212] hover:bg-gray-100 hover:text-red-600 transition-all border border-gray-200 shadow-sm"
            >
              <X className="h-6 w-6" />
            </button>
            <div className="w-full h-full flex items-center justify-center bg-gray-50/50 rounded-md overflow-hidden">
              <img
                src={quickViewProduct.thumbnail}
                alt={quickViewProduct.title}
                className="max-h-[80vh] w-full object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Home;
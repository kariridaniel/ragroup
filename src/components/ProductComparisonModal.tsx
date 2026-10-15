import React from 'react';
import { X, Trash2, ShoppingCart, Star, CheckCircle2 } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { formatKES } from '../utils/shopLogic';

export const ProductComparisonModal: React.FC = () => {
  const {
    comparisonIds,
    toggleComparison,
    clearComparison,
    products,
    isComparisonModalOpen,
    setIsComparisonModalOpen,
    addToCart,
  } = useShop();

  if (!isComparisonModalOpen || comparisonIds.length === 0) return null;

  const comparedProducts = products.filter((p) => comparisonIds.includes(p.id));

  // Extract all distinct specification keys across compared products
  const allSpecKeys = Array.from(
    new Set(
      comparedProducts.flatMap((p) => (p.specifications ? Object.keys(p.specifications) : []))
    )
  );

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-5xl w-full overflow-hidden border border-slate-200 animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="bg-[#07162D] text-white px-6 py-4 flex items-center justify-between">
          <div>
            <h3 className="text-base font-bold">Compare Products ({comparedProducts.length}/4)</h3>
            <p className="text-xs text-slate-300">Side-by-side technical specifications and pricing</p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={clearComparison}
              className="text-xs text-slate-300 hover:text-white underline"
            >
              Clear All
            </button>
            <button
              onClick={() => setIsComparisonModalOpen(false)}
              className="p-1.5 rounded-full hover:bg-slate-800 text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Comparison Table */}
        <div className="p-6 overflow-x-auto">
          <table className="w-full border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-200">
                <th className="p-3 text-left font-bold text-slate-500 w-44 bg-slate-50">Feature</th>
                {comparedProducts.map((prod) => (
                  <th key={prod.id} className="p-3 text-left w-64 min-w-[200px]">
                    <div className="space-y-2">
                      <div className="relative aspect-square w-24 h-24 mx-auto bg-slate-50 rounded-lg p-2 border border-slate-100 flex items-center justify-center">
                        <img
                          src={prod.images[0]}
                          alt={prod.name}
                          className="max-h-full max-w-full object-contain"
                        />
                        <button
                          onClick={() => toggleComparison(prod.id)}
                          className="absolute -top-2 -right-2 p-1 bg-white rounded-full shadow text-slate-400 hover:text-rose-500 border border-slate-200"
                          title="Remove from compare"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </div>
                      <p className="font-semibold text-slate-900 line-clamp-2 text-center">
                        {prod.name}
                      </p>
                      <p className="text-center font-extrabold text-sm text-[#07162D] tabular-nums">
                        {formatKES(prod.discountedPrice ?? prod.regularPrice)}
                      </p>
                      <button
                        onClick={() => addToCart(prod, 1)}
                        className="w-full py-1.5 bg-[#2563EB] hover:bg-blue-600 text-white rounded font-semibold text-xs flex items-center justify-center gap-1 transition-colors"
                      >
                        <ShoppingCart className="w-3.5 h-3.5" />
                        <span>Add to Cart</span>
                      </button>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              <tr>
                <td className="p-3 font-semibold bg-slate-50 text-slate-600">Brand</td>
                {comparedProducts.map((p) => (
                  <td key={p.id} className="p-3 font-medium">
                    {p.brand}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-3 font-semibold bg-slate-50 text-slate-600">Category</td>
                {comparedProducts.map((p) => (
                  <td key={p.id} className="p-3">
                    {p.subcategory}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-3 font-semibold bg-slate-50 text-slate-600">Rating</td>
                {comparedProducts.map((p) => (
                  <td key={p.id} className="p-3">
                    <div className="flex items-center gap-1">
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      <span className="font-bold">{p.rating}</span>
                      <span className="text-slate-400">({p.reviewsCount} reviews)</span>
                    </div>
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-3 font-semibold bg-slate-50 text-slate-600">Stock Availability</td>
                {comparedProducts.map((p) => (
                  <td key={p.id} className="p-3">
                    <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold">
                      <CheckCircle2 className="w-3.5 h-3.5" /> In Stock ({p.stock} units)
                    </span>
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-3 font-semibold bg-slate-50 text-slate-600">Warranty</td>
                {comparedProducts.map((p) => (
                  <td key={p.id} className="p-3 text-slate-600">
                    {p.warranty || '1 Year Standard Warranty'}
                  </td>
                ))}
              </tr>

              {/* Dynamic Specifications */}
              {allSpecKeys.map((key) => (
                <tr key={key}>
                  <td className="p-3 font-semibold bg-slate-50 text-slate-600">{key}</td>
                  {comparedProducts.map((p) => (
                    <td key={p.id} className="p-3">
                      {p.specifications?.[key] || '—'}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

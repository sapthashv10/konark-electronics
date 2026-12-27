import { motion } from 'framer-motion';
import { Search } from 'lucide-react';
import { CATEGORY_FILTERS } from '../data/catalog';
import { ProductCard } from './ProductCard';

export function ProductShowcase({
  products,
  filteredProducts,
  activeCategory,
  onSelectCategory,
  onViewDetails,
  onAddToCart,
  onOpenSearch
}) {
  function countFor(cat) {
    if (cat === 'All Products') return products.length;
    return products.filter((p) => p.category === cat).length;
  }

  return (
    <section id="showcase" className="bg-[#F6F7FA] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1340px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-[#1428A0] uppercase">
              <span className="h-0.5 w-5 rounded-full bg-gradient-to-r from-[#E50914] to-[#FF4500]" />
              Official Samsung Lineup
            </div>
            <h2 className="mt-2 font-display text-3xl font-extrabold text-[#0B1020] sm:text-4xl">
              Explore Our Flagship Collection
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
              Browse genuine Samsung Galaxy smartphones, Neo QLED &amp; OLED displays, Q-Series soundbars, wearables, and Bespoke AI appliances available at Konark Electronics, Kapra.
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenSearch}
            className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-4 py-2.5 text-xs font-bold text-[#0B1020] shadow-xs transition hover:border-[#1428A0] hover:text-[#1428A0]"
          >
            <Search className="h-3.5 w-3.5" />
            <span>Search Models</span>
          </button>
        </div>

        {/* Category Filter Tabs */}
        <div
          className="mt-8 flex flex-wrap items-center gap-2"
          role="tablist"
          aria-label="Filter products by category"
        >
          {CATEGORY_FILTERS.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onSelectCategory(cat)}
                className={`relative inline-flex items-center gap-2 rounded-full px-4 py-2 font-display text-xs font-bold transition sm:text-[13px] ${
                  isActive
                    ? 'text-white'
                    : 'border border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-[#0B1020]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="category-active-bg"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#0B1437] shadow-md"
                  />
                )}
                <span className="relative z-10">{cat}</span>
                <span
                  className={`tabular-nums relative z-10 rounded-full px-1.5 py-0.5 text-[10.5px] font-bold ${
                    isActive ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-500'
                  }`}
                >
                  {countFor(cat)}
                </span>
              </button>
            );
          })}
        </div>

        <div className="tabular-nums mt-4 text-xs font-semibold text-slate-500">
          Showing {filteredProducts.length} of {products.length} Samsung Models
        </div>

        {/* Product Grid */}
        <motion.div
          layout
          className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {filteredProducts.map((product, idx) => (
            <ProductCard
              key={product.id}
              product={product}
              index={idx}
              onViewDetails={onViewDetails}
              onAddToCart={onAddToCart}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

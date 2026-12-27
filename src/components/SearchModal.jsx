import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, X } from 'lucide-react';
import { formatINR } from '../data/whatsapp';

export function SearchModal({ isOpen, products, onClose, onSelectProduct, onAddToCart }) {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      window.setTimeout(() => inputRef.current?.focus(), 60);
    }
  }, [isOpen]);

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return products.slice(0, 6);
    return products.filter((p) => {
      const hay = [
        p.name,
        p.category,
        p.badge,
        p.summary,
        p.specs?.display,
        p.specs?.processor,
        p.specs?.feature
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }, [products, query]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="search-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-start justify-center bg-[#060914]/60 px-3 pt-12 backdrop-blur-md sm:pt-20"
        >
          <motion.div
            key="search-panel"
            initial={{ opacity: 0, y: -16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.97 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Search Samsung products"
            className="flex max-h-[80vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-slate-200 px-5 py-4">
              <Search className="h-5 w-5 text-slate-400" />
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search Galaxy S26 Ultra, Z Flip7, Neo QLED 8K, WindFree AC, Watch Ultra..."
                className="flex-1 bg-transparent text-sm font-medium text-[#0B1020] outline-none sm:text-base"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close search"
                className="rounded-full bg-slate-100 p-2 text-slate-600 hover:bg-slate-200"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-2.5 overflow-y-auto p-4">
              {matches.length === 0 ? (
                <div className="py-10 text-center text-sm text-slate-500">
                  No matching Samsung models found. Try &ldquo;S26&rdquo;, &ldquo;Fold&rdquo;, &ldquo;OLED&rdquo;, &ldquo;Watch&rdquo;, or &ldquo;Bespoke&rdquo;.
                </div>
              ) : (
                matches.map((p) => (
                  <div
                    key={p.id}
                    className="flex items-center justify-between gap-3 rounded-2xl bg-[#F7F8FA] p-2.5 transition hover:bg-slate-100"
                  >
                    <div
                      className={`aspect-[4/3] w-16 shrink-0 overflow-hidden rounded-xl ${
                        p.isDarkStage ? 'bg-[#090D1A]' : 'bg-white'
                      }`}
                    >
                      <img src={p.image} alt={p.name} className="h-full w-full object-contain" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="truncate font-display text-sm font-bold text-[#0B1020]">
                        {p.name}
                      </div>
                      <div className="truncate text-xs text-slate-500">
                        {p.category} · <strong className="tabular-nums text-[#0B1020]">{formatINR(p.price)}</strong>
                      </div>
                    </div>
                    <div className="flex shrink-0 items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onSelectProduct(p);
                        }}
                        className="rounded-full border border-slate-300 bg-white px-3 py-1.5 text-xs font-bold text-[#0B1020] hover:border-[#0B1020]"
                      >
                        Details
                      </button>
                      <button
                        type="button"
                        onClick={() => onAddToCart(p, 0)}
                        className="rounded-full bg-[#0B1437] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#1428A0]"
                      >
                        Add
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

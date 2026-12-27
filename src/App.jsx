import { AnimatePresence, motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { useStoreState } from './hooks/useStoreState';
import { PageLoader } from './components/PageLoader';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { TrustMetrics } from './components/TrustMetrics';
import { ProductShowcase } from './components/ProductShowcase';
import { ExperienceBanners } from './components/ExperienceBanners';
import { ExclusiveOffers } from './components/ExclusiveOffers';
import { WhyKonarkSection } from './components/WhyKonarkSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ShowroomContactSection } from './components/ShowroomContactSection';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CartDrawer } from './components/CartDrawer';
import { SearchModal } from './components/SearchModal';
import { FloatingActions } from './components/FloatingActions';
import { Footer } from './components/Footer';

export default function App() {
  const {
    products,
    filteredProducts,
    hasDynamicApi,
    activeCategory,
    setActiveCategory,
    cart,
    cartCount,
    cartSubtotal,
    addToCart,
    updateCartQty,
    removeFromCart,
    selectedProduct,
    setSelectedProduct,
    isCartOpen,
    setIsCartOpen,
    isSearchOpen,
    setIsSearchOpen,
    toastMessage,
    showToast
  } = useStoreState();

  const flagshipHeroProduct = products.find((p) => p.id === 'galaxy-s26-ultra') || products[0];
  const anyOverlayOpen = Boolean(selectedProduct || isCartOpen || isSearchOpen);

  function handleSelectProductById(productId) {
    const found = products.find((p) => p.id === productId);
    if (found) setSelectedProduct(found);
  }

  return (
    <div className="min-h-screen bg-white text-[#111318]">
      <PageLoader />

      <Navbar
        cartCount={cartCount}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenCart={() => setIsCartOpen(true)}
        onSelectCategory={setActiveCategory}
        onSelectProductById={handleSelectProductById}
      />

      <main>
        <HeroSection
          flagshipProduct={flagshipHeroProduct}
          onExplore={() => setActiveCategory('All Products')}
          onQuickView={setSelectedProduct}
        />

        <TrustMetrics />

        <ProductShowcase
          products={products}
          filteredProducts={filteredProducts}
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
          onViewDetails={setSelectedProduct}
          onAddToCart={addToCart}
          onOpenSearch={() => setIsSearchOpen(true)}
        />

        <ExperienceBanners onSelectCategory={setActiveCategory} />

        <ExclusiveOffers />

        <WhyKonarkSection />

        <TestimonialsSection />

        <ShowroomContactSection
          products={products}
          hasDynamicApi={hasDynamicApi}
          showToast={showToast}
        />
      </main>

      <Footer
        onSelectCategory={setActiveCategory}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={addToCart}
      />

      <CartDrawer
        isOpen={isCartOpen}
        cart={cart}
        subtotal={cartSubtotal}
        hasDynamicApi={hasDynamicApi}
        onClose={() => setIsCartOpen(false)}
        onUpdateQty={updateCartQty}
        onRemove={removeFromCart}
        showToast={showToast}
      />

      <SearchModal
        isOpen={isSearchOpen}
        products={products}
        onClose={() => setIsSearchOpen(false)}
        onSelectProduct={setSelectedProduct}
        onAddToCart={addToCart}
      />

      <FloatingActions suppressed={anyOverlayOpen} />

      {/* Toast Notification Pill */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            key="toast-banner"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            role="status"
            aria-live="polite"
            className="fixed bottom-5 left-1/2 z-50 flex max-w-[calc(100vw-32px)] -translate-x-1/2 items-center gap-2 rounded-full border border-white/15 bg-[#0B1437] px-4 py-2.5 text-xs font-semibold text-white shadow-2xl sm:text-sm"
          >
            <Check className="h-4 w-4 shrink-0 text-emerald-400" />
            <span className="truncate">{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

import { useCallback, useEffect, useMemo, useState } from 'react';
import { INITIAL_PRODUCTS } from '../data/catalog';

const CART_STORAGE_KEY = 'konark_electronics_cart_v2';

function loadInitialCart() {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function useStoreState() {
  const [products, setProducts] = useState(INITIAL_PRODUCTS);
  const [hasDynamicApi, setHasDynamicApi] = useState(false);
  const [activeCategory, setActiveCategory] = useState('All Products');
  const [cart, setCart] = useState(loadInitialCart);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  const showToast = useCallback((msg) => {
    setToastMessage(msg);
  }, []);

  useEffect(() => {
    if (!toastMessage) return undefined;
    const id = window.setTimeout(() => setToastMessage(''), 2800);
    return () => window.clearTimeout(id);
  }, [toastMessage]);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      /* Ignore storage quota errors */
    }
  }, [cart]);

  useEffect(() => {
    const proto = window.location.protocol;
    if (proto !== 'http:' && proto !== 'https:') return;

    const isStaticPages = window.location.hostname.endsWith('.github.io');
    let cancelled = false;

    async function hydrate() {
      let dynamic = false;
      if (!isStaticPages) {
        try {
          const healthRes = await fetch('/api/health', { cache: 'no-store' });
          if (healthRes.ok) {
            const healthJson = await healthRes.json();
            if (healthJson && healthJson.ok) dynamic = true;
          }
        } catch {
          dynamic = false;
        }
      }

      if (!cancelled) setHasDynamicApi(dynamic);

      try {
        const endpoint = dynamic ? '/api/products' : './api/products.json';
        const res = await fetch(endpoint, { cache: 'no-store' });
        if (!res.ok) return;
        const json = await res.json();
        const remote = Array.isArray(json) ? json : (json && Array.isArray(json.products) ? json.products : null);
        if (!cancelled && remote && remote.length > 0) {
          setProducts(remote);
        }
      } catch {
        /* Fallback dataset already loaded */
      }
    }

    hydrate();
    return () => {
      cancelled = true;
    };
  }, []);

  const filteredProducts = useMemo(() => {
    if (activeCategory === 'All Products') return products;
    if (activeCategory === 'Deals') return products.filter((p) => p.isDeal);
    return products.filter((p) => p.category === activeCategory);
  }, [products, activeCategory]);

  const addToCart = useCallback((product, variantIndex = 0) => {
    if (!product) return;
    const variant = (product.variants && product.variants[variantIndex]) || {
      label: 'Standard Edition',
      price: product.price
    };

    setCart((prev) => {
      const idx = prev.findIndex((it) => it.id === product.id && it.variantLabel === variant.label);
      if (idx >= 0) {
        return prev.map((it, i) => (i === idx ? { ...it, qty: it.qty + 1 } : it));
      }
      return [
        ...prev,
        {
          id: product.id,
          name: product.name,
          image: product.image,
          isDarkStage: product.isDarkStage,
          variantLabel: variant.label,
          price: variant.price,
          qty: 1
        }
      ];
    });
    showToast(`${product.name} added to showroom cart`);
  }, [showToast]);

  const updateCartQty = useCallback((index, delta) => {
    setCart((prev) =>
      prev
        .map((it, i) => (i === index ? { ...it, qty: it.qty + delta } : it))
        .filter((it) => it.qty > 0)
    );
  }, []);

  const removeFromCart = useCallback((index) => {
    setCart((prev) => prev.filter((_, i) => i !== index));
  }, []);

  const cartCount = useMemo(() => cart.reduce((sum, item) => sum + item.qty, 0), [cart]);
  const cartSubtotal = useMemo(() => cart.reduce((sum, item) => sum + item.price * item.qty, 0), [cart]);

  useEffect(() => {
    function onKeyDown(e) {
      if (e.key === 'Escape') {
        setSelectedProduct(null);
        setIsCartOpen(false);
        setIsSearchOpen(false);
      } else if (e.key === '/' && !e.ctrlKey && !e.metaKey && !e.altKey) {
        const tag = document.activeElement?.tagName;
        if (tag !== 'INPUT' && tag !== 'TEXTAREA' && tag !== 'SELECT') {
          e.preventDefault();
          setIsSearchOpen(true);
        }
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return {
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
  };
}

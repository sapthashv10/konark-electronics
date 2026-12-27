import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, Menu, Phone, Search, ShoppingBag, X } from 'lucide-react';
import { KonarkLogo } from './KonarkLogo';
import { SHOWROOM_INFO } from '../data/catalog';
import { buildWhatsappUrl } from '../data/whatsapp';

const NAV_DROPDOWNS = {
  Smartphones: [
    { label: 'Galaxy S26 Ultra', sub: 'Titanium · 200MP Quad Telephoto', category: 'Smartphones', productId: 'galaxy-s26-ultra' },
    { label: 'Galaxy Z Fold7', sub: '7.6" Canvas Foldable · Galaxy AI', category: 'Smartphones', productId: 'galaxy-z-fold7' },
    { label: 'Galaxy Z Flip7', sub: 'FlexWindow Pocket Foldable', category: 'Smartphones', productId: 'galaxy-z-flip7' },
    { label: 'Galaxy Watch Ultra', sub: '47mm Titanium · Dual GPS', category: 'Wearables', productId: 'galaxy-watch-ultra' }
  ],
  'TVs & Audio': [
    { label: 'Neo QLED 8K QN990F', sub: 'Infinity Air · NQ8 AI Gen3', category: 'Television', productId: 'neo-qled-8k-qn990f' },
    { label: 'OLED S95F 4K Smart TV', sub: 'Glare-Free Pure Black OLED', category: 'Television', productId: 'oled-s95f-65' },
    { label: 'HW-Q990D Soundbar', sub: '11.1.4ch Wireless Dolby Atmos', category: 'Audio', productId: 'hw-q990d-soundbar' },
    { label: 'Galaxy Buds3 Pro', sub: 'Hi-Fi Planar · Blade Lights', category: 'Audio', productId: 'galaxy-buds3-pro' }
  ],
  'Home Appliances': [
    { label: 'Bespoke AI Family Hub', sub: '653L 4-Door Smart Screen', category: 'Refrigerators', productId: 'bespoke-family-hub' },
    { label: 'AI EcoBubble 12 kg Washer', sub: 'AI Wash 5-Sensor · Steam', category: 'Washing Machines', productId: 'ai-ecobubble-12kg' },
    { label: 'WindFree 5-Star AI AC', sub: '23,000 Micro-Hole Cooling', category: 'Air Conditioners', productId: 'windfree-ai-ac' },
    { label: 'Smart AI Microwave 32L', sub: 'SlimFry Air Fry Convection', category: 'Kitchen', productId: 'smart-ai-microwave' }
  ]
};

const NAV_ITEMS = [
  { id: 'Home', href: '#top' },
  { id: 'Smartphones', href: '#showcase', category: 'Smartphones', hasMenu: true },
  { id: 'TVs & Audio', href: '#showcase', category: 'Television', hasMenu: true },
  { id: 'Home Appliances', href: '#showcase', category: 'Refrigerators', hasMenu: true },
  { id: 'Offers', href: '#offers' },
  { id: 'About Us', href: '#about' },
  { id: 'Contact', href: '#contact' }
];

export function Navbar({
  cartCount,
  onOpenSearch,
  onOpenCart,
  onSelectCategory,
  onSelectProductById
}) {
  const [scrolled, setScrolled] = useState(false);
  const [activeNav, setActiveNav] = useState('Home');
  const [openMenu, setOpenMenu] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  function handleNavClick(item) {
    setActiveNav(item.id);
    setOpenMenu(null);
    if (item.category) {
      onSelectCategory(item.category);
    }
  }

  return (
    <>
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'border-b border-slate-200/80 bg-white/90 shadow-[0_10px_32px_rgba(11,20,55,0.06)] backdrop-blur-xl'
            : 'border-b border-slate-200/60 bg-white/80 backdrop-blur-lg'
        }`}
        onMouseLeave={() => setOpenMenu(null)}
      >
        <div className="mx-auto flex h-[76px] max-w-[1340px] items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          {/* Brand Logo */}
          <a
            href="#top"
            onClick={() => setActiveNav('Home')}
            className="flex min-w-0 items-center gap-2 group sm:gap-2.5"
            aria-label="Konark Electronics Home"
          >
            <KonarkLogo className="h-8 w-8 shrink-0 transition-transform duration-300 group-hover:rotate-12 sm:h-10 sm:w-10" />
            <div className="min-w-0">
              <div className="font-display text-[11px] font-extrabold tracking-normal text-[#0B1020] uppercase sm:text-[15px] sm:tracking-wide">
                Konark Electronics
              </div>
              <div className="hidden items-center gap-1.5 text-[11px] font-semibold text-[#1428A0] sm:flex">
                <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-tr from-[#E50914] to-[#FF4500]" />
                Authorised Samsung Plaza
              </div>
            </div>
          </a>

          {/* Desktop Navigation + Animated Underline + Dropdowns */}
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main Navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = activeNav === item.id;
              return (
                <div
                  key={item.id}
                  className="relative"
                  onMouseEnter={() => setOpenMenu(item.hasMenu ? item.id : null)}
                >
                  <a
                    href={item.href}
                    onClick={() => handleNavClick(item)}
                    className={`relative inline-flex items-center gap-1 rounded-full px-3.5 py-2 text-[13.5px] font-semibold transition-colors ${
                      item.id === 'Offers'
                        ? 'text-[#C80A14] hover:bg-red-50'
                        : isActive
                        ? 'text-[#0B1437]'
                        : 'text-slate-600 hover:text-[#0B1437]'
                    }`}
                  >
                    <span>{item.id}</span>
                    {item.hasMenu && (
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform duration-200 ${
                          openMenu === item.id ? 'rotate-180' : ''
                        }`}
                      />
                    )}
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-underline"
                        className="absolute inset-x-3 bottom-0.5 h-[2.5px] rounded-full bg-[#1428A0]"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      />
                    )}
                  </a>

                  {/* Dropdown Panel */}
                  <AnimatePresence>
                    {item.hasMenu && openMenu === item.id && (
                      <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.98 }}
                        transition={{ duration: 0.18 }}
                        className="absolute left-0 top-full mt-2 w-72 rounded-2xl border border-slate-200/90 bg-white/95 p-2 shadow-2xl backdrop-blur-xl"
                      >
                        <div className="px-3 py-1.5 text-[10px] font-bold tracking-widest text-slate-400 uppercase">
                          Featured {item.id}
                        </div>
                        {NAV_DROPDOWNS[item.id].map((sub) => (
                          <a
                            key={sub.label}
                            href="#showcase"
                            onClick={(e) => {
                              e.preventDefault();
                              setOpenMenu(null);
                              setActiveNav(item.id);
                              onSelectCategory(sub.category);
                              onSelectProductById(sub.productId);
                            }}
                            className="flex flex-col rounded-xl px-3 py-2.5 transition-colors hover:bg-slate-100/90"
                          >
                            <span className="font-display text-sm font-semibold text-[#0B1020]">
                              {sub.label}
                            </span>
                            <span className="text-xs text-slate-500">{sub.sub}</span>
                          </a>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </nav>

          {/* Right Controls: Search, Cart, Mobile Hamburger */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Search products"
              className="inline-flex h-9 w-9 items-center justify-center gap-2 rounded-full border border-slate-200 bg-slate-100/80 text-xs font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-200/70 sm:h-10 sm:w-auto sm:px-3.5"
            >
              <Search className="h-4 w-4 text-slate-700" />
              <span className="hidden sm:inline">Search</span>
              <kbd className="hidden rounded border border-slate-300 bg-white px-1.5 py-0.5 text-[10px] font-bold text-slate-500 md:inline">
                /
              </kbd>
            </button>

            <motion.button
              type="button"
              whileTap={{ scale: 0.95 }}
              onClick={onOpenCart}
              aria-label="Open shopping cart"
              className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[#0B1437] px-2.5 text-xs font-semibold text-white shadow-sm transition hover:bg-[#1428A0] sm:h-10 sm:gap-2 sm:px-4"
            >
              <ShoppingBag className="h-4 w-4" />
              <span className="hidden sm:inline">Cart</span>
              <span className="tabular-nums inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-gradient-to-tr from-[#E50914] to-[#FF4500] px-1.5 text-[11px] font-bold text-white">
                {cartCount}
              </span>
            </motion.button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open mobile navigation"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-slate-100 text-[#0B1020] lg:hidden"
            >
              <Menu className="h-4.5 w-4.5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              key="mob-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-50 bg-[#060914]/60 backdrop-blur-sm lg:hidden"
            />
            <motion.aside
              key="mob-drawer"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 360, damping: 34 }}
              className="fixed inset-y-0 right-0 z-50 flex w-[min(360px,88vw)] flex-col overflow-y-auto bg-white p-5 shadow-2xl lg:hidden"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
            >
              <div className="flex items-center justify-between border-b border-slate-200 pb-4">
                <div className="flex items-center gap-2.5">
                  <KonarkLogo className="h-8 w-8" />
                  <div>
                    <div className="font-display text-sm font-extrabold uppercase text-[#0B1020]">
                      Konark Electronics
                    </div>
                    <div className="text-[11px] font-semibold text-[#1428A0]">
                      Authorised Samsung Dealer
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close mobile navigation"
                  className="rounded-full bg-slate-100 p-2 text-slate-700 hover:bg-slate-200"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="mt-4 flex flex-col gap-1.5">
                {NAV_ITEMS.map((item) => (
                  <div key={item.id} className="rounded-xl bg-slate-50">
                    <div className="flex items-center justify-between">
                      <a
                        href={item.href}
                        onClick={() => {
                          handleNavClick(item);
                          setMobileOpen(false);
                        }}
                        className="flex-1 px-4 py-3 font-display text-sm font-semibold text-[#0B1020]"
                      >
                        {item.id}
                      </a>
                      {item.hasMenu && (
                        <button
                          type="button"
                          onClick={() =>
                            setMobileExpanded(mobileExpanded === item.id ? null : item.id)
                          }
                          aria-label={`Expand ${item.id}`}
                          className="p-3 text-slate-500"
                        >
                          <ChevronDown
                            className={`h-4 w-4 transition-transform ${
                              mobileExpanded === item.id ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                      )}
                    </div>
                    {item.hasMenu && mobileExpanded === item.id && (
                      <div className="border-t border-slate-200/70 px-3 pb-2 pt-1">
                        {NAV_DROPDOWNS[item.id].map((sub) => (
                          <button
                            key={sub.label}
                            type="button"
                            onClick={() => {
                              setMobileOpen(false);
                              onSelectCategory(sub.category);
                              onSelectProductById(sub.productId);
                            }}
                            className="block w-full rounded-lg px-2 py-2 text-left text-xs font-medium text-slate-600 hover:bg-white hover:text-[#1428A0]"
                          >
                            {sub.label}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>

              <div className="mt-auto border-t border-slate-200 pt-5 text-xs text-slate-600">
                <p className="font-semibold text-[#0B1020]">Kapra Flagship Showroom</p>
                <p className="mt-1 leading-relaxed">{SHOWROOM_INFO.address}</p>
                <div className="mt-3 grid grid-cols-2 gap-2">
                  <a
                    href={SHOWROOM_INFO.primaryTelHref}
                    className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#0B1437] py-2.5 text-xs font-bold text-white"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    Call Now
                  </a>
                  <a
                    href={buildWhatsappUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center rounded-full bg-gradient-to-tr from-[#E50914] to-[#FF4500] py-2.5 text-xs font-bold text-white"
                  >
                    WhatsApp
                  </a>
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

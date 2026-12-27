import { KonarkLogo } from './KonarkLogo';
import { SHOWROOM_INFO } from '../data/catalog';
import { buildWhatsappUrl } from '../data/whatsapp';

export function Footer({ onSelectCategory, onOpenCart }) {
  function jumpCat(cat) {
    onSelectCategory(cat);
    document.getElementById('showcase')?.scrollIntoView({ behavior: 'smooth' });
  }

  return (
    <footer className="border-t border-white/10 bg-[#060914] pb-24 pt-14 text-slate-300 sm:pb-16">
      <div className="mx-auto max-w-[1340px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 border-b border-white/10 pb-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2.5">
              <KonarkLogo className="h-9 w-9 shrink-0" />
              <div>
                <div className="font-display text-base font-extrabold tracking-wide text-white uppercase">
                  {SHOWROOM_INFO.brandName}
                </div>
                <div className="text-[11px] font-semibold text-[#FFB599]">
                  {SHOWROOM_INFO.authorization}
                </div>
              </div>
            </div>
            <p className="mt-4 text-xs leading-relaxed text-slate-400">
              Managing Director: <strong className="text-white">{SHOWROOM_INFO.managingDirector}</strong>
              <br />
              Opening Hours: {SHOWROOM_INFO.timings}
              <br />
              Genuine GST-billed Samsung products &amp; official warranty.
            </p>
          </div>

          <div>
            <h4 className="font-display text-xs font-bold tracking-widest text-white uppercase">
              Shop Samsung
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              {['Smartphones', 'Television', 'Audio', 'Wearables', 'Refrigerators', 'Washing Machines', 'Air Conditioners'].map(
                (cat) => (
                  <li key={cat}>
                    <button
                      type="button"
                      onClick={() => jumpCat(cat)}
                      className="text-slate-400 transition hover:text-white"
                    >
                      {cat}
                    </button>
                  </li>
                )
              )}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-xs font-bold tracking-widest text-white uppercase">
              Kapra Showroom
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
              <li className="leading-relaxed">{SHOWROOM_INFO.address}</li>
              <li>
                Primary:{' '}
                <a href={SHOWROOM_INFO.primaryTelHref} className="tabular-nums font-bold text-white hover:underline">
                  {SHOWROOM_INFO.primaryMobile}
                </a>
              </li>
              <li>
                Store:{' '}
                {SHOWROOM_INFO.storeContacts.map((num, idx) => (
                  <span key={num.label}>
                    <a href={num.href} className="tabular-nums hover:text-white">
                      {num.label}
                    </a>
                    {idx < SHOWROOM_INFO.storeContacts.length - 1 ? ', ' : ''}
                  </span>
                ))}
              </li>
              <li>
                <a href={`mailto:${SHOWROOM_INFO.email}`} className="hover:text-white">
                  {SHOWROOM_INFO.email}
                </a>
              </li>
              <li>
                <a
                  href={SHOWROOM_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-[#FFB599] hover:underline"
                >
                  Open in Google Maps ↗
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-xs font-bold tracking-widest text-white uppercase">
              Customer Desk
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href={buildWhatsappUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-400 transition hover:text-white"
                >
                  WhatsApp Enquiry Desk
                </a>
              </li>
              <li>
                <a href="#offers" className="text-slate-400 transition hover:text-white">
                  0% Down Payment EMI
                </a>
              </li>
              <li>
                <a href="#about" className="text-slate-400 transition hover:text-white">
                  Authorised Dealer Credentials
                </a>
              </li>
              <li>
                <a href="#contact" className="text-slate-400 transition hover:text-white">
                  Request a Callback
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenCart}
                  className="text-slate-400 transition hover:text-white"
                >
                  View Shopping Cart
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-6 text-xs text-slate-500">
          <div>{SHOWROOM_INFO.copyright}</div>
          <div>{SHOWROOM_INFO.authorization} · Kapra, Hyderabad – 500083</div>
        </div>
      </div>
    </footer>
  );
}

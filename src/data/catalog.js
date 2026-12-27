import productsFallback from '../../api/products.json';

export const SHOWROOM_INFO = {
  brandName: 'Konark Electronics',
  showroomName: 'Konark Electronics — Samsung Digital Plaza, Kapra',
  authorization: 'Authorised Dealer for SAMSUNG ELECTRONICS INDIA PVT LTD',
  managingDirector: 'Uradi Ravinder',
  primaryMobile: '+91 93471 67456',
  primaryTelHref: 'tel:+919347167456',
  storeContacts: [
    { label: '8885297666', href: 'tel:+918885297666' },
    { label: '8885371666', href: 'tel:+918885371666' },
    { label: '8885327666', href: 'tel:+918885327666' }
  ],
  email: 'samsungplaza@konarkelectronics.com',
  address: 'H NO: 244, beside Pai Electronics, Nagram X Roads, Kapra, Medchal-Malkajgiri, Telangana – 500083',
  timings: '10:00 AM – 9:30 PM, Daily',
  googleMapsUrl: 'https://share.google/8P5DQXv6u2s71U0ie',
  copyright: '© 2026 Konark Electronics. All rights reserved.'
};

export const CATEGORY_FILTERS = [
  'All Products',
  'Smartphones',
  'Television',
  'Audio',
  'Wearables',
  'Refrigerators',
  'Washing Machines',
  'Air Conditioners',
  'Kitchen'
];

export const INITIAL_PRODUCTS = productsFallback;

export const EXCLUSIVE_OFFERS = [
  {
    id: 'zero-down-emi',
    tag: '0% Down Payment',
    title: 'Instant Zero-Down EMI Approvals',
    desc: 'Bring home flagship Galaxy smartphones, Neo QLED TVs & Bespoke appliances with zero down payment via Bajaj Finserv & Samsung Finance+.',
    highlight: 'Paperless In-Store Approval in 10 Mins'
  },
  {
    id: 'bank-cashback',
    tag: 'Instant Bank Offer',
    title: 'Up to ₹20,000 Instant Bank Cashback',
    desc: 'Additional instant savings on leading HDFC, ICICI, SBI, and Axis Bank credit & debit card EMI plans at our Kapra plaza.',
    highlight: 'Stackable with Store Bundle Pricing'
  },
  {
    id: 'exchange-bonus',
    tag: 'Upgrade Program',
    title: 'Top Value Exchange Bonus',
    desc: 'Trade in your existing smartphone, LED TV, or appliance for immediate valuation plus exclusive Samsung upgrade bonuses.',
    highlight: 'On-Spot Inspection at Nagram X Roads'
  },
  {
    id: 'express-install',
    tag: 'Hyderabad Express',
    title: 'Same-Day Dispatch & Official Setup',
    desc: 'Rapid delivery across Kapra, ECIL, Sainikpuri, AS Rao Nagar & Secunderabad with authorised Samsung installation.',
    highlight: '100% GST Invoice & Official Warranty'
  }
];

export const TESTIMONIALS = [
  {
    name: 'Karthikeya Sharma',
    location: 'Sainikpuri, Secunderabad',
    product: 'Neo QLED 8K QN990F 75"',
    quote: 'Compared Neo QLED 8K and OLED S95F live side-by-side at Konark Electronics Kapra. Got instant bank cashback and same-evening delivery with authorised Samsung wall mounting.'
  },
  {
    name: 'Priyanka Reddy',
    location: 'AS Rao Nagar, Hyderabad',
    product: 'Bespoke AI Family Hub 653L',
    quote: 'Uradi Ravinder garu and the showroom team patiently demonstrated every Bespoke glass finish and zero-down EMI plan. Transparent pricing without any hidden charges.'
  },
  {
    name: 'Mohammed Irfan',
    location: 'ECIL X Roads, Kapra',
    product: 'Galaxy S26 Ultra 512GB',
    quote: 'Picked up my Galaxy S26 Ultra on launch week with top exchange bonus for my old S23 Ultra. Genuine sealed unit with full GST invoice and Samsung Care+ activated on the spot.'
  }
];

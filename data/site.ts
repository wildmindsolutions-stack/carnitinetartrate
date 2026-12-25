import type { Site } from '@/lib/types';

// Settings for carnitinetartrate.com. This file only chooses headings, layout and which products to show.
// Every fact on the site (specifications, descriptions, features, company details) comes from
// lib/catalog.ts and lib/company.ts, which are copied from adityachemicals.in. Don't add claims here.
const site: Site = {
  key: 'carnitinetartrate',
  domain: 'carnitinetartrate.com',
  wordmark: ['Carnitine', 'Tartrate'],
  name: 'Carnitine Tartrate',
  tagline: 'L-Carnitine L-Tartrate · Aditya Chemicals',
  keywords: ['l-carnitine l-tartrate', 'LCLT', 'l-carnitine l-tartrate bulk', 'l-carnitine l-tartrate supplier', 'l-carnitine l-tartrate manufacturer', 'CAS 36687-82-8', 'l-carnitine fumarate', 'l-carnitine orotate', 'l-carnitine l-aspartate'],
  market: 'global',
  nav: [
    { label: 'L-Carnitine L-Tartrate', href: '/products/l-carnitine-l-tartrate/' },
    { label: 'Specification', href: '/#specification' },
    { label: 'Products', href: '/products/' },
    { label: 'Quality', href: '/quality/' },
    { label: 'About', href: '/about/' },
  ],
  products: ['l-carnitine-l-tartrate', 'l-carnitine-fumarate', 'l-carnitine-orotate', 'l-carnitine-l-aspartate'],
  owns: ['l-carnitine-l-tartrate', 'l-carnitine-fumarate', 'l-carnitine-orotate', 'l-carnitine-l-aspartate'],
  productsTitle: 'L-Carnitine products',
  home: {
    metaTitle: 'L-Carnitine L-Tartrate Manufacturer & Bulk Supplier | CAS 36687-82-8',
    heroTitle: 'L-Carnitine L-Tartrate manufacturer and bulk supplier',
    heroHighlight: 'L-Carnitine L-Tartrate',
    focus: 'product',
    photos: { intro: '/img/scenes/pharma-3.jpg', features: '/img/scenes/supplements-1.jpg' },
  },
};

export default site;

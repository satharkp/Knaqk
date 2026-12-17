import evolveFront from './assets/evolve-front.png';
import evolveBack from './assets/evolve-back.png';
import vacoShirt from './assets/vaco-shirt.png';
import vacoChrome from './assets/vaco-chrome.png';
import vacoMono from './assets/vaco-mono.png';
import netmagic from './assets/netmagic-home.png';
import oxyflo from './assets/oxyflo-home.png';

// Add a URL when a project goes live.
export const projects = [
  {
    id: 'evolve',
    name: 'Evolve',
    service: 'Visiting Card Design',
    variants: [
      { name: 'Front', view: 'card', image: evolveFront, alt: 'White Evolve Clothing Store logo on a textured purple and black background.' },
      { name: 'Back', view: 'card', image: evolveBack, alt: 'Evolve contact details and QR code on the reverse of the card.' },
    ],
    summary: 'A double-sided visiting card for Evolve Clothing Store.',
    detail: 'We set the white Evolve logo against a grainy purple glow. On the back, a QR code sits alongside the store’s Instagram handle, phone numbers and address.',
  },
  {
    id: 'vaco-shirt',
    name: 'VACO',
    service: 'T-shirt Design',
    variants: [
      { name: 'Full shirt', view: 'shirt', image: vacoShirt, alt: 'Cream VACO T-shirt with a blue Conspire print and red framing details.' },
      { name: 'Print detail', view: 'print', image: vacoShirt, alt: 'Arched Conspire lettering above four figures framed by red tracking boxes.' },
    ],
    summary: 'Conspire, a two-colour graphic on a cream tee.',
    detail: 'We paired arched blue lettering with a grainy overhead photograph. Red boxes frame each face, and a tiny recording timestamp gives the print the look of a surveillance still.',
  },
  {
    id: 'vaco',
    name: 'VACO',
    service: 'Logo Design',
    variants: [
      { name: 'Chrome', image: vacoChrome, alt: 'VACO wordmark and sweeping arc in reflective blue chrome.' },
      { name: 'Monochrome', image: vacoMono, alt: 'VACO wordmark and sweeping arc in solid charcoal.' },
    ],
    summary: 'A forward-leaning wordmark in chrome and charcoal.',
    detail: 'We created the VACO logo with sharply angled letters and a single sweeping arc. The monochrome version brings out the shape of the lettering, while the chrome finish catches the light along its edges.',
    features: ['Wordmark', 'Monochrome', 'Chrome finish'],
  },
  {
    id: 'oxyflo',
    name: 'Oxyflo',
    service: 'Website Development',
    image: oxyflo,
    screenshotAlt: 'Oxyflo homepage with product navigation, an estimator and a quote request button.',
    summary: 'A product catalogue with an interactive estimator.',
    detail: 'We built a website where visitors can compare products, browse completed projects and get an estimate before requesting a quote.',
    features: ['Product catalogue', 'Interactive estimator', 'Project gallery'],
  },
  {
    id: 'netmagic',
    name: 'Netmagic',
    service: 'Website Development',
    image: netmagic,
    url: 'https://www.netmagic.co.in/',
    screenshotAlt: 'Netmagic homepage with product and support menus, contact options and WhatsApp chat.',
    summary: 'A service directory with direct WhatsApp chat.',
    detail: 'We organised Netmagic’s products and services into separate menus and added a WhatsApp button so visitors can ask the team a question from any section of the homepage.',
    features: ['Service navigation', 'Product showcase', 'WhatsApp chat'],
  },
];

import netmagic from './assets/netmagic-home.png';
import oxyflo from './assets/oxyflo-home.png';

// Add a URL when a project goes live.
export const projects = [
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

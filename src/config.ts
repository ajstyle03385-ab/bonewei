/**
 * Website settings: the one place to change before going live.
 *
 * apiBase  Where the booking and Bonwei Club forms send to: the restaurant software's address (no slash at the end).
 *          Live: https://pos.bonwei.pk (the software as a Hostinger Node.js Web App on that subdomain).
 *          On this laptop (npm run dev): the software running locally on port 3001.
 *          The software must list this website's address in WEBSITE_ORIGINS and the branch id below in
 *          WEBSITE_BRANCHES (same as the Pavé Cafe website).
 * branch   The branch id in the software (Admin → Branches). A branch named "Bonwei" gets the id "bonwei".
 *          Locally the Bonwei menu lives in the "main" branch.
 * Both can be overridden at build time with PUBLIC_API_BASE and PUBLIC_BRANCH.
 */
const dev = import.meta.env.DEV;

export const site = {
  name: 'Bonwei',
  tagline: 'Modern Chinese Dining',
  url: 'https://bonwei.pk',
  apiBase: import.meta.env.PUBLIC_API_BASE || (dev ? 'http://127.0.0.1:3001' : 'https://pos.bonwei.pk'),
  branch: import.meta.env.PUBLIC_BRANCH || (dev ? 'main' : 'bonwei'),
  phone: '+92 3XX XXXXXXX', // TODO
  whatsapp: '923000000000', // TODO: number without + or spaces
  address: 'Address, City, Pakistan', // TODO
  hours: 'Daily 12:00 pm – 12:00 am', // TODO
  instagram: '', // TODO
};

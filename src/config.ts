/**
 * Website settings: the one place to change before going live.
 *
 * apiBase  The restaurant software's public address (no slash at the end), e.g. https://app.bonwei.pk
 *          The software must list this website's address in its WEBSITE_ORIGINS setting and the branch id
 *          below in WEBSITE_BRANCHES (same as the Pavé Cafe website).
 * branch   The branch id in the software (Admin → Branches).
 */
export const site = {
  name: 'Bonwei',
  tagline: 'Modern Chinese Dining',
  url: 'https://www.bonwei.com', // TODO: real domain
  apiBase: 'http://127.0.0.1:3001', // TODO: real software address
  branch: 'main', // the Bonwei menu lives in the software's main branch (Admin → Branches)
  phone: '+92 3XX XXXXXXX', // TODO
  whatsapp: '923000000000', // TODO: number without + or spaces
  address: 'Address, City, Pakistan', // TODO
  hours: 'Daily 12:00 pm – 12:00 am', // TODO
  instagram: '', // TODO
};

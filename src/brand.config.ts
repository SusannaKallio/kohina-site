/**
 * BRAND SETTINGS: change the logo, fonts and company facts here.
 * Colours and font stacks live in src/styles/tokens.css.
 * When the new logo arrives: drop the files into public/brand/ and update `logo` below.
 */
export const brand = {
  name: 'Kohina',
  legalName: 'Kohina Oy',
  businessId: '2087074-0',
  founded: '2007',
  logo: {
    dark: '/brand/logo_dark.svg', // on light backgrounds (v2 'Ilmava' spacing, 2026-12-21 test; PNGs = original)
    light: '/brand/logo_white.svg', // on dark backgrounds / photos
    width: 556,
    height: 89,
  },
  /**
   * Adobe Fonts (Typekit) web project id for IvyMode + Neue Haas Grotesk.
   * Leave empty to use the free fallbacks (Cormorant Garamond + Inter) defined in tokens.css.
   */
  adobeFontsKitId: '',
  address: {
    street: 'Pälkäneentie 19 B',
    postalCode: '00510',
    city: 'Helsinki',
    country: 'FI',
  },
  email: 'susanna@kohina.eu',
  pressEmail: 'markkinointi@kohina.eu',
  /** Invoicing details, as published on the old kohina.eu contact page. */
  invoicing: { address: '003720870740', operator: 'Maventa' },
  phone: '+358 50 343 7075',
  social: {
    linkedin: 'https://www.linkedin.com/company/kohina-oy/',
    instagram: 'https://www.instagram.com/kohinaoy/',
  },
  founder: {
    name: 'Susanna Kallio',
    titles: { fi: 'arkkitehti SAFA, pääsuunnittelija FISE AA, sisustusarkkitehti SIO', en: 'Architect SAFA, Principal Designer FISE AA, Interior Architect SIO' },
  },
  /**
   * Guide download form (/montako-tyopistetta/). `endpoint` = address that receives the form (newsletter/CRM tool).
   * Empty: the preview shows the form but sends nothing, and the live site shows contact details instead.
   * When it is filled in, `provider` must name the tool for the privacy statement.
   */
  leads: { endpoint: '', provider: '' },
  guidePdf: '/opas/kohina-montako-tyopistetta.pdf',
  sister: { name: 'SÄRMÄ', url: '' },
};

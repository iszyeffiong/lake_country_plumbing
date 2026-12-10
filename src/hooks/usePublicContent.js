import { site } from '../data/site/index.js';

const mapUrl = 'https://maps.app.goo.gl/RvFYh1yVKtRGvUmu7';

export function usePublicContent() {
  return {
    ...site,
    business: {
      ...site.business,
      name: 'Lake Country Plumbing',
      address: 'Contact Lake Country Plumbing for your location',
      email: 'lakecounrtyplumbing918@gmail.com',
      phone: '+1 918-504-1560',
      mapUrl,
      facebookUrl: 'https://www.facebook.com/share/1L3BRL8ybX/',
      instagramUrl: '#',
      note: 'Lake Country Plumbing serves local homes and businesses. Contact us to discuss your plumbing project.',
    },
  };
}

import { site } from '../data/site/index.js';

const mapUrl = 'https://maps.app.goo.gl/RvFYh1yVKtRGvUmu7';
const facebookUrl = 'https://www.facebook.com/share/1CHPqC8MQR/';

// Static preview content: no query client, API call, cache, or server dependency.
export function usePublicContent() {
  return {
    ...site,
    business: {
      ...site.business,
      name: 'Lake Country Plumbing',
      email: 'lakecounrtyplumbing918@gmail.com',
      // The Maps listing is the source of truth; the short link does not expose
      // an address in this environment, so do not repeat the old sample address.
      address: 'See our Google Maps listing for location details',
      mapUrl,
      facebookUrl,
      note: 'Lake Country Plumbing serves local homes and businesses. Contact us to discuss your plumbing project.',
    },
    posts: site.posts.map(post => post.slug === 'hello-sand-springs'
      ? { ...post, title: 'A new online home for Lake Country Plumbing' }
      : post),
  };
}

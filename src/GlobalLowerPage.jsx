import { useState } from 'react';
import { usePublicContent } from './hooks/usePublicContent.js';

const quickLinks = [
  ['/', 'Home'], ['/services', 'Services'], ['/about', 'About us'],
  ['/reviews', 'Customer feedback'], ['/news', 'News & tips'], ['/service-area', 'Service area'], ['/contact', 'Contact'],
];

const serviceLinks = [
  ['emergency-plumbing', 'Emergency plumbing'], ['drain-cleaning', 'Drain cleaning'],
  ['sewer-line-replacement', 'Sewer lines'], ['water-heaters', 'Water heaters'],
  ['new-construction', 'New construction'], ['remodels', 'Remodels'],
];

function ContactForm({ business }) {
  const [submitted, setSubmitted] = useState(false);

  return <form className="lower-contact-form" onSubmit={event => { event.preventDefault(); setSubmitted(true); }}>
    <span className="lower-eyebrow">Send us a message</span>
    <p className="lower-form-intro">Tell us a little about your plumbing needs. This preview form does not send or store submissions; contact us directly using the details below.</p>
    <div className="lower-form-fields">
      <label>First name<input name="firstName" autoComplete="given-name" placeholder="First name" required /></label>
      <label>Last name<input name="lastName" autoComplete="family-name" placeholder="Last name" required /></label>
      <label>Phone number<input name="phone" type="tel" autoComplete="tel" placeholder="Phone number" /></label>
      <label>Email address<input name="email" type="email" autoComplete="email" placeholder="Email address" required /></label>
      <label className="lower-form-wide">Service type<select name="service" defaultValue=""><option value="" disabled>Select a service</option>{serviceLinks.map(([slug, label]) => <option key={slug} value={slug}>{label}</option>)}<option value="other">Other plumbing question</option></select></label>
      <label className="lower-form-wide">Message<textarea name="message" placeholder="How can we help?" rows="4" required /></label>
    </div>
    <div className="lower-form-submit"><button type="submit" className="lower-submit-button">Send inquiry <span aria-hidden="true">↗</span></button></div>
    {submitted && <p className="lower-form-status" role="status">Thanks for reaching out. This demo doesn’t send messages. Please email {business.email} or call {business.phone} directly.</p>}
  </form>;
}

export default function GlobalLowerPage() {
  const { business } = usePublicContent();
  const telephone = business.phone?.replace(/[^\d+]/g, '');

  return <div className="site-lower">
    <section className="lower-contact-section" aria-label="Contact Lake Country Plumbing">
      <div className="lower-contact-photo" role="img" aria-label="Plumbing service in a home" />
      <div className="lower-form-wrap"><ContactForm business={business} /></div>
    </section>

    <div className="lower-service-ribbon" aria-label="Plumbing services">
      <span>Residential plumbing</span><i aria-hidden="true" />
      <span>Drain cleaning</span><i aria-hidden="true" />
      <span>Water heaters</span><i aria-hidden="true" />
      <span>Home projects</span><i aria-hidden="true" />
      <span>Local service</span>
    </div>

    <footer className="site-footer">
      <div className="lower-footer-inner">
        <div className="lower-footer-cta">
          <h2>Plumbing emergency? We’re ready to help.</h2>
          <div className="lower-footer-cta-actions">
            <a className="lower-footer-button" href={`mailto:${business.email}`}>Contact us today <span aria-hidden="true">↗</span></a>
            {telephone && <a className="lower-footer-phone" href={`tel:${telephone}`}><span aria-hidden="true">☎</span>{business.phone}</a>}
          </div>
        </div>

        <div className="lower-footer-columns">
          <div className="lower-footer-brand-column">
            <a href="/" className="lower-footer-brand"><img src="/images/lake-country-plumbing-logo.svg" alt="Lake Country Plumbing" /></a>
            <p>Local plumbing support for your home. Contact us to discuss a repair, a question, or your next project.</p>
            <div className="lower-social-links" aria-label="Social links">
              {business.facebookUrl && <a href={business.facebookUrl} target="_blank" rel="noreferrer" aria-label="Facebook">f</a>}
              {business.instagramUrl && business.instagramUrl !== '#' && <a href={business.instagramUrl} target="_blank" rel="noreferrer" aria-label="Instagram">ig</a>}
              <a href={`mailto:${business.email}`} aria-label="Email">@</a>
            </div>
          </div>

          <nav className="lower-footer-link-column" aria-label="Quick links"><h3>Quick links</h3>{quickLinks.map(([href, label]) => <a key={href} href={href}>{label}</a>)}</nav>
          <nav className="lower-footer-link-column" aria-label="Our services"><h3>Services</h3>{serviceLinks.slice(0, 5).map(([slug, label]) => <a key={slug} href={`/services/${slug}`}>{label}</a>)}</nav>

          <div className="lower-footer-contact-column"><h3>Contact</h3>
            {telephone && <a href={`tel:${telephone}`}><span>Phone</span>{business.phone}</a>}
            <a href={`mailto:${business.email}`}><span>Email</span>{business.email}</a>
            {business.mapUrl && <a href={business.mapUrl} target="_blank" rel="noreferrer"><span>Location</span>Open Google Maps ↗</a>}
            <h3 className="lower-hours-heading">Service area</h3><p>{business.city || 'Local communities and nearby areas'}</p>
          </div>
        </div>

        <div className="lower-footer-bottom"><span>© {new Date().getFullYear()} {business.name}. All rights reserved.</span><div><a href="/contact">Contact</a><a href="/service-area">Service area</a></div></div>
      </div>
    </footer>
  </div>;
}

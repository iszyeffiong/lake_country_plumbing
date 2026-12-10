import { useState } from 'react';
import { Link, NavLink, Route, Routes, useParams } from 'react-router-dom';
import { usePublicContent } from './hooks/usePublicContent.js';

const media = [
  { src: 'https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?auto=format&fit=crop&w=1400&q=85', alt: 'A plumber working on exposed pipes beneath a sink', title: 'Thoughtful pipework' },
  { src: 'https://images.unsplash.com/photo-1621905251918-48416bd8575a?auto=format&fit=crop&w=1200&q=85', alt: 'A tradesperson carrying out a home repair', title: 'Careful work at home' },
  { src: 'https://images.unsplash.com/photo-1585704032915-c3400ca199e7?auto=format&fit=crop&w=1200&q=85', alt: 'Plumbing tools and pipework during a repair', title: 'Drain and pipe repairs' },
];
const facebookUrl = 'https://www.facebook.com/share/1FX16smJbM/';
const googleReviewsUrl = 'https://maps.app.goo.gl/iX5N9Tvfb7Vf85Y29';

function Logo({ footer = false }) {
  return <Link className={`brand${footer ? ' brand-footer' : ''}`} to="/" aria-label="Plumb Smith home"><img src="/images/plumb-smith-logo.svg" alt="Plumb Smith — When it happens, give us a call" /></Link>;
}

function Header({ business }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return <><div className="topline"><div className="wrap topline-inner"><span><b /> Local plumbing in Sand Springs</span><span>{business.hours}</span></div></div><header className="site-header"><div className="wrap header-row"><Logo /><button className="menu-toggle" type="button" aria-expanded={open} aria-label="Toggle navigation" onClick={() => setOpen(!open)}><span /><span /><span /></button><nav className={open ? 'nav is-open' : 'nav'} aria-label="Main navigation"><NavLink onClick={close} to="/services">Services</NavLink><NavLink onClick={close} to="/about">About</NavLink><NavLink onClick={close} to="/reviews">Reviews</NavLink><NavLink onClick={close} to="/news">News</NavLink><NavLink onClick={close} to="/service-area">Areas</NavLink><NavLink onClick={close} to="/contact" className="contact-link">Contact</NavLink></nav></div></header></>;
}

function Footer({ business, services }) {
  return <footer className="site-footer"><div className="wrap footer-grid"><div><Logo footer /><p>Practical, owner-led plumbing for Sand Springs and nearby communities.</p></div><div><h3>Services</h3>{services.slice(0, 5).map(service => <Link key={service.slug} to={`/services/${service.slug}`}>{service.title}</Link>)}</div><div><h3>Find us</h3><address>{business.address}<br />{business.city}</address><p>{business.hours}</p></div><div><h3>Explore</h3><Link to="/about">About</Link><Link to="/reviews">Reviews</Link><Link to="/news">News</Link><Link to="/service-area">Service area</Link><Link to="/contact">Contact</Link></div></div><div className="wrap footer-bottom">© {new Date().getFullYear()} Plumb Smith · Sand Springs, Oklahoma</div></footer>;
}

function PageIntro({ kicker, title, copy, back = false }) {
  return <div className="page-intro"><div className="wrap"><p className="breadcrumbs"><Link to="/">Home</Link>{back && <> / <Link to="/services">Services</Link></>}</p><span className="eyebrow">{kicker}</span><h1>{title}</h1>{copy && <p>{copy}</p>}</div></div>;
}

function Home({ data }) {
  const business = data.business;
  const encodedAddress = encodeURIComponent(`${business.address}, ${business.city}`);
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodedAddress}`;
  const mapEmbedUrl = `https://www.google.com/maps?q=${encodedAddress}&output=embed`;
  const videoSearchUrl = 'https://www.youtube.com/results?search_query=plumbing+repair+home+plumbing';
  return <main>
    <section className="hero"><div className="wrap hero-grid"><div><span className="eyebrow">Plumbing in {business.city}</span><h1>When it happens,<br /><em>give us a call.</em></h1><p>Plumbing help for the jobs that keep your home running—from drains and pipework to water heaters and remodels.</p><div className="hero-actions"><Link className="primary" to="/contact">Get in touch</Link><Link className="secondary" to="/services">Explore services</Link></div></div><div className="hero-visual"><img src={media[0].src} alt={media[0].alt} /><span className="hero-tag">Local plumbing · Sand Springs</span></div></div></section>
    <section className="section" id="services"><div className="wrap"><span className="eyebrow">How we can help</span><h2 className="section-title">Plumbing for the work ahead.</h2><div className="card-grid">{data.services.slice(0, 6).map(service => <Link className="service-card" key={service.slug} to={`/services/${service.slug}`}><h3>{service.title}</h3><p>{service.short}</p><span className="service-card-link">Explore service →</span></Link>)}</div></div></section>
    <section className="gallery"><div className="wrap"><span className="eyebrow">In and around the home</span><h2 className="section-title">Real plumbing work, up close.</h2><div className="media-grid">{media.map(item => <article className="media-card" key={item.src}><img src={item.src} alt={item.alt} loading="lazy" /><h3>{item.title}</h3></article>)}</div><p className="media-credit">Photos served by <a href="https://unsplash.com/" target="_blank" rel="noreferrer">Unsplash</a>.</p><div className="video-callout"><div><strong>Looking for plumbing videos?</strong><p>Watch plumbing repair and home plumbing videos.</p></div><a href={videoSearchUrl} target="_blank" rel="noreferrer">Browse videos ↗</a></div></div></section>
    <section className="reviews" id="reviews"><div className="wrap"><span className="eyebrow">Customer feedback</span><h2 className="section-title">Reviews from Google.</h2><div className="review-panel"><div className="review-panel-top"><span className="google-mark">G</span><div><strong>Plumb Smith on Google</strong><small>Customer ratings and reviews</small></div></div><div className="review-stars">★★★★★</div><p>Open the verified Google Maps listing to view current review text, reviewer names, dates, and ratings.</p><div className="review-actions"><a href={googleReviewsUrl} target="_blank" rel="noreferrer">Read Google reviews ↗</a><a href={googleReviewsUrl} target="_blank" rel="noreferrer">Write a review ↗</a></div></div></div></section>
    <section className="contact"><div className="wrap contact-grid"><div><span className="eyebrow">Contact and location</span><h2 className="section-title">Find Plumb Smith.</h2><p>View the location on the map or open it in Google Maps.</p></div><div className="address-card"><strong>Plumb Smith</strong><address>{business.address}<br />{business.city}</address><a href={mapsUrl} target="_blank" rel="noreferrer">Open address in Google Maps ↗</a><iframe className="map-frame" src={mapEmbedUrl} title={`Map showing ${business.name}`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen /><div className="social-links"><a href={facebookUrl} target="_blank" rel="noreferrer">Visit us on Facebook ↗</a><a href={googleReviewsUrl} target="_blank" rel="noreferrer">Google Maps reviews ↗</a></div></div></div></section>
  </main>;
}

function Services({ data }) { return <main><PageIntro kicker="Services" title="Find the right kind of help." copy="Explore the plumbing services listed for Plumb Smith." /><section className="section"><div className="wrap card-grid">{data.services.map(service => <Link className="service-card" key={service.slug} to={`/services/${service.slug}`}><h3>{service.title}</h3><p>{service.short}</p><span className="service-card-link">Explore service →</span></Link>)}</div></section></main>; }

function ServiceDetail({ data }) { const { slug } = useParams(); const service = data.services.find(item => item.slug === slug); if (!service) return <PageIntro kicker="404" title="Service not found" />; return <main><PageIntro kicker={service.eyebrow} title={service.title} copy={service.short} back /><section className="section"><div className="wrap detail-grid"><div><span className="eyebrow">What to expect</span><h2>{service.intro}</h2></div><div><h3>Signs to watch for</h3><ul>{service.signs.map(sign => <li key={sign}>{sign}</li>)}</ul></div></div></section></main>; }

function About({ data }) { return <main><PageIntro kicker="About" title="Local roots. Practical plumbing." copy="A straightforward approach to keeping homes running." /><section className="section"><div className="wrap detail-grid"><div><h2>Plumb Smith</h2><p>Owner-led plumbing for Sand Springs and nearby communities. Clear next steps and practical answers from the first conversation.</p></div><div><h2>Business details</h2><p><strong>Address:</strong><br />{data.business.address}<br />{data.business.city}</p><p><strong>Hours:</strong><br />{data.business.hours}</p></div></div></section></main>; }

function Reviews() { return <main><PageIntro kicker="Reviews" title="Customer feedback." copy="Read the latest verified customer feedback on Google Maps." /><section className="section"><div className="wrap"><div className="review-panel"><div className="review-panel-top"><span className="google-mark">G</span><div><strong>Plumb Smith on Google</strong><small>Customer ratings and reviews</small></div></div><div className="review-stars">★★★★★</div><p>Current Google ratings and review text are available on the verified Maps listing.</p><div className="review-actions"><a href={googleReviewsUrl} target="_blank" rel="noreferrer">Read Google reviews ↗</a></div></div></div></section></main>; }

function News({ data }) { return <main><PageIntro kicker="News & tips" title="Useful notes for the house." /><section className="section"><div className="wrap card-grid">{data.posts.map(post => <article className="service-card" key={post.slug}><span className="eyebrow">{post.category}</span><h3>{post.title}</h3><p>{post.excerpt}</p></article>)}</div></section></main>; }

function ServiceArea({ data }) { return <main><PageIntro kicker="Service area" title="Close to Sand Springs." /><section className="section"><div className="wrap detail-grid"><div><h2>Communities served</h2><div className="area-list">{data.areas.map(area => <span key={area}>{area}</span>)}</div></div><div className="address-card"><strong>Plumb Smith</strong><address>{data.business.address}<br />{data.business.city}</address><a href={googleReviewsUrl} target="_blank" rel="noreferrer">Open in Google Maps ↗</a></div></div></section></main>; }

function Contact({ data }) { const [sent, setSent] = useState(false); const encodedAddress = encodeURIComponent(`${data.business.address}, ${data.business.city}`); const mapEmbedUrl = `https://www.google.com/maps?q=${encodedAddress}&output=embed`; return <main><PageIntro kicker="Contact" title="Tell us what is happening." /><section className="section"><div className="wrap contact-grid"><div className="address-card"><strong>Plumb Smith</strong><address>{data.business.address}<br />{data.business.city}</address><p>{data.business.hours}</p><iframe className="map-frame" src={mapEmbedUrl} title="Plumb Smith location" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen /><div className="social-links"><a href={facebookUrl} target="_blank" rel="noreferrer">Facebook ↗</a><a href={googleReviewsUrl} target="_blank" rel="noreferrer">Google Maps ↗</a></div></div><form className="contact-form" onSubmit={event => { event.preventDefault(); setSent(true); event.currentTarget.reset(); }}><label>Your name<input name="name" required /></label><label>Phone<input name="phone" type="tel" required /></label><label>What is going on?<textarea name="message" rows="5" required /></label><button className="primary form-button" type="submit">Send request preview</button>{sent && <p role="status">This preview has not sent the request.</p>}</form></div></section></main>; }

export default function App() {
  const data = usePublicContent();
  return <div className="app-shell"><Header business={data.business} /><Routes><Route path="/" element={<Home data={data} />} /><Route path="/services" element={<Services data={data} />} /><Route path="/services/:slug" element={<ServiceDetail data={data} />} /><Route path="/about" element={<About data={data} />} /><Route path="/reviews" element={<Reviews />} /><Route path="/news" element={<News data={data} />} /><Route path="/service-area" element={<ServiceArea data={data} />} /><Route path="/contact" element={<Contact data={data} />} /><Route path="*" element={<PageIntro kicker="404" title="Page not found" />} /></Routes><Footer business={data.business} services={data.services} /></div>;
}

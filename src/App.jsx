import { useEffect, useState } from 'react';
import { Link, NavLink, Route, Routes, useLocation, useParams } from 'react-router-dom';
import { usePublicContent } from './hooks/usePublicContent.js';

const photos = [
  { src: 'https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?auto=format&fit=crop&w=1400&q=85', alt: 'A plumber working on exposed pipes beneath a sink', title: 'Thoughtful pipework' },
  { src: 'https://images.unsplash.com/photo-1621905251918-48416bd8575a?auto=format&fit=crop&w=1200&q=85', alt: 'A tradesperson carrying out a home repair', title: 'Careful work at home' },
  { src: 'https://images.unsplash.com/photo-1585704032915-c3400ca199e7?auto=format&fit=crop&w=1200&q=85', alt: 'Plumbing tools and pipework during a repair', title: 'Drain and pipe repairs' },
];
const serviceVisuals = {
  'emergency-plumbing': { src: 'https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?auto=format&fit=crop&w=1400&q=85', alt: 'A plumber working on exposed pipes beneath a sink during a home plumbing repair' },
  'drain-cleaning': { src: 'https://images.unsplash.com/photo-1585704032915-c3400ca199e7?auto=format&fit=crop&w=1400&q=85', alt: 'Plumbing tools and pipework used during a drain repair' },
  'sewer-line-replacement': { src: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1400&q=85', alt: 'Construction workers carrying out outdoor excavation work for an underground pipe replacement' },
  'jet-rodding': { src: 'https://images.unsplash.com/photo-1585704032915-c3400ca199e7?auto=format&fit=crop&w=1400&q=85', alt: 'Plumbing equipment and pipework used for drain and sewer cleaning' },
  'water-heaters': { src: 'https://images.unsplash.com/photo-1621905251918-48416bd8575a?auto=format&fit=crop&w=1400&q=85', alt: 'A tradesperson working on a residential plumbing installation' },
  'new-construction': { src: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1400&q=85', alt: 'Construction work at a new building site before plumbing installation is complete' },
  remodels: { src: 'https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?auto=format&fit=crop&w=1400&q=85', alt: 'Plumbing pipework being worked on as part of a home renovation' },
};
const facebookUrl = 'https://www.facebook.com/share/1FX16smJbM/';
const googleReviewsUrl = 'https://maps.app.goo.gl/iX5N9Tvfb7Vf85Y29';
const navItems = [['/services', 'Services'], ['/about', 'About'], ['/reviews', 'Reviews'], ['/news', 'News & tips'], ['/service-area', 'Service area'], ['/contact', 'Contact']];
const photoFor = index => photos[Math.abs(index) % photos.length];
const visualForService = service => serviceVisuals[service.slug] || photoFor(0);

function Brand({ footer = false }) {
  return <Link className={`brand${footer ? ' brand-footer' : ''}`} to="/" aria-label="Plumb Smith home"><img src="/images/plumb-smith-logo.svg" alt="Plumb Smith — When it happens, give us a call" /></Link>;
}

function Header({ business }) {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  useEffect(() => setOpen(false), [location.pathname]);
  useEffect(() => {
    const closeOnEscape = event => { if (event.key === 'Escape') setOpen(false); };
    document.addEventListener('keydown', closeOnEscape);
    return () => document.removeEventListener('keydown', closeOnEscape);
  }, []);
  return <><div className="topline"><div className="container topline-inner"><span>Local plumbing in {business.city}</span><span>{business.hours}</span></div></div><header className="site-header"><div className="container header-inner"><Brand /><button className="menu-toggle" type="button" aria-label={open ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={open} aria-controls="main-navigation" onClick={() => setOpen(!open)}><span /><span /><span /></button><nav id="main-navigation" className={`main-nav${open ? ' open' : ''}`} aria-label="Main navigation">{navItems.map(([to, label]) => <NavLink key={to} to={to} onClick={() => setOpen(false)} className={({ isActive }) => isActive ? 'active' : ''} end={to === '/services'}>{label}</NavLink>)}<Link className="button button-copper nav-cta" to="/contact" onClick={() => setOpen(false)}>Get in touch</Link></nav></div></header></>;
}

function Footer({ business, services }) {
  return <footer className="site-footer"><div className="container footer-main"><div><Brand footer /><p>Practical, owner-led plumbing for Sand Springs and nearby communities.</p></div><div className="footer-column"><h2>Explore</h2>{navItems.map(([to, label]) => <Link key={to} to={to}>{label}</Link>)}<Link to="/blogs">Blogs</Link></div><div className="footer-column"><h2>Services</h2>{services.map(service => <Link key={service.slug} to={`/services/${service.slug}`}>{service.title}</Link>)}</div><div className="footer-column"><h2>Find us</h2><p>{business.address}<br />{business.city}</p><Link to="/contact">Contact and directions</Link><a href={facebookUrl} target="_blank" rel="noreferrer">Facebook ↗</a></div></div><div className="container footer-bottom"><span>© {new Date().getFullYear()} Plumb Smith · Sand Springs, Oklahoma</span><span>Business details should be confirmed before publication.</span></div></footer>;
}

function PageIntro({ kicker, title, copy, parent, image }) {
  return <section className={`page-intro${image ? ' page-intro-with-image' : ''}`}>{image && <img className="page-intro-image" src={image.src} alt={image.alt} />}<div className="container page-intro-content"><p className="breadcrumbs"><Link to="/">Home</Link>{parent && <> <span>/</span> <Link to="/services">Services</Link></>}</p><span className="eyebrow">{kicker}</span><h1>{title}</h1>{copy && <p>{copy}</p>}</div></section>;
}

function Home({ data }) {
  const { business, services } = data;
  return <main><section className="home-hero"><div className="container hero-grid"><div className="hero-copy"><span className="eyebrow">Plumbing in {business.city}</span><h1>When it happens,<br /><em>give us a call.</em></h1><p>Plumbing help for the jobs that keep your home running—from drains and pipework to water heaters and remodels.</p><div className="hero-actions"><Link className="button button-copper" to="/contact">Get in touch</Link><Link className="text-link" to="/services">Explore services</Link></div></div><div className="hero-image-wrap"><img src={photos[0].src} alt={photos[0].alt} /><span className="image-note">Local plumbing · Sand Springs</span></div></div></section><section className="section"><div className="container"><div className="section-heading-row"><div><span className="section-kicker">How we can help</span><h2 className="section-heading">Plumbing for the work ahead.</h2></div><Link className="text-link" to="/services">All services →</Link></div><div className="service-grid">{services.slice(0, 6).map((service, index) => { const visual = visualForService(service); return <article className="service-card" key={service.slug}><Link className="card-image-link" to={`/services/${service.slug}`} aria-label={`View ${service.title}`}><img className="card-image" src={visual.src} alt={visual.alt} loading="lazy" /></Link><div className="card-body"><span className="card-number">{String(index + 1).padStart(2, '0')}</span><h3>{service.title}</h3><p>{service.short}</p><Link to={`/services/${service.slug}`}>Learn more →</Link></div></article>; })}</div></div></section><section className="gallery-section"><div className="container"><span className="section-kicker">In and around the home</span><h2 className="section-heading">Real plumbing work, up close.</h2><div className="media-grid">{photos.map(photo => <article className="media-card" key={photo.src}><img src={photo.src} alt={photo.alt} loading="lazy" /><h3>{photo.title}</h3></article>)}</div></div></section><section className="home-cta"><div className="container cta-inner"><div><span className="section-kicker">Need a hand?</span><h2>Let’s talk about what’s going on.</h2><p>Get in touch with Plumb Smith to discuss your plumbing project.</p></div><Link className="button button-light" to="/contact">Contact Plumb Smith →</Link></div></section></main>;
}

function Services({ data }) {
  return <main><PageIntro kicker="Services" title="Find the right kind of help." copy="Explore the plumbing services listed for Plumb Smith. Contact us to discuss your project and confirm availability." image={photos[2]} /><section className="section"><div className="container"><div className="service-grid">{data.services.map((service, index) => { const visual = visualForService(service); return <article className="service-card" key={service.slug}><Link className="card-image-link" to={`/services/${service.slug}`} aria-label={`View ${service.title}`}><img className="card-image" src={visual.src} alt={visual.alt} loading="lazy" /></Link><div className="card-body"><span className="card-number">{String(index + 1).padStart(2, '0')}</span><h2>{service.title}</h2><p>{service.short}</p><Link to={`/services/${service.slug}`}>View service →</Link></div></article>; })}</div></div></section></main>;
}

function ServiceDetail({ data }) {
  const { slug } = useParams();
  const service = data.services.find(item => item.slug === slug);
  if (!service) return <NotFound />;
  const visual = visualForService(service);
  return <main><PageIntro kicker={service.eyebrow || 'Plumbing service'} title={service.title} copy={service.short} parent image={visual} /><section className="section"><div className="container detail-grid"><div className="detail-copy"><p className="lead-copy">{service.intro}</p><h2>When to ask about this service</h2><ul>{(service.signs || []).map(sign => <li key={sign}>{sign}</li>)}</ul><h2>What to expect</h2><ol>{(service.steps || []).map(step => <li key={step}>{step}</li>)}</ol><Link className="button button-copper" to="/contact">Discuss this service</Link></div><aside className="detail-aside"><img src={visual.src} alt={visual.alt} loading="lazy" /><span className="section-kicker">Plumb Smith</span><h2>Clear next steps for your home.</h2><p>Tell us what you’re seeing and we’ll help you discuss the right next step.</p><Link to="/contact">Get in touch →</Link></aside></div>{service.faqs?.length > 0 && <div className="container faq-list"><h2>Frequently asked questions</h2>{service.faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div>}</section></main>;
}

function About({ data }) {
  return <main><PageIntro kicker="About Plumb Smith" title="Local roots. Practical plumbing." copy="A straightforward approach to keeping homes running in Sand Springs and nearby communities." image={photos[1]} /><section className="section"><div className="container about-grid"><div className="about-photo"><img src={photos[1].src} alt={photos[1].alt} loading="lazy" /></div><div><span className="section-kicker">Your local plumbing team</span><h2 className="section-heading">Built around dependable work and clear communication.</h2><p>Plumb Smith serves homeowners in {data.business.city} and surrounding areas. Whether you’re dealing with a plumbing problem or planning an improvement, start with a conversation about the work and your home.</p><p>{data.business.note}</p><Link className="button button-copper" to="/contact">Contact Plumb Smith</Link></div></div></section></main>;
}

function Reviews() {
  return <main><PageIntro kicker="Reviews" title="Customer feedback." copy="Read current customer ratings and reviews directly on the business’s Google Maps listing." image={photos[0]} /><section className="section"><div className="container review-feature"><img src={photos[2].src} alt={photos[2].alt} loading="lazy" /><div className="review-panel"><div className="google-mark">G</div><div><span className="section-kicker">Plumb Smith on Google</span><h2>Reviews from local customers</h2><p>Visit the verified listing to see the latest review text, reviewer names, dates, and ratings. We don’t copy or invent review content here.</p><div className="hero-actions"><a className="button button-copper" href={googleReviewsUrl} target="_blank" rel="noreferrer">Read Google reviews ↗</a><a className="text-link" href={googleReviewsUrl} target="_blank" rel="noreferrer">Write a review ↗</a></div></div></div></div></section></main>;
}

function News({ data }) {
  return <main><PageIntro kicker="News & tips" title="Useful notes for the house." copy="Browse plumbing tips and updates from Plumb Smith." image={photos[2]} /><section className="section"><div className="container news-grid">{data.posts.map((post, index) => <article className="news-card" key={post.slug}><Link to={`/news/${post.slug}`} aria-label={`Read ${post.title}`}><img className="card-image" src={photoFor(index).src} alt={photoFor(index).alt} loading="lazy" /></Link><div className="card-body"><span className="section-kicker">{post.category} · {post.date}</span><h2>{post.title}</h2><p>{post.excerpt}</p><Link to={`/news/${post.slug}`}>Read article →</Link></div></article>)}</div></section></main>;
}

function NewsArticle({ data }) {
  const { slug } = useParams();
  const index = data.posts.findIndex(item => item.slug === slug);
  const post = data.posts[index];
  if (!post) return <NotFound />;
  const photo = photoFor(index);
  const paragraphs = Array.isArray(post.body) ? post.body : typeof post.body === 'string' ? post.body.split('\n').filter(Boolean) : [];
  return <main><PageIntro kicker={`${post.category} · ${post.date}`} title={post.title} copy={post.excerpt} image={photo} /><article className="section"><div className="container article-layout"><img src={photo.src} alt={photo.alt} loading="lazy" /><div className="article-copy">{paragraphs.length ? paragraphs.map((paragraph, paragraphIndex) => <p key={paragraphIndex}>{paragraph}</p>) : <p>This article is a preview. Please contact Plumb Smith for advice specific to your plumbing situation.</p>}<Link className="text-link" to="/news">← Back to news & tips</Link></div></div></article></main>;
}

function ServiceArea({ data }) {
  return <main><PageIntro kicker="Service area" title="Close to Sand Springs." copy="Plumb Smith serves Sand Springs and nearby communities. Contact us to confirm service availability for your address." image={photos[1]} /><section className="section"><div className="container area-layout"><div><span className="section-kicker">Communities</span><h2 className="section-heading">Local service, nearby.</h2><div className="area-list">{data.areas.map(area => <span key={area}>{area}</span>)}</div><p>Service availability can vary by location and project. Get in touch to confirm coverage.</p><Link className="button button-copper" to="/contact">Ask about your area</Link></div><div><img className="area-photo" src={photos[0].src} alt={photos[0].alt} loading="lazy" /><div className="map-card"><iframe title="Map of Sand Springs, Oklahoma" src="https://www.google.com/maps?q=Sand%20Springs%2C%20Oklahoma&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" /></div></div></div></section></main>;
}

function Contact({ data }) {
  const [sent, setSent] = useState(false);
  const address = encodeURIComponent(`${data.business.address}, ${data.business.city}`);
  return <main><PageIntro kicker="Contact" title="Let’s talk plumbing." copy="Reach out to discuss your project. This preview form does not send or store information." image={photos[0]} /><section className="section"><div className="container contact-page-grid"><div className="contact-info"><img className="contact-photo" src={photos[1].src} alt={photos[1].alt} loading="lazy" /><span className="section-kicker">Find Plumb Smith</span><h2>{data.business.name}</h2><p>{data.business.address}<br />{data.business.city}</p><p>{data.business.hours}</p><a className="text-link" href={`https://www.google.com/maps/search/?api=1&query=${address}`} target="_blank" rel="noreferrer">Open in Google Maps ↗</a><div className="map-card"><iframe title="Map showing Plumb Smith's location" src={`https://www.google.com/maps?q=${address}&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" /></div><p><a href={facebookUrl} target="_blank" rel="noreferrer">Visit us on Facebook ↗</a></p></div><form className="contact-form" onSubmit={event => { event.preventDefault(); setSent(true); }}><h2>Send an inquiry</h2><p>Form preview only—your details stay in this browser and are not submitted.</p><label htmlFor="contact-name">Name</label><input id="contact-name" name="name" autoComplete="name" required /><label htmlFor="contact-email">Email</label><input id="contact-email" name="email" type="email" autoComplete="email" required /><label htmlFor="contact-message">How can we help?</label><textarea id="contact-message" name="message" rows="5" required /><button className="button button-copper" type="submit">Show confirmation</button>{sent && <p className="form-success" role="status">Thanks. This is a local preview; your message was not sent. Please contact the business directly.</p>}</form></div></section></main>;
}

function Legal({ title }) {
  return <main><PageIntro kicker="Information" title={title} image={photos[2]} /><section className="section"><div className="container article-copy"><p>This website is a preview for Plumb Smith. Business information and sample content should be verified before publication.</p><p>Contact Plumb Smith directly with questions about services, availability, or business policies.</p></div></section></main>;
}

function NotFound() {
  return <main><PageIntro kicker="404" title="Page not found." copy="The page you’re looking for may have moved or may no longer be available." image={photos[2]} /><section className="section"><div className="container"><Link className="button button-copper" to="/">Return home</Link></div></section></main>;
}

export default function App() {
  const data = usePublicContent();
  return <div className="app-shell"><Header business={data.business} /><Routes><Route path="/" element={<Home data={data} />} /><Route path="/services" element={<Services data={data} />} /><Route path="/services/:slug" element={<ServiceDetail data={data} />} /><Route path="/about" element={<About data={data} />} /><Route path="/reviews" element={<Reviews />} /><Route path="/news" element={<News data={data} />} /><Route path="/news/:slug" element={<NewsArticle data={data} />} /><Route path="/blogs" element={<News data={data} />} /><Route path="/blogs/:slug" element={<NewsArticle data={data} />} /><Route path="/blog" element={<News data={data} />} /><Route path="/blog/:slug" element={<NewsArticle data={data} />} /><Route path="/service-area" element={<ServiceArea data={data} />} /><Route path="/contact" element={<Contact data={data} />} /><Route path="/privacy" element={<Legal title="Privacy policy" />} /><Route path="/terms" element={<Legal title="Terms of use" />} /><Route path="*" element={<NotFound />} /></Routes><Footer business={data.business} services={data.services} /></div>;
}

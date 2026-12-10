import { useEffect, useState } from 'react';
import { Link, NavLink, Route, Routes, useNavigate, useParams } from 'react-router-dom';
import { usePublicContent } from './hooks/usePublicContent.js';

const titleByPath = {
  '/': 'Sand Springs Plumbing', '/about': 'About Plumb Smith', '/services': 'Plumbing services',
  '/reviews': 'Customer reviews', '/news': 'News and tips', '/service-area': 'Service area',
  '/contact': 'Contact Plumb Smith', '/privacy': 'Privacy policy', '/terms': 'Terms',
};

function usePageTitle(title) {
  useEffect(() => { document.title = `${title} | Plumb Smith`; }, [title]);
}

function PipeMark({ small = false }) {
  return <svg className={small ? 'pipe-mark pipe-mark-small' : 'pipe-mark'} viewBox="0 0 48 48" aria-hidden="true" fill="none">
    <path d="M8 10h16v10H14v16h16V23h10" stroke="currentColor" strokeWidth="5" strokeLinecap="square" strokeLinejoin="round" />
    <path d="M8 5v10M19 10V5M35 18v10M40 23v10" stroke="currentColor" strokeWidth="3" strokeLinecap="square" />
    <circle cx="30" cy="36" r="4" fill="currentColor" />
  </svg>;
}

function Brand({ footer = false }) {
  return <Link className={`brand${footer ? ' brand-footer' : ''}`} to="/" aria-label="Plumb Smith home">
    <span className="brand-mark"><PipeMark /></span>
    <span className="brand-copy"><strong>PLUMB SMITH</strong><small>Sand Springs, Oklahoma</small></span>
  </Link>;
}

function Button({ to, href, children, variant = 'copper', className = '' }) {
  const cls = `button button-${variant} ${className}`.trim();
  if (href) return <a className={cls} href={href}>{children}</a>;
  return <Link className={cls} to={to || '/contact'}>{children}</Link>;
}

function SampleTag({ children = 'Demo content' }) { return <span className="sample-tag"><i />{children}</span>; }

function Header({ business }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const close = () => setMenuOpen(false);
  return <>
    <div className="topline"><div className="container topline-inner"><span><b className="status-dot" />Local preview for Sand Springs</span><span>{business.hours} <em>·</em> Emergency availability to confirm</span></div></div>
    <header className="site-header">
      <div className="container header-inner">
        <Brand />
        <button className="menu-toggle" type="button" aria-expanded={menuOpen} aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} onClick={() => setMenuOpen(!menuOpen)}><span /><span /></button>
        <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'} aria-label="Main navigation">
          <NavLink onClick={close} to="/services">Services</NavLink>
          <NavLink onClick={close} to="/about">About</NavLink>
          <NavLink onClick={close} to="/reviews">Reviews</NavLink>
          <NavLink onClick={close} to="/news">News</NavLink>
          <NavLink onClick={close} to="/service-area">Areas</NavLink>
          <NavLink onClick={close} to="/contact">Contact</NavLink>
          <Button to="/contact" className="nav-quote">Request a quote <span aria-hidden="true">↗</span></Button>
        </nav>
      </div>
    </header>
  </>;
}

function Footer({ business, services }) {
  return <footer className="site-footer">
    <div className="container footer-main">
      <div className="footer-brand-col"><Brand footer /><p>Owner-led plumbing for Sand Springs and nearby communities. Clear next steps, grounded in local service.</p><SampleTag>Sample site content</SampleTag></div>
      <div><h3>Services</h3><ul>{services.slice(0, 5).map(s => <li key={s.slug}><Link to={`/services/${s.slug}`}>{s.title}</Link></li>)}<li><Link to="/services">All services <span>↗</span></Link></li></ul></div>
      <div><h3>Find us</h3><address>{business.address}<br />{business.city}</address><p>{business.hours}<br /><span className="muted-light">Weekend and emergency coverage to confirm.</span></p><p className="muted-light">Phone and email to be added by the owner.</p></div>
      <div><h3>Explore</h3><ul><li><Link to="/about">Our story</Link></li><li><Link to="/reviews">Reviews</Link></li><li><Link to="/news">Tips &amp; news</Link></li><li><Link to="/service-area">Service area</Link></li><li><Link to="/privacy">Privacy</Link></li><li><Link to="/terms">Terms</Link></li></ul></div>
    </div>
    <div className="container footer-bottom"><span>© {new Date().getFullYear()} Plumb Smith · Preview build</span><span>Business details and sample content need owner review before launch.</span></div>
  </footer>;
}

function MobileActions() {
  return <div className="mobile-actions"><Link to="/contact" className="mobile-action-call"><span aria-hidden="true">↗</span> Contact</Link><Link to="/contact" className="mobile-action-quote">Request a quote <span aria-hidden="true">↗</span></Link></div>;
}

function SectionHead({ kicker, title, copy, link, linkText }) {
  return <div className="section-head"><div><span className="eyebrow">{kicker}</span><h2>{title}</h2>{copy && <p>{copy}</p>}</div>{link && <Link className="text-link" to={link}>{linkText || 'See all'} <span aria-hidden="true">↗</span></Link>}</div>;
}

function ServiceCard({ service, number }) {
  return <Link to={`/services/${service.slug}`} className="service-card">
    <div className="service-card-top"><span className="service-number">{number}</span><span className="service-arrow">↗</span></div>
    <h3>{service.title}</h3><p>{service.short}</p><span className="service-card-link">Explore service <span aria-hidden="true">→</span></span>
  </Link>;
}

function ContactForm({ services, initialService = '', compact = false }) {
  const [notice, setNotice] = useState('');
  const onSubmit = (event) => {
    event.preventDefault();
    setNotice('This is a static preview. Your details stayed in this browser and were not sent.');
    event.currentTarget.reset();
  };
  return <form className={`contact-form${compact ? ' contact-form-compact' : ''}`} onSubmit={onSubmit}>
    <div className="form-grid">
      <label>Your name<input name="name" autoComplete="name" required placeholder="Name" /></label>
      <label>Phone<input name="phone" autoComplete="tel" type="tel" required placeholder="Best number to reach you" /></label>
      {!compact && <label>Email <span className="optional">optional</span><input name="email" autoComplete="email" type="email" placeholder="you@example.com" /></label>}
      <label>Service<select name="service" defaultValue={initialService}><option value="">Choose a service</option>{services.map(s => <option key={s.slug} value={s.title}>{s.title}</option>)}</select></label>
      {!compact && <label>Town or ZIP <span className="optional">optional</span><input name="town" autoComplete="address-level2" placeholder="Where is the work?" /></label>}
      <label className="form-message">What is going on?<textarea name="message" rows={compact ? 2 : 4} placeholder="A few details help us understand the job." /></label>
    </div>
    <label className="consent-line"><input type="checkbox" required /> <span>I understand this preview does not send a service request.</span></label>
    <button className="button button-copper form-submit" type="submit">Show preview response <span aria-hidden="true">↗</span></button>
    {notice && <p className="form-notice" role="status">{notice}</p>}
  </form>;
}

function QuoteBand({ services, initialService = '', title = 'Tell us what needs attention.', copy = 'Share a few details to see how a request could look. This preview does not send or store submissions.' }) {
  return <section className="quote-band" id="quote"><div className="quote-copy"><span className="eyebrow eyebrow-light">Start a conversation</span><h2>{title}</h2><p>{copy}</p><div className="quote-note"><span className="quote-note-icon">i</span><span>Contact details are not connected yet. Add the owner-approved phone and inbox before launch.</span></div></div><div className="quote-form-wrap"><ContactForm services={services} initialService={initialService} compact /></div></section>;
}

function HeroImage({ src, alt, label = 'Sample imagery' }) {
  return <div className="hero-image-wrap"><img src={src} alt={alt} /><span className="image-label"><i />{label}</span></div>;
}

function Home({ data }) {
  const [problem, setProblem] = useState('');
  const navigate = useNavigate();
  usePageTitle(titleByPath['/']);
  return <main>
    <section className="home-hero"><div className="container hero-grid">
      <div className="hero-copy"><span className="eyebrow"><span className="eyebrow-line" />Plumbing in Sand Springs, Oklahoma</span><h1>Good work.<br /><i>Clear answers.</i></h1><p>Local plumbing help for the things that keep a home moving. Tell us what is happening and we will help you find the right next step.</p><div className="hero-actions"><Button to="/contact">Request a quote <span aria-hidden="true">↗</span></Button><Button variant="outline" to="/services">Explore services <span aria-hidden="true">→</span></Button></div><div className="hero-proof"><div className="proof-stamp"><strong>2011</strong><span>serving locally<br />demo fact</span></div><p>Plumbing experience since 2000<br /><span>Business story from the project brief</span></p></div></div>
      <div className="hero-visual"><HeroImage src="/manus-storage/public/async-images/oNgUFvwLepPJNCaPopZ54I/image-1.webp" alt="Illustrative plumbing work beneath a home sink" /><div className="hero-image-caption"><span className="caption-mark"><PipeMark small /></span><span><strong>Local service, made simple</strong><small>Sample site image · replace with owner photos</small></span></div><div className="hero-vertical-note">PLUMBING · DRAINS · SEWER</div></div>
    </div></section>
    <div className="service-strip"><div className="container service-strip-inner"><span>Plumbing</span><b>·</b><span>Drain cleaning</span><b>·</b><span>Sewer lines</span><b>·</b><span>Water heaters</span><b>·</b><span>Remodels</span></div></div>
    <section className="section problem-section"><div className="container problem-panel"><div className="problem-intro"><span className="eyebrow">Start with the problem</span><h2>What is going on<br />at your place?</h2><p>Pick the closest match. We will point you to the right service page.</p></div><div className="problem-controls"><label htmlFor="problem-select">Choose an issue</label><div className="problem-select-row"><select id="problem-select" value={problem} onChange={e => setProblem(e.target.value)}><option value="">Select a plumbing issue</option>{data.services.map(s => <option key={s.slug} value={s.slug}>{s.title}</option>)}</select><button type="button" className="button button-navy" onClick={() => problem && navigate(`/services/${problem}`)} disabled={!problem}>Find a service <span>↗</span></button></div><p className="micro-note">Not sure? <Link to="/contact">Describe what you are seeing</Link></p></div></div></section>
    <section className="section services-home"><div className="container"><SectionHead kicker="What we do" title="Plumbing for the work ahead." copy="From a slow drain to a planned remodel, find a service and learn what to expect." link="/services" linkText="View all services" /><div className="services-grid">{data.services.slice(0, 6).map((s, i) => <ServiceCard service={s} number={String(i + 1).padStart(2, '0')} key={s.slug} />)}</div></div></section>
    <section className="story-band"><div className="container story-grid"><div className="story-graphic"><div className="story-photo"><img src="/manus-storage/public/async-images/oNgUFvwLepPJNCaPopZ54I/image-2.webp" alt="Sample water heater service scene" /><span className="image-label"><i />Sample image</span></div><div className="story-year"><strong>2000</strong><span>plumbing experience<br />in the project brief</span></div><span className="story-pipe" aria-hidden="true"><PipeMark /></span></div><div className="story-copy"><span className="eyebrow eyebrow-light">A local business</span><h2>Experience that starts with listening.</h2><p>Plumb Smith is a Sand Springs plumbing business founded in 2011. The owner’s plumbing experience dates to 2000. This preview keeps the story simple until approved photos and final wording are ready.</p><p className="story-signature">Plumb Smith <span>· Sand Springs, OK</span></p><Link className="text-link text-link-light" to="/about">Meet the business <span>↗</span></Link></div></div></section>
    <section className="section review-preview"><div className="container"><SectionHead kicker="Customer feedback" title="Reviews from the people we serve." copy="Official Google reviews will appear here when the owner supplies a verified profile link and approved review details." link="/reviews" linkText="Review details" /><div className="review-grid">{data.reviews.map((r, i) => <div className="review-card" key={i}><div className="review-card-top"><span className="review-quote">“</span><SampleTag>Placeholder</SampleTag></div><p>{r.copy}</p><div className="review-author"><span className="review-avatar">PS</span><span><strong>{r.label}</strong><small>Google review slot · demo</small></span></div></div>)}</div></div></section>
    <section className="area-callout"><div className="container area-callout-inner"><div><span className="eyebrow">Close to home</span><h2>Serving Sand Springs<br />and nearby communities.</h2><p>Coverage shown here is a starting point. Confirm that the address is served before making a trip.</p><Link className="text-link" to="/service-area">Check the service area <span>↗</span></Link></div><div className="area-tags">{data.areas.map((area, i) => <span className={i === 0 ? 'area-tag area-tag-primary' : 'area-tag'} key={area}><i />{area}</span>)}</div></div></section>
    <QuoteBand services={data.services} title="Have a plumbing question?" copy="Use this local-only form preview to see the request layout. No information leaves this page." />
  </main>;
}

function PageIntro({ kicker, title, copy, crumb = 'Plumb Smith' }) {
  return <div className="page-intro"><div className="container"><p className="breadcrumbs"><Link to="/">Home</Link><span>/</span>{crumb}</p><span className="eyebrow">{kicker}</span><h1>{title}</h1><p className="page-intro-copy">{copy}</p></div></div>;
}

function Services({ data }) {
  usePageTitle('Plumbing services');
  return <main><PageIntro kicker="Services" title="Find the right kind of help." copy="Explore the plumbing services listed for Plumb Smith. Availability and project details should be confirmed directly with the owner." /><section className="section"><div className="container services-grid services-grid-large">{data.services.map((s, i) => <ServiceCard service={s} number={String(i + 1).padStart(2, '0')} key={s.slug} />)}</div></section><section className="container service-feature"><HeroImage src="/manus-storage/public/async-images/oNgUFvwLepPJNCaPopZ54I/image-3.webp" alt="Sample sewer inspection equipment" /><div><span className="eyebrow">A good first step</span><h2>Tell us what changed.</h2><p>When you ask about a plumbing problem, details like the affected fixture, when it started, and whether it has happened before can help set up the conversation.</p><Button to="/contact">Contact Plumb Smith <span>↗</span></Button></div></section><div className="container"><QuoteBand services={data.services} /></div></main>;
}

function ServiceDetail({ data }) {
  const { slug } = useParams();
  const service = data.services.find(item => item.slug === slug);
  if (!service) return <NotFound />;
  usePageTitle(service.title);
  return <main><PageIntro kicker={service.eyebrow} title={service.title} copy={service.short} crumb={<Link to="/services">Services</Link>} />
    <section className="container service-detail-intro"><div className="service-detail-copy"><SampleTag>Service information · demo</SampleTag><p className="lead-copy">{service.intro}</p><p>Service details and availability need to be confirmed with Plumb Smith before booking. This page is sample content for the site preview.</p><Button to="/contact">Ask about this service <span>↗</span></Button></div><HeroImage src={service.image} alt={`${service.title} sample scene`} /></section>
    <section className="section detail-symptoms"><div className="container"><SectionHead kicker="When to ask" title="Signs to pay attention to." copy="A few common signs can help you describe what is happening." /><div className="symptom-grid">{service.signs.map((item, i) => <div className="symptom-item" key={item}><span>0{i + 1}</span><p>{item}</p></div>)}</div></div></section>
    <section className="detail-steps"><div className="container steps-grid"><div><span className="eyebrow eyebrow-light">The first conversation</span><h2>One clear step at a time.</h2><p>Every home and plumbing issue is different. These steps are a starting point, not a service promise or arrival-time estimate.</p></div><ol>{service.steps.map((step, i) => <li key={step}><span>{String(i + 1).padStart(2, '0')}</span><p>{step}</p></li>)}</ol></div></section>
    <section className="section faq-section"><div className="container faq-grid"><div><span className="eyebrow">Common questions</span><h2>Good to know.</h2><p>Sample answers. Confirm policies and project specifics with the owner.</p></div><div className="faq-list">{service.faqs.map(([q, a]) => <details key={q}><summary>{q}<span>+</span></summary><p>{a}</p></details>)}</div></div></section>
    <div className="container"><QuoteBand services={data.services} initialService={service.title} title={`Ask about ${service.title.toLowerCase()}.`} copy="This form is only a local preview and will not submit your information." /></div>
    <section className="section related-section"><div className="container"><SectionHead kicker="More help" title="Other services." link="/services" linkText="All services" /><div className="services-grid">{data.services.filter(s => s.slug !== service.slug).slice(0, 3).map((s, i) => <ServiceCard key={s.slug} service={s} number={String(i + 1).padStart(2, '0')} />)}</div></div></section>
  </main>;
}

function About({ data }) {
  usePageTitle(titleByPath['/about']);
  return <main><PageIntro kicker="About" title="Local roots. Practical plumbing." copy="A little about the business behind the work—and the facts that still need the owner's final review." />
    <section className="container about-feature"><div className="about-image"><HeroImage src="/manus-storage/public/async-images/oNgUFvwLepPJNCaPopZ54I/image-2.webp" alt="Illustrative plumbing work sample" label="Sample image · owner photo to come" /></div><div><SampleTag>Owner story · draft</SampleTag><h2>Plumbing experience since 2000.</h2><p>Plumb Smith was founded in 2011 in Sand Springs, Oklahoma. The business is owner-led, with plumbing experience dating to 2000. This page is a draft until Kelley’s preferred name spelling, story, and photos are confirmed.</p><p>Our aim for this site is simple: explain the work in plain language, make it easier to find the right service, and give neighbors a clear way to get in touch.</p><Button to="/contact">Start with a question <span>↗</span></Button></div></section>
    <section className="about-facts"><div className="container about-facts-inner"><div><strong>2011</strong><span>Business founded<br />draft fact</span></div><div><strong>2000</strong><span>Plumbing experience<br />draft fact</span></div><div><strong>{data.business.city.split(',')[0]}</strong><span>Based locally<br />draft fact</span></div></div></section>
    <section className="section"><div className="container"><SectionHead kicker="How we want the site to feel" title="Straightforward from the first click." /><div className="values-grid"><article><span>01</span><h3>Clear options</h3><p>Service pages explain the basics without claiming every job has the same answer.</p></article><article><span>02</span><h3>Local context</h3><p>Coverage and availability are shown as details to confirm, not assumed promises.</p></article><article><span>03</span><h3>Real proof</h3><p>Reviews and photos will come from the owner, not invented customer stories.</p></article></div></div></section>
  </main>;
}

function Reviews({ data }) {
  usePageTitle(titleByPath['/reviews']);
  return <main><PageIntro kicker="Reviews" title="Feedback should be easy to verify." copy="This page reserves space for real, attributed customer feedback. No ratings or testimonials are made up in this demo." /><section className="section"><div className="container review-page-note"><div className="review-note-icon">“</div><div><SampleTag>Review feed not connected</SampleTag><h2>Official Google reviews belong here.</h2><p>Connect the business's verified Google profile and add approved review details before launch. The business has not supplied its Google review link in the project brief.</p><div className="review-cta-placeholder"><span>Read all reviews on Google <small>Link to be supplied</small></span><span>Write a review <small>Link to be supplied</small></span></div></div></div><div className="container review-page-grid">{data.reviews.map((r, i) => <article className="review-card" key={i}><div className="review-card-top"><span className="review-quote">“</span><SampleTag>Placeholder</SampleTag></div><p>{r.copy}</p><div className="review-author"><span className="review-avatar">PS</span><span><strong>{r.label}</strong><small>Sample slot · not a testimonial</small></span></div></article>)}</div></section></main>;
}

function News({ data }) {
  const [query, setQuery] = useState('');
  usePageTitle(titleByPath['/news']);
  const matches = data.posts.filter(post => `${post.title} ${post.category}`.toLowerCase().includes(query.toLowerCase()));
  return <main><PageIntro kicker="News & tips" title="Useful notes for the house." copy="Sample articles live in the app bundle. They are clearly marked as drafts so sample advice is not mistaken for published guidance." /><section className="section news-section"><div className="container"><div className="news-tools"><SampleTag>Bundled sample posts</SampleTag><label className="news-search">Search posts<input type="search" value={query} onChange={e => setQuery(e.target.value)} placeholder="Try “drains” or “water heaters”" /></label></div><div className="news-grid">{matches.map(post => <article className="news-card" key={post.slug}><div className="news-card-image"><img src={post.category === 'Sewer' || post.category === 'Drains' ? '/manus-storage/public/async-images/oNgUFvwLepPJNCaPopZ54I/image-3.webp' : '/manus-storage/public/async-images/oNgUFvwLepPJNCaPopZ54I/image-2.webp'} alt="Sample plumbing service image" loading="lazy" /><span className="image-label"><i />Sample image</span></div><div className="news-card-body"><div className="news-meta"><span>{post.category}</span><span>{post.date}</span></div><h2><Link to={`/news/${post.slug}`}>{post.title}</Link></h2><p>{post.excerpt}</p><Link className="text-link" to={`/news/${post.slug}`}>Read sample <span>↗</span></Link></div></article>)}</div>{matches.length === 0 && <p className="empty-state">No sample posts match that search.</p>}</div></section></main>;
}

function NewsArticle({ data }) {
  const { slug } = useParams();
  const post = data.posts.find(item => item.slug === slug);
  if (!post) return <NotFound />;
  usePageTitle(post.title);
  return <main><PageIntro kicker={`News · ${post.category}`} title={post.title} copy={post.excerpt} crumb={<Link to="/news">News</Link>} /><article className="container article-layout"><div className="article-main"><SampleTag>Sample article · review before publication</SampleTag><div className="article-copy">{post.body.map((p, i) => <p key={i}>{p}</p>)}</div><Link className="text-link" to="/news">← Back to news</Link></div><aside className="article-aside"><span className="eyebrow">Need a hand?</span><h3>Find the right service.</h3><p>Browse services or use the local-only contact form preview.</p><Button to="/services">Explore services <span>↗</span></Button></aside></article></main>;
}

function ServiceArea({ data }) {
  usePageTitle(titleByPath['/service-area']);
  return <main><PageIntro kicker="Service area" title="Close to Sand Springs." copy="The project brief identifies Sand Springs, Tulsa West, and Creek County as target areas. Confirm a specific address with the owner before relying on coverage." /><section className="section area-page"><div className="container area-page-grid"><div className="area-map-card"><div className="map-grid"><div className="map-river" /><span className="map-point map-point-main"><i />Sand Springs</span><span className="map-point map-point-east"><i />Tulsa West</span><span className="map-point map-point-south"><i />Creek County</span><span className="map-label">SERVICE AREA · DEMO</span></div><p className="map-caption"><SampleTag>Illustrative map · not to scale</SampleTag></p></div><div className="area-copy"><span className="eyebrow">Where we work</span><h2>Check in before you count us in.</h2><p>These communities are included in the website brief as areas to target. Coverage can vary by job and current availability.</p><ul className="area-list">{data.areas.map(a => <li key={a}><span className="area-check">✓</span>{a}<small>Coverage to confirm</small></li>)}</ul><Button to="/contact">Ask about your address <span>↗</span></Button></div></div></section><div className="container"><QuoteBand services={data.services} title="Not sure if we serve your address?" copy="Use this form preview to see the contact flow. It does not submit or send information." /></div></main>;
}

function Contact({ data }) {
  usePageTitle(titleByPath['/contact']);
  return <main><PageIntro kicker="Contact" title="Tell us what is happening." copy="Phone, email, and request handling details will be added after the owner confirms them. This preview form stays on your device." /><section className="section contact-page"><div className="container contact-page-grid"><div className="contact-info"><span className="eyebrow">Plumb Smith · Sand Springs</span><h2>A good first step is a clear description.</h2><p>Share the fixture, the symptom, and when it started. The current preview has no service inbox, phone number, or form connection.</p><div className="contact-info-card"><h3>Business details</h3><p>{data.business.address}<br />{data.business.city}</p><p>{data.business.hours}</p><p className="muted">Phone and email to be supplied by the owner.<br />Weekend and emergency coverage to confirm.</p><SampleTag>Draft details</SampleTag></div></div><div className="contact-form-card"><h2>Request a quote</h2><p>Local preview only. Nothing is transmitted.</p><ContactForm services={data.services} /></div></div></section></main>;
}

function LegalPage({ kind }) {
  const title = kind === 'privacy' ? 'Privacy policy' : 'Terms of use';
  usePageTitle(title);
  return <main><PageIntro kicker="Legal · draft" title={title} copy="This placeholder page needs owner-approved legal wording before the website launches." /><section className="section"><div className="container legal-copy"><SampleTag>Draft placeholder</SampleTag><h2>Preview behavior</h2><p>This static preview does not submit or store contact form details. The form confirmation appears only in the current browser session.</p><h2>Before launch</h2><p>Add approved information about the business, contact methods, any future form or analytics tools, data handling, and the terms that apply to the published website. This draft is not legal advice.</p></div></section></main>;
}

function NotFound() {
  usePageTitle('Page not found');
  return <main className="not-found"><div className="container"><span className="eyebrow">404 · Page not found</span><h1>Let's get you back<br />on the right pipe.</h1><p>That page is not in this site preview. Explore services or return to the home page.</p><div className="hero-actions"><Button to="/services">Explore services <span>↗</span></Button><Button to="/" variant="outline">Home</Button></div></div></main>;
}

export default function App() {
  const data = usePublicContent();
  return <div className="app-shell"><Header business={data.business} /><Routes>
    <Route path="/" element={<Home data={data} />} />
    <Route path="/about" element={<About data={data} />} />
    <Route path="/services" element={<Services data={data} />} />
    <Route path="/services/:slug" element={<ServiceDetail data={data} />} />
    <Route path="/reviews" element={<Reviews data={data} />} />
    <Route path="/news" element={<News data={data} />} />
    <Route path="/news/:slug" element={<NewsArticle data={data} />} />
    <Route path="/service-area" element={<ServiceArea data={data} />} />
    <Route path="/contact" element={<Contact data={data} />} />
    <Route path="/privacy" element={<LegalPage kind="privacy" />} />
    <Route path="/terms" element={<LegalPage kind="terms" />} />
    <Route path="*" element={<NotFound />} />
  </Routes><Footer business={data.business} services={data.services} /><MobileActions /></div>;
}

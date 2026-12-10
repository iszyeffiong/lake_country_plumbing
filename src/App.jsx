import { useEffect, useState } from 'react';
import { Link, NavLink, Route, Routes, useLocation, useParams } from 'react-router-dom';
import { usePublicContent } from './hooks/usePublicContent.js';

const navigation = [
  ['/', 'Home'], ['/services', 'Services'], ['/about', 'About'], ['/reviews', 'Reviews'],
  ['/news', 'News & tips'], ['/service-area', 'Service area'], ['/contact', 'Contact'],
];
const imageByService = {
  'emergency-plumbing': '/images/plumb-smith-logo.svg',
  'drain-cleaning': '/images/drain-cleaning-800x520.jpg',
  'sewer-line-replacement': '/images/sewer-line-replacement-800x520.jpg',
  'jet-rodding': '/images/jet-rodding-800x520.jpg',
  'water-heaters': '/images/water-heaters-800x520.jpg',
  'new-construction': '/images/new-construction-plumbing-800x520.jpg',
  remodels: '/images/water-heaters-800x520.jpg',
};

function Brand() {
  // Keep the existing logo artwork as requested; only update its accessible name.
  return <Link className="brand" to="/"><img src="/images/plumb-smith-logo.svg" alt="Lake Country Plumbing" /></Link>;
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    setMenuOpen(false);
  }, [location.pathname]);
  return <>
    <div className="topbar">Local plumbing service</div>
    <header className="header"><div className="container header-inner"><Brand />
      <button className="menu-button" type="button" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(value => !value)}>☰</button>
      <nav className={`main-nav ${menuOpen ? 'open' : ''}`}>{navigation.map(([to, label]) =>
        <NavLink key={to} to={to} end={to === '/'}>{label}</NavLink>)}</nav>
    </div></header>
  </>;
}

function Footer({ business }) {
  return <footer className="footer"><div className="container footer-grid"><Brand />
    <nav>{navigation.map(([to, label]) => <Link key={to} to={to}>{label}</Link>)}</nav>
    <div className="footer-contact"><strong>{business.name}</strong>
      <a href={`mailto:${business.email}`}>{business.email}</a>
      <a href={business.mapUrl} target="_blank" rel="noreferrer">Location on Google Maps</a>
      <a href={business.facebookUrl} target="_blank" rel="noreferrer">Facebook</a>
    </div>
    <p>© {new Date().getFullYear()} {business.name}</p>
  </div></footer>;
}

function PageIntro({ kicker, title, copy }) {
  return <section className="page-intro"><div className="container"><span className="eyebrow">{kicker}</span><h1>{title}</h1>{copy && <p>{copy}</p>}</div></section>;
}

function Home({ data }) {
  return <><section className="hero"><div className="container hero-grid"><div>
    <span className="eyebrow">Plumbing help from {data.business.name}</span>
    <h1>Plumbing solutions for your home.</h1><p>Explore services and get in touch with Lake Country Plumbing about your project.</p>
    <Link className="button" to="/contact">Contact us</Link>
  </div><img className="hero-image" src="/images/drain-cleaning-800x520.jpg" alt="Professional plumbing service" /></div></section>
    <section className="section"><div className="container"><h2>How we can help</h2><ServiceCards services={data.services.slice(0, 3)} /></div></section></>;
}

function ServiceCards({ services }) {
  return <div className="cards">{services.map(service => <Link className="card" key={service.slug} to={`/services/${service.slug}`}>
    <img src={imageByService[service.slug] || '/images/drain-cleaning-800x520.jpg'} alt="" />
    <div><h3>{service.title}</h3><p>{service.short}</p><strong>Learn more →</strong></div>
  </Link>)}</div>;
}

function Services({ data }) {
  return <><PageIntro kicker="Services" title="Find the right kind of help." copy={`Explore plumbing services from ${data.business.name}.`} />
    <section className="section"><div className="container"><ServiceCards services={data.services} /></div></section></>;
}

function ServiceDetail({ data }) {
  const { slug } = useParams();
  const service = data.services.find(item => item.slug === slug);
  if (!service) return <PageIntro kicker="404" title="Service not found." />;
  return <><PageIntro kicker={service.eyebrow || 'Plumbing service'} title={service.title} copy={service.short} />
    <section className="section"><div className="container detail"><div>
      <img className="detail-image" src={imageByService[slug] || '/images/drain-cleaning-800x520.jpg'} alt={service.title} />
      <p className="lead">{service.intro}</p>
      {service.signs?.length > 0 && <><h2>When to ask about this service</h2><ul>{service.signs.map(item => <li key={item}>{item}</li>)}</ul></>}
      {service.steps?.length > 0 && <><h2>What to expect</h2><ol>{service.steps.map(item => <li key={item}>{item}</li>)}</ol></>}
      <Link className="button" to="/contact">Discuss this service</Link>
    </div></div></section></>;
}

function About({ data }) {
  return <><PageIntro kicker="About" title={`Local service from ${data.business.name}.`} copy={data.business.note} />
    <section className="section"><div className="container"><h2>Get in touch</h2><ContactLinks business={data.business} /></div></section></>;
}

function Reviews({ data }) {
  return <><PageIntro kicker="Reviews" title="Customer feedback." copy="Visit our Facebook page for business updates and information." />
    <section className="section"><div className="container cards">{data.reviews.map((review, index) => <article className="card review" key={`${review.label}-${index}`}><h3>{review.label}</h3><p>{review.copy}</p></article>)}</div>
      <div className="container"><a className="button" href={data.business.facebookUrl} target="_blank" rel="noreferrer">Visit us on Facebook</a></div>
    </section></>;
}

function News({ data }) {
  return <><PageIntro kicker="News & tips" title="Useful notes for the house." copy="Browse plumbing tips and updates." />
    <section className="section"><div className="container cards">{data.posts.map(post => <Link className="card" key={post.slug} to={`/news/${post.slug}`}>
      <div><span className="eyebrow">{post.category}</span><h3>{post.title}</h3><p>{post.excerpt}</p></div>
    </Link>)}</div></section></>;
}

function NewsArticle({ data }) {
  const { slug } = useParams();
  const post = data.posts.find(item => item.slug === slug);
  if (!post) return <PageIntro kicker="404" title="Article not found." />;
  return <><PageIntro kicker={post.category} title={post.title} copy={post.excerpt} />
    <section className="section"><div className="container article"><p className="lead">{post.excerpt}</p>{post.body?.map((paragraph, index) => <p key={index}>{paragraph}</p>)}<Link to="/news">Back to news</Link></div></section></>;
}

function ServiceArea({ data }) {
  return <><PageIntro kicker="Service area" title="Local plumbing service." copy={`${data.business.name} serves ${data.areas.join(', ')}. Contact us to confirm availability.`} />
    <section className="section"><div className="container"><ContactLinks business={data.business} /></div></section></>;
}

function ContactLinks({ business }) {
  return <div className="contact-links"><p>{business.address}</p>
    <a href={business.mapUrl} target="_blank" rel="noreferrer">Open location in Google Maps</a>
    <a href={`mailto:${business.email}`}>{business.email}</a>
    <a href={business.facebookUrl} target="_blank" rel="noreferrer">Facebook page</a>
  </div>;
}

function Contact({ business }) {
  const [sent, setSent] = useState(false);
  return <><PageIntro kicker="Contact" title={`Contact ${business.name}.`} copy="Reach out to discuss your plumbing project." />
    <section className="section"><div className="container contact-grid"><div><h2>{business.name}</h2><ContactLinks business={business} /></div>
      <form onSubmit={event => { event.preventDefault(); setSent(true); }}>
        <label>Name<input name="name" autoComplete="name" required /></label>
        <label>Email<input name="email" type="email" autoComplete="email" required /></label>
        <label>How can we help?<textarea name="message" required /></label>
        <button className="button" type="submit">Send inquiry</button>
        {sent && <p role="status">Thanks. This preview does not send or store messages; please email us directly.</p>}
      </form>
    </div></section></>;
}

function Chatbot() {
  const [open, setOpen] = useState(false);
  return <aside className="chatbot"><button className="chat-toggle" type="button" aria-expanded={open} onClick={() => setOpen(value => !value)}>Chat</button>
    {open && <div className="chat-panel"><strong>Lake Country Plumbing</strong><p>This chat preview does not send messages. Please use the contact page.</p><Link to="/contact">Contact us</Link></div>}
  </aside>;
}

export default function App() {
  const data = usePublicContent();
  return <><style>{`
    :root{font-family:Arial,sans-serif;color:#10283e;background:#f7f4ed;--navy:#10283e;--copper:#c67a4b;--paper:#f7f4ed}*{box-sizing:border-box}body{margin:0}a{color:inherit}button,input,textarea{font:inherit}.container{width:min(1120px,calc(100% - 40px));margin:auto}.topbar{background:#0b1c2a;color:#fff;text-align:center;padding:9px;font-size:13px}.header{position:sticky;top:0;background:#fff;border-bottom:1px solid #ddd;z-index:5}.header-inner{min-height:82px;display:flex;align-items:center;justify-content:space-between;gap:20px}.brand img{width:205px;max-height:68px;object-fit:contain}.main-nav{display:flex;align-items:center;gap:20px}.main-nav a{text-decoration:none;font-weight:700}.main-nav a.active{color:var(--copper)}.menu-button{display:none}.hero{background:var(--navy);color:#fff;padding:70px 0}.hero-grid{display:grid;grid-template-columns:1fr 1fr;gap:40px;align-items:center}.hero h1{font-size:clamp(38px,5vw,62px);margin:14px 0}.hero p,.page-intro p{line-height:1.7}.hero-image{width:100%;height:360px;object-fit:cover}.eyebrow{color:var(--copper);font-size:13px;font-weight:800;text-transform:uppercase;letter-spacing:.1em}.button{display:inline-block;background:var(--copper);border:0;color:white;padding:13px 18px;font-weight:700;text-decoration:none;cursor:pointer}.page-intro{background:var(--navy);color:#fff;padding:54px 0}.page-intro h1{font-size:clamp(34px,5vw,52px);margin:12px 0}.section{padding:60px 0}.section h2{font-size:32px}.cards{display:grid;grid-template-columns:repeat(3,1fr);gap:20px}.card{display:block;background:white;border:1px solid #ddd;text-decoration:none}.card img{width:100%;height:210px;object-fit:cover}.card>div,.review{padding:18px}.card h3{margin-top:0}.card p,.article p{line-height:1.65}.detail-image{max-width:560px;width:100%;height:300px;object-fit:cover}.lead{font-size:19px;line-height:1.7}.footer{background:#0b1c2a;color:#fff;padding:38px 0}.footer-grid{display:flex;gap:26px;align-items:center;justify-content:space-between;flex-wrap:wrap}.footer nav{display:flex;gap:14px;flex-wrap:wrap}.footer-contact,.contact-links{display:grid;gap:12px}.footer-contact a,.contact-links a{color:inherit}.contact-grid{display:grid;grid-template-columns:1fr 1fr;gap:40px}.contact-grid form{display:grid;gap:14px}.contact-grid label{display:grid;gap:6px}.contact-grid input,.contact-grid textarea{width:100%;padding:11px;border:1px solid #aaa}.contact-grid textarea{min-height:120px}.chatbot{position:fixed;right:20px;bottom:20px;z-index:8}.chat-toggle{background:var(--copper);color:#fff;border:0;border-radius:30px;padding:14px;cursor:pointer}.chat-panel{width:280px;background:#fff;padding:18px;margin-bottom:8px;box-shadow:0 4px 20px #0003}.menu-button{background:none;border:0;font-size:24px}@media(max-width:760px){.hero-grid,.contact-grid{grid-template-columns:1fr}.cards{grid-template-columns:1fr}.main-nav{display:none;position:absolute;top:100%;left:0;right:0;background:white;padding:18px;flex-direction:column;align-items:flex-start}.main-nav.open{display:flex}.menu-button{display:block}.hero-image{height:260px}.footer-grid{align-items:flex-start;flex-direction:column}}
  `}</style>
    <Header /><main><Routes>
      <Route path="/" element={<Home data={data} />} />
      <Route path="/services" element={<Services data={data} />} />
      <Route path="/services/:slug" element={<ServiceDetail data={data} />} />
      <Route path="/about" element={<About data={data} />} />
      <Route path="/reviews" element={<Reviews data={data} />} />
      <Route path="/news" element={<News data={data} />} />
      <Route path="/news/:slug" element={<NewsArticle data={data} />} />
      <Route path="/service-area" element={<ServiceArea data={data} />} />
      <Route path="/contact" element={<Contact business={data.business} />} />
      <Route path="*" element={<PageIntro kicker="404" title="Page not found." />} />
    </Routes></main><Footer business={data.business} /><Chatbot />
  </>;
}

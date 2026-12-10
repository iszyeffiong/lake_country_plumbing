import { useEffect, useState } from 'react';
import { Link, NavLink, Route, Routes, useLocation, useParams } from 'react-router-dom';
import { usePublicContent } from './hooks/usePublicContent.js';

const photos = [
  'https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?auto=format&fit=crop&w=1400&q=85',
  'https://images.unsplash.com/photo-1621905251918-48416bd8575a?auto=format&fit=crop&w=1200&q=85',
  'https://images.unsplash.com/photo-1585704032915-c3400ca199e7?auto=format&fit=crop&w=1200&q=85',
];
const navItems = [
  ['/', 'Home'], ['/services', 'Services'], ['/about', 'About'], ['/reviews', 'Reviews'],
  ['/news', 'News & tips'], ['/service-area', 'Service area'], ['/contact', 'Contact'],
];
const serviceImages = {
  'emergency-plumbing': photos[0],
  'drain-cleaning': '/images/drain-cleaning-800x520.jpg',
  'sewer-line-replacement': '/images/sewer-line-replacement-800x520.jpg',
  'jet-rodding': '/images/jet-rodding-800x520.jpg',
  'water-heaters': '/images/water-heaters-800x520.jpg',
  'new-construction': '/images/new-construction-plumbing-800x520.jpg',
  'remodels': photos[1],
};

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => window.scrollTo({ top: 0, left: 0, behavior: 'auto' }), [pathname]);
  return null;
}

function Brand() {
  return <Link className="brand" to="/"><img src="/images/plumb-smith-logo.svg" alt="Plumb Smith" /></Link>;
}

function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  useEffect(() => setOpen(false), [location.pathname]);
  return <>
    <div className="topbar"><span>Local plumbing in Sand Springs, Oklahoma</span></div>
    <header className="header"><div className="container header-inner"><Brand /><button className="menu-button" type="button" aria-label="Toggle navigation" aria-expanded={open} onClick={() => setOpen(!open)}>☰</button><nav className={`main-nav ${open ? 'open' : ''}`}>
      {navItems.map(([to, label]) => <NavLink key={to} to={to} end={to === '/'} className={({ isActive }) => isActive ? 'active' : ''}>{label}</NavLink>)}
    </nav></div></header>
  </>;
}

function Footer() {
  return <footer className="footer"><div className="container footer-grid"><Brand /><nav>{navItems.map(([to, label]) => <Link key={to} to={to}>{label}</Link>)}</nav><p>© {new Date().getFullYear()} Plumb Smith</p></div></footer>;
}

function PageIntro({ kicker, title, copy, image }) {
  return <section className="page-intro"><div className="container"><span>{kicker}</span><h1>{title}</h1>{copy && <p>{copy}</p>}</div>{image && <img src={image} alt="" />}</section>;
}

function Home({ data }) {
  return <><section className="hero"><div className="container hero-grid"><div><span className="eyebrow">Plumbing in Sand Springs</span><h1>When it happens,<br /><em>give us a call.</em></h1><p>Plumbing help for the jobs that keep your home running—from drains and pipework to water heaters and remodels.</p><Link className="button" to="/contact">Get in touch</Link></div><img src={photos[0]} alt="Plumber working on exposed household pipework" /></div></section><section className="section"><div className="container"><span className="eyebrow">How we can help</span><h2>Plumbing for the work ahead.</h2><div className="cards">{data.services.map(service => <Link className="card" key={service.slug} to={`/services/${service.slug}`}><img src={serviceImages[service.slug] || photos[0]} alt={service.title} /><div><h3>{service.title}</h3><p>{service.short}</p><strong>Learn more →</strong></div></Link>)}</div></div></section></>;
}

function Services({ data }) {
  return <><PageIntro kicker="Services" title="Find the right kind of help." copy="Explore the plumbing services listed for Plumb Smith." image={photos[2]} /><section className="section"><div className="container cards">{data.services.map(service => <Link className="card" key={service.slug} to={`/services/${service.slug}`}><img src={serviceImages[service.slug] || photos[0]} alt={service.title} /><div><h3>{service.title}</h3><p>{service.short}</p><strong>View service →</strong></div></Link>)}</div></section></>;
}

function ServiceDetail({ data }) {
  const { slug } = useParams();
  const service = data.services.find(item => item.slug === slug);
  if (!service) return <PageIntro kicker="404" title="Service not found." />;
  const image = serviceImages[slug] || photos[0];
  return <><PageIntro kicker={service.eyebrow || 'Plumbing service'} title={service.title} copy={service.short} image={image} /><section className="section"><div className="container detail"><div><p className="lead">{service.intro}</p><h2>When to ask about this service</h2><ul>{service.signs?.map(sign => <li key={sign}>{sign}</li>)}</ul><h2>What to expect</h2><ol>{service.steps?.map(step => <li key={step}>{step}</li>)}</ol><Link className="button" to="/contact">Discuss this service</Link></div><aside><img src={image} alt={service.title} /></aside></div></section></>;
}

function SimplePage({ kicker, title, copy, image }) {
  return <><PageIntro kicker={kicker} title={title} copy={copy} image={image} /><section className="section"><div className="container"><p class="lead">{copy}</p></div></section></>;
}

function About({ data }) {
  return <SimplePage kicker="About" title="Local roots. Practical plumbing." copy={data.business.note || 'Serving Sand Springs and nearby communities.'} image={photos[1]} />;
}

function Reviews() {
  return <SimplePage kicker="Reviews" title="Customer feedback." copy="Read verified customer ratings and reviews on Google Maps." image={photos[2]} />;
}

function News({ data }) {
  return <><PageIntro kicker="News & tips" title="Useful notes for the house." copy="Browse plumbing tips and updates." image={photos[2]} /><section className="section"><div className="container cards">{data.posts.map(post => <Link className="card" key={post.slug} to={`/news/${post.slug}`}><img src={photos[2]} alt={post.title} /><div><h3>{post.title}</h3><p>{post.excerpt}</p></div></Link>)}</div></section></>;
}

function NewsArticle({ data }) {
  const { slug } = useParams();
  const post = data.posts.find(item => item.slug === slug);
  if (!post) return <PageIntro kicker="404" title="Article not found." />;
  return <><PageIntro kicker={post.category} title={post.title} copy={post.excerpt} image={photos[2]} /><section className="section"><div className="container"><p className="lead">{post.excerpt}</p><Link className="button" to="/news">Back to news</Link></div></section></>;
}

function ServiceArea({ data }) {
  return <SimplePage kicker="Service area" title="Close to Sand Springs." copy={`Plumb Smith serves ${data.areas.join(', ')}. Contact us to confirm availability.`} image={photos[1]} />;
}

function Contact({ data }) {
  const [sent, setSent] = useState(false);
  return <><PageIntro kicker="Contact" title="Let’s talk plumbing." copy="Reach out to discuss your project." image={photos[0]} /><section className="section"><div className="container contact-grid"><div><h2>{data.business.name}</h2><p>{data.business.address}<br />{data.business.city}</p><p>{data.business.hours}</p></div><form onSubmit={event => { event.preventEvent?.(); event.preventDefault(); setSent(true); }}><label>Name<input name="name" required /></label><label>Email<input name="email" type="email" required /></label><label>How can we help?<textarea name="message" required /></label><button className="button" type="submit">Send inquiry</button>{sent && <p>Thank you. This preview does not send messages.</p>}</form></div></section></>;
}

function Chatbot() {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);
  return <aside className="chatbot"><button className="chat-toggle" type="button" aria-label="Open help chat" onClick={() => setOpen(!open)}>Chat</button>{open && <div className="chat-panel"><div className="chat-head"><strong>Plumb Smith</strong><button type="button" aria-label="Close chat" onClick={() => setOpen(false)}>×</button></div><p>Hi! How can we help with your plumbing?</p><form onSubmit={event => { event.preventDefault(); setSent(true); setMessage(''); }}><input value={message} onChange={event => setMessage(event.target.value)} placeholder="Type your question" required /><button type="submit">Send</button></form>{sent && <small>This local chat is a preview. Please use the contact page for a real inquiry.</small>}</div>}</aside>;
}

export default function App() {
  const data = usePublicContent();
  const styles = `
    :root{--navy:#10283e;--copper:#c67a4b;--paper:#f7f4ed}*{box-sizing:border-box}body{margin:0;font-family:Arial,sans-serif;background:var(--paper);color:var(--navy)}a{text-decoration:none;color:inherit}.container{width:min(1120px,calc(100% - 40px));margin:auto}.topbar{background:#0b1c2a;color:white;text-align:center;padding:8px;font-size:12px}.header{position:sticky;top:0;z-index:30;background:white;border-bottom:1px solid #ddd}.header-inner{min-height:82px;display:flex;align-items:center;justify-content:space-between}.brand img{width:220px}.main-nav{display:flex;gap:20px;align-items:center}.main-nav a{font-size:14px;font-weight:700}.main-nav a.active{color:var(--copper)}.menu-button{display:none;border:0;background:none;font-size:26px}.hero{background:var(--navy);color:white;padding:70px 0}.hero-grid{display:grid;grid-template-columns:1fr 1fr;gap:50px;align-items:center}.hero img{width:100%;height:420px;object-fit:cover}.eyebrow,.hero .eyebrow{display:block;text-transform:uppercase;letter-spacing:.16em;color:var(--copper);font-size:12px;font-weight:800}.hero h1{font-size:64px;margin:16px 0}.hero h1 em{color:#f0a16f}.hero p{line-height:1.7}.button{display:inline-block;margin-top:12px;background:var(--copper);color:white;padding:12px 18px;font-weight:800}.section{padding:70px 0}.section h2{font-size:42px}.cards{display:grid;grid-template-columns:repeat(3,1fr);gap:18px}.card{background:white;border:1px solid #ddd;padding-bottom:18px}.card img{width:100%;height:220px;object-fit:cover}.card div{padding:18px}.card h3{margin:0}.card p{line-height:1.6}.page-intro{position:relative;background:var(--navy);color:white;padding:55px 0;overflow:hidden}.page-intro .container{position:relative;z-index:2}.page-intro>img{position:absolute;right:0;top:0;width:48%;height:100%;object-fit:cover;opacity:.65}.page-intro h1{font-size:52px}.detail{display:grid;grid-template-columns:1.2fr .8fr;gap:40px}.detail aside img{width:100%;object-fit:cover}.lead{font-size:18px;line-height:1.7}.contact-grid{display:grid;grid-template-columns:1fr 1fr;gap:40px}.contact-grid form{display:flex;flex-direction:column;gap:14px}.contact-grid input,.contact-grid textarea{display:block;width:100%;padding:10px}.footer{background:#0b1c2a;color:white;padding:35px 0}.footer-grid{display:flex;align-items:center;justify-content:space-between;gap:20px}.footer nav{display:flex;gap:12px}.chatbot{position:fixed;right:20px;bottom:20px;z-index:50}.chat-toggle{border:0;border-radius:24px;background:var(--copper);color:white;padding:14px 18px;font-weight:800}.chat-panel{position:absolute;right:0;bottom:58px;width:300px;background:white;border:1px solid #ccc;border-radius:8px;padding:12px;box-shadow:0 8px 30px #0003}.chat-head{display:flex;justify-content:space-between}.chat-panel form{display:flex;gap:6px}.chat-panel input{min-width:0;flex:1;padding:8px}.chat-panel form button{border:0;background:var(--navy);color:white;padding:8px}.chat-panel small{display:block;margin-top:8px;color:#666}
    @media(max-width:760px){.header-inner{min-height:70px}.brand img{width:180px}.menu-button{display:block}.main-nav{display:none;position:absolute;left:0;right:0;top:100%;background:white;padding:16px 20px;flex-direction:column;align-items:flex-start}.main-nav.open{display:flex}.hero-grid,.detail,.contact-grid{grid-template-columns:1fr}.hero h1{font-size:42px}.cards{grid-template-columns:1fr}.hero img{height:280px}.footer-grid{flex-direction:column}.page-intro h1{font-size:38px}.page-intro>img{width:70%;opacity:.35}}
  `;
  return <><style>{styles}</style><ScrollToTop /><Header /><main><Routes><Route path="/" element={<Home data={data} />} /><Route path="/services" element={<Services data={data} />} /><Route path="/services/:slug" element={<ServiceDetail data={data} />} /><Route path="/about" element={<About data={data} />} /><Route path="/reviews" element={<Reviews />} /><Route path="/news" element={<News data={data} />} /><Route path="/news/:slug" element={<NewsArticle data={data} />} /><Route path="/blogs" element={<News data={data} />} /><Route path="/blogs/:slug" element={<NewsArticle data={data} />} /><Route path="/blog" element={<News data={data} />} /><Route path="/blog/:slug" element={<NewsArticle data={data} />} /><Route path="/service-area" element={<ServiceArea data={data} />} /><Route path="/contact" element={<Contact data={data} />} /></Routes></main><Footer /><Chatbot /></>;
}

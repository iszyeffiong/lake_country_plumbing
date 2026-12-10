import { useEffect, useState } from 'react';
import { Link, NavLink, Route, Routes, useLocation, useParams } from 'react-router-dom';
import { usePublicContent } from './hooks/usePublicContent.js';

const navigation = [
  ['/', 'Home'], ['/services', 'Services'], ['/about', 'About'], ['/reviews', 'Reviews'],
  ['/news', 'News & tips'], ['/service-area', 'Service area'], ['/contact', 'Contact'],
];
const imageByService = {
  'emergency-plumbing': '/images/drain-cleaning-800x520.jpg',
  'drain-cleaning': '/images/drain-cleaning-800x520.jpg',
  'sewer-line-replacement': '/images/sewer-line-replacement-800x520.jpg',
  'jet-rodding': '/images/jet-rodding-800x520.jpg',
  'water-heaters': '/images/water-heaters-800x520.jpg',
  'new-construction': '/images/new-construction-plumbing-800x520.jpg',
  remodels: '/images/water-heaters-800x520.jpg',
};

function Brand() {
  return <Link className="brand" to="/"><img src="/images/lake-country-plumbing-logo.svg" alt="Lake Country Plumbing" /></Link>;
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
      {business.email && <a href={`mailto:${business.email}`}>{business.email}</a>}
      {business.mapUrl && <a href={business.mapUrl} target="_blank" rel="noreferrer">Location on Google Maps</a>}
      {business.facebookUrl && <a href={business.facebookUrl} target="_blank" rel="noreferrer">Facebook</a>}
    </div>
    <p>© {new Date().getFullYear()} {business.name}</p>
  </div></footer>;
}

function PageIntro({ kicker, title, copy }) {
  return <section className="page-intro"><div className="container"><span className="eyebrow">{kicker}</span><h1>{title}</h1>{copy && <p>{copy}</p>}</div></section>;
}

function SectionHeading({ eyebrow, title, copy, light = false }) {
  return <div className={`home-section-heading${light ? ' is-light' : ''}`}>
    {eyebrow && <span className="home-eyebrow">{eyebrow}</span>}
    <h2>{title}</h2>
    {copy && <p>{copy}</p>}
  </div>;
}

function Home({ data }) {
  const services = data.services.slice(0, 3);
  const advantages = [
    ['01', 'Local, neighborly service', `Proud to serve ${data.business.city || 'our local community'} and nearby neighborhoods.`],
    ['02', 'Clear next steps', 'We listen to what is happening and help you understand the options for moving forward.'],
    ['03', 'Help for home projects', 'From recurring drain concerns to plumbing plans for a remodel, find the right service for your needs.'],
  ];
  return <div className="home-page">
    <section className="home-hero" aria-labelledby="home-title">
      <img className="home-hero-image" src="/images/drain-cleaning-800x520.jpg" alt="Plumbing service in a home" />
      <div className="home-hero-shade" />
      <div className="container home-hero-content">
        <span className="home-eyebrow">Plumbing help from {data.business.name}</span>
        <h1 id="home-title">Expert plumbing solutions you can trust.</h1>
        <p>Thoughtful plumbing service for your home, from everyday repairs to bigger projects.</p>
        <div className="home-hero-actions">
          <Link className="home-button home-button-yellow" to="/contact">Let’s get started <span aria-hidden="true">↗</span></Link>
          <Link className="home-text-link" to="/services">Explore services <span aria-hidden="true">→</span></Link>
        </div>
      </div>
      <div className="home-hero-note"><span className="home-note-mark" aria-hidden="true">LCP</span><span>Local plumbing support<br />for your next step.</span></div>
    </section>

    <section className="home-about home-section" aria-labelledby="home-about-title">
      <div className="container home-about-grid">
        <div className="home-about-image-wrap"><img src="/images/water-heaters-800x520.jpg" alt="Plumbing work for a home water system" /></div>
        <div className="home-about-copy">
          <span className="home-eyebrow">About us</span>
          <h2 id="home-about-title">We’re more than plumbers—we’re your neighbors.</h2>
          <p>Plumbing problems can be stressful. We’re here to listen, understand what your home needs, and help you find a practical way forward.</p>
          <p className="home-about-location">Serving {data.business.city || 'the local community'} and surrounding areas.</p>
          <Link className="home-button home-button-yellow" to="/about">Get to know us <span aria-hidden="true">↗</span></Link>
        </div>
      </div>
    </section>

    <section className="home-services home-section" aria-labelledby="home-services-title">
      <div className="container">
        <SectionHeading eyebrow="What we do" title="Plumbing services for your home" copy="Explore a few of the ways we can help. Choose a service to learn more." />
        <div className="home-service-grid">
          {services.map(service => <Link className="home-service-card" key={service.slug} to={`/services/${service.slug}`}>
            <img src={imageByService[service.slug] || '/images/drain-cleaning-800x520.jpg'} alt="" />
            <div className="home-service-card-copy"><span className="home-service-arrow" aria-hidden="true">↗</span><h3>{service.title}</h3><p>{service.short}</p><strong>Learn more <span aria-hidden="true">→</span></strong></div>
          </Link>)}
        </div>
        <div className="home-centered-link"><Link className="home-button home-button-navy" to="/services">View all services <span aria-hidden="true">→</span></Link></div>
      </div>
    </section>

    <section className="home-why home-section" aria-labelledby="home-why-title">
      <div className="container home-why-layout">
        <div className="home-why-intro"><span className="home-eyebrow">Why choose us</span><h2 id="home-why-title">Good service starts with listening.</h2><p>Every home and plumbing problem is different. We aim to make the process clear, personal, and focused on what you need.</p><Link className="home-arrow-link" to="/about">More about us <span aria-hidden="true">→</span></Link></div>
        <div className="home-advantage-list">{advantages.map(([number, title, copy]) => <article className="home-advantage" key={number}><span>{number}</span><div><h3>{title}</h3><p>{copy}</p></div></article>)}</div>
      </div>
    </section>

    <section className="home-reviews home-section" aria-labelledby="home-reviews-title">
      <div className="container home-reviews-inner">
        <SectionHeading eyebrow="Customer feedback" title="Your experience matters" copy="We value every opportunity to help our neighbors. Check our Facebook page for updates and customer feedback." />
        <div className="home-review-panel"><span className="home-review-quote" aria-hidden="true">“</span><p>We’re building our online review collection. Have worked with us? We’d love to hear about your experience.</p>
          {data.business.facebookUrl && <a className="home-button home-button-yellow" href={data.business.facebookUrl} target="_blank" rel="noreferrer">Visit us on Facebook <span aria-hidden="true">↗</span></a>}
          {!data.business.facebookUrl && <Link className="home-button home-button-yellow" to="/reviews">Reviews & feedback <span aria-hidden="true">→</span></Link>}
        </div>
      </div>
    </section>

    <section className="home-area home-section" aria-labelledby="home-area-title">
      <div className="container home-area-layout">
        <div><span className="home-eyebrow">Service area</span><h2 id="home-area-title">Proud to serve our local community.</h2><p>We serve these communities and nearby areas. Contact us to confirm service availability for your address.</p></div>
        <div className="home-area-list">{data.areas.map(area => <div key={area}><span aria-hidden="true">⌖</span>{area}</div>)}</div>
      </div>
    </section>

    <section className="home-cta" aria-labelledby="home-cta-title">
      <div className="container home-cta-inner"><div><span className="home-eyebrow">Let’s talk plumbing</span><h2 id="home-cta-title">Ready to take the next step?</h2><p>Tell us what’s going on and we’ll help you figure out where to start.</p></div><Link className="home-button home-button-yellow" to="/contact">Contact us <span aria-hidden="true">↗</span></Link></div>
    </section>
  </div>;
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
      {data.business.facebookUrl && <div className="container"><a className="button" href={data.business.facebookUrl} target="_blank" rel="noreferrer">Visit us on Facebook</a></div>}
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
    {business.mapUrl && <a href={business.mapUrl} target="_blank" rel="noreferrer">Open location in Google Maps</a>}
    {business.email && <a href={`mailto:${business.email}`}>{business.email}</a>}
    {business.facebookUrl && <a href={business.facebookUrl} target="_blank" rel="noreferrer">Facebook page</a>}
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

function HomeStyles() {
  return <style>{`
    .home-page{--home-navy:#122957;--home-blue:#1a376c;--home-yellow:#ffd73f;--home-ink:#14264a;--home-muted:#667085;color:var(--home-ink)}
    .home-page .container{width:min(1200px,calc(100% - 64px));margin-inline:auto}
    .home-hero{position:relative;min-height:610px;display:flex;align-items:center;overflow:hidden;background:var(--home-navy);color:#fff}
    .home-hero-image,.home-hero-shade{position:absolute;inset:0;width:100%;height:100%}.home-hero-image{object-fit:cover;object-position:center 42%}.home-hero-shade{background:linear-gradient(90deg,rgba(9,24,57,.92) 0%,rgba(13,34,76,.78) 46%,rgba(13,34,76,.2) 100%)}
    .home-hero-content{position:relative;z-index:1;padding-block:100px 145px}.home-eyebrow{display:inline-block;margin-bottom:16px;color:#aabbe1;font-size:12px;font-weight:800;letter-spacing:.13em;text-transform:uppercase}.home-hero h1{max-width:680px;margin:0;font-size:clamp(44px,6.2vw,78px);line-height:1.04;letter-spacing:-.045em;text-transform:uppercase}.home-hero-content>p{max-width:510px;margin:22px 0 30px;color:#e3e8f4;font-size:18px;line-height:1.65}.home-hero-actions{display:flex;align-items:center;gap:26px;flex-wrap:wrap}.home-button{display:inline-flex;align-items:center;justify-content:center;gap:15px;min-height:48px;padding:12px 19px;border:0;border-radius:4px;font-size:13px;font-weight:800;text-decoration:none;transition:transform .2s,background .2s}.home-button:hover{transform:translateY(-2px)}.home-button-yellow{background:var(--home-yellow);color:#17284d}.home-button-navy{background:var(--home-navy);color:#fff}.home-text-link,.home-arrow-link{color:#fff;font-size:14px;font-weight:700}.home-text-link span,.home-arrow-link span{margin-left:7px}.home-hero-note{position:absolute;z-index:2;right:max(32px,calc((100vw - 1200px)/2));bottom:0;display:flex;align-items:center;gap:17px;width:min(410px,44%);padding:25px 30px;background:var(--home-navy);color:#fff;font-size:13px;line-height:1.5}.home-note-mark{display:grid;place-items:center;width:45px;height:45px;border:1px solid rgba(255,255,255,.35);border-radius:50%;font-size:11px;font-weight:800;letter-spacing:.04em}
    .home-section{padding:94px 0}.home-about-grid{display:grid;grid-template-columns:1fr 1fr;gap:72px;align-items:center}.home-about-image-wrap{height:430px;overflow:hidden;border-radius:5px;background:#e8edf4}.home-about-image-wrap img{width:100%;height:100%;object-fit:cover}.home-about-copy h2,.home-why-intro h2,.home-area h2{margin:0 0 18px;font-size:clamp(30px,3.8vw,48px);line-height:1.12;letter-spacing:-.035em;text-transform:uppercase}.home-about-copy p,.home-why-intro p,.home-area-layout>div:first-child p{color:var(--home-muted);font-size:15px;line-height:1.8}.home-about-location{font-weight:700}.home-about-copy .home-button{margin-top:12px}.home-about-copy .home-eyebrow,.home-section-heading .home-eyebrow,.home-area .home-eyebrow{color:#667da8}
    .home-services{background:#f4f6fa}.home-section-heading{max-width:680px;margin:0 auto 42px;text-align:center}.home-section-heading h2{margin:0 0 13px;font-size:clamp(30px,3.6vw,44px);line-height:1.12;letter-spacing:-.035em;text-transform:uppercase}.home-section-heading>p{margin:0;color:var(--home-muted);line-height:1.7}.home-service-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:22px}.home-service-card{overflow:hidden;background:#fff;border:1px solid #e8ebf1;border-radius:5px;color:inherit;text-decoration:none;transition:transform .2s,box-shadow .2s}.home-service-card:hover{transform:translateY(-4px);box-shadow:0 15px 32px #14264a16}.home-service-card>img{width:100%;height:220px;object-fit:cover}.home-service-card-copy{position:relative;padding:23px}.home-service-card-copy h3{margin:0 35px 9px 0;font-size:21px}.home-service-card-copy p{min-height:48px;margin:0 0 18px;color:var(--home-muted);font-size:14px;line-height:1.6}.home-service-card-copy strong{font-size:13px}.home-service-arrow{position:absolute;right:20px;top:20px;display:grid;place-items:center;width:31px;height:31px;border-radius:50%;background:#eef1f7;color:var(--home-navy)}.home-centered-link{margin-top:34px;text-align:center}
    .home-why{background:var(--home-navy);color:#fff}.home-why-layout{display:grid;grid-template-columns:.9fr 1.1fr;gap:90px;align-items:center}.home-why-intro h2{max-width:470px}.home-why-intro p{max-width:460px;color:#d0d8e8}.home-arrow-link{display:inline-block;margin-top:15px}.home-advantage{display:grid;grid-template-columns:55px 1fr;gap:20px;padding:24px 0;border-bottom:1px solid #ffffff2a}.home-advantage:first-child{border-top:1px solid #ffffff2a}.home-advantage>span{color:var(--home-yellow);font-size:13px;font-weight:800}.home-advantage h3{margin:0 0 7px;font-size:19px}.home-advantage p{margin:0;color:#d0d8e8;font-size:14px;line-height:1.65}
    .home-reviews{background:#f4f6fa}.home-reviews-inner{display:grid;grid-template-columns:1fr .9fr;gap:60px;align-items:center}.home-reviews .home-section-heading{text-align:left;margin:0}.home-review-panel{position:relative;padding:35px 38px;background:#fff;border-radius:5px;box-shadow:0 12px 40px #14264a0d}.home-review-quote{color:#e0bb25;font-family:Georgia,serif;font-size:66px;line-height:.8}.home-review-panel p{margin:13px 0 23px;color:#475467;font-size:16px;line-height:1.7}.home-area-layout{display:grid;grid-template-columns:1fr 1fr;gap:70px;align-items:center}.home-area-list{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}.home-area-list>div{display:flex;align-items:center;gap:12px;padding:18px;background:#f4f6fa;border-radius:4px;font-weight:700}.home-area-list span{color:#8798bd;font-size:21px}.home-cta{padding:68px 0;background:var(--home-navy);color:#fff}.home-cta-inner{display:flex;justify-content:space-between;align-items:center;gap:30px}.home-cta .home-eyebrow{color:#b4c2df}.home-cta h2{margin:0 0 9px;font-size:clamp(30px,4vw,46px);line-height:1.12;text-transform:uppercase}.home-cta p{margin:0;color:#d0d8e8;line-height:1.7}.home-cta .home-button{flex-shrink:0}
    @media(max-width:800px){.home-page .container{width:min(100% - 40px,680px)}.home-hero{min-height:570px}.home-hero-content{padding-block:85px 155px}.home-hero-note{right:20px;width:min(360px,75%)}.home-section{padding:70px 0}.home-about-grid,.home-why-layout,.home-reviews-inner,.home-area-layout{grid-template-columns:1fr;gap:38px}.home-about-image-wrap{height:350px}.home-service-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.home-reviews-inner{gap:28px}.home-section-heading{margin-bottom:30px}.home-reviews .home-section-heading{text-align:center}.home-cta-inner{align-items:flex-start;flex-direction:column}}
    @media(max-width:540px){.home-page .container{width:calc(100% - 36px)}.home-hero{min-height:590px}.home-hero-image{object-position:58% center}.home-hero-shade{background:linear-gradient(90deg,rgba(9,24,57,.9),rgba(13,34,76,.52))}.home-hero-content{padding-block:75px 165px}.home-hero h1{font-size:clamp(40px,12vw,58px)}.home-hero-content>p{font-size:16px}.home-hero-actions{gap:18px}.home-hero-note{right:18px;width:calc(100% - 36px);padding:19px 22px}.home-section{padding:58px 0}.home-about-grid{gap:27px}.home-about-image-wrap{height:270px}.home-service-grid{grid-template-columns:1fr}.home-service-card>img{height:215px}.home-service-card-copy p{min-height:0}.home-advantage{grid-template-columns:37px 1fr;gap:12px;padding:20px 0}.home-area-list{grid-template-columns:1fr}.home-review-panel{padding:28px 24px}.home-cta{padding:52px 0}}
    @media(prefers-reduced-motion:reduce){.home-page *{scroll-behavior:auto!important;transition:none!important}}
  `}</style>;
}

export default function App() {
  const data = usePublicContent();
  return <><HomeStyles /><Header /><main><Routes>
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
  </Routes></main><Footer business={data.business} /><Chatbot /></>;
}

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
      {business.phone && <a href={`tel:${business.phone.replace(/[^\d+]/g, '')}`}>{business.phone}</a>}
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
      <div className="container home-hero-content"><span className="home-eyebrow">Plumbing help from {data.business.name}</span>
        <h1 id="home-title">Expert plumbing solutions you can trust.</h1>
        <p>Thoughtful plumbing service for your home, from everyday repairs to bigger projects.</p>
        <div className="home-hero-actions"><Link className="home-button home-button-yellow" to="/contact">Let’s get started <span aria-hidden="true">↗</span></Link><Link className="home-text-link" to="/services">Explore services <span aria-hidden="true">→</span></Link></div>
      </div>
      <div className="home-hero-note"><span className="home-note-mark" aria-hidden="true">LCP</span><span>Local plumbing support<br />for your next step.</span></div>
    </section>
    <section className="home-about home-section"><div className="container home-about-grid">
      <div className="home-about-image-wrap"><img src="/images/water-heaters-800x520.jpg" alt="Plumbing work for a home water system" /></div>
      <div className="home-about-copy"><span className="home-eyebrow">About us</span><h2>We’re more than plumbers—we’re your neighbors.</h2>
        <p>Plumbing problems can be stressful. We’re here to listen, understand what your home needs, and help you find a practical way forward.</p>
        <p className="home-about-location">Serving {data.business.city || 'the local community'} and surrounding areas.</p>
        <Link className="home-button home-button-yellow" to="/about">Get to know us <span aria-hidden="true">↗</span></Link></div>
    </div></section>
    <section className="home-services home-section"><div className="container"><SectionHeading eyebrow="What we do" title="Plumbing services for your home" copy="Explore a few of the ways we can help. Choose a service to learn more." />
      <ServiceCards services={services} /><div className="home-centered-link"><Link className="home-button home-button-navy" to="/services">View all services <span aria-hidden="true">→</span></Link></div>
    </div></section>
    <section className="home-why home-section"><div className="container home-why-layout"><div className="home-why-intro"><span className="home-eyebrow">Why choose us</span><h2>Good service starts with listening.</h2><p>Every home and plumbing problem is different. We aim to make the process clear, personal, and focused on what you need.</p><Link className="home-arrow-link" to="/about">More about us <span aria-hidden="true">→</span></Link></div>
      <div className="home-advantage-list">{advantages.map(([number, title, copy]) => <article className="home-advantage" key={number}><span>{number}</span><div><h3>{title}</h3><p>{copy}</p></div></article>)}</div></div></section>
    <section className="home-reviews home-section"><div className="container home-reviews-inner"><SectionHeading eyebrow="Customer feedback" title="Your experience matters" copy="We value every opportunity to help our neighbors. Check our Facebook page for updates and customer feedback." />
      <div className="home-review-panel"><span className="home-review-quote" aria-hidden="true">“</span><p>We’re building our online review collection. Have worked with us? We’d love to hear about your experience.</p>
        {data.business.facebookUrl ? <a className="home-button home-button-yellow" href={data.business.facebookUrl} target="_blank" rel="noreferrer">Visit us on Facebook <span aria-hidden="true">↗</span></a> : <Link className="home-button home-button-yellow" to="/reviews">Reviews & feedback <span aria-hidden="true">→</span></Link>}</div>
    </div></section>
    <section className="home-area home-section"><div className="container home-area-layout"><div><span className="home-eyebrow">Service area</span><h2>Proud to serve our local community.</h2><p>We serve these communities and nearby areas. Contact us to confirm service availability for your address.</p></div>
      <div className="home-area-list">{data.areas.map(area => <div key={area}><span aria-hidden="true">⌖</span>{area}</div>)}</div></div></section>
    <CallToAction business={data.business} title="Ready to take the next step?" copy="Tell us what’s going on and we’ll help you figure out where to start." />
  </div>;
}

function SectionHeading({ eyebrow, title, copy }) {
  return <div className="home-section-heading"><span className="home-eyebrow">{eyebrow}</span><h2>{title}</h2>{copy && <p>{copy}</p>}</div>;
}

function ServiceCards({ services }) {
  return <div className="home-service-grid">{services.map(service => <Link className="home-service-card" key={service.slug} to={`/services/${service.slug}`}>
    <img src={imageByService[service.slug] || '/images/drain-cleaning-800x520.jpg'} alt="" />
    <div className="home-service-card-copy"><span className="home-service-arrow" aria-hidden="true">↗</span><h3>{service.title}</h3><p>{service.short}</p><strong>Learn more <span aria-hidden="true">→</span></strong></div>
  </Link>)}</div>;
}

function InteriorHero({ kicker, title, copy, image = '/images/drain-cleaning-800x520.jpg', children }) {
  return <section className="interior-hero"><img src={image} alt="" /><div className="interior-hero-shade" /><div className="container interior-hero-content">
    <span className="home-eyebrow">{kicker}</span><h1>{title}</h1>{copy && <p>{copy}</p>}{children}</div></section>;
}

function SectionTitle({ kicker, title, copy, align = 'left' }) {
  return <div className={`interior-section-title align-${align}`}><span className="home-eyebrow">{kicker}</span><h2>{title}</h2>{copy && <p>{copy}</p>}</div>;
}

function CallToAction({ business, title = 'Let’s talk about your plumbing needs.', copy = 'Reach out to discuss your home or project. We’ll help you figure out a useful next step.' }) {
  return <section className="home-cta"><div className="container home-cta-inner"><div><span className="home-eyebrow">Here to help</span><h2>{title}</h2><p>{copy}</p></div>
    <div className="interior-cta-actions"><Link className="home-button home-button-yellow" to="/contact">Contact us <span aria-hidden="true">↗</span></Link>{business.phone && <a className="home-text-link" href={`tel:${business.phone.replace(/[^\d+]/g, '')}`}>Call {business.phone}</a>}</div></div></section>;
}

function Services({ data }) {
  const steps = [['01', 'Tell us what’s happening', 'Share the fixture, symptoms, and when the issue started.'], ['02', 'Explore the options', 'We’ll discuss what may help and answer your questions.'], ['03', 'Plan the next step', 'Confirm the details and timing before work begins.']];
  return <div className="home-page interior-page">
    <InteriorHero kicker="Services" title="The right help for your plumbing project." copy={`Explore plumbing services from ${data.business.name}. If you’re not sure where to start, get in touch and tell us what you’re seeing.`} image="/images/new-construction-plumbing-800x520.jpg"><Link className="home-button home-button-yellow" to="/contact">Discuss your project <span aria-hidden="true">↗</span></Link></InteriorHero>
    <section className="home-section interior-services-section"><div className="container"><SectionTitle kicker="How we can help" title="Services for your home" copy="Browse the service list and select a topic for more details." align="center" /><ServiceCards services={data.services} /></div></section>
    <section className="home-section interior-process"><div className="container"><SectionTitle kicker="A simple place to start" title="What happens next?" copy="A clear conversation helps us understand the problem and identify useful next steps." align="center" /><div className="interior-step-grid">{steps.map(([number, title, copy]) => <article className="interior-step-card" key={number}><span>{number}</span><h3>{title}</h3><p>{copy}</p></article>)}</div></div></section>
    <CallToAction business={data.business} />
  </div>;
}

function ServiceDetail({ data }) {
  const { slug } = useParams();
  const service = data.services.find(item => item.slug === slug);
  if (!service) return <PageIntro kicker="404" title="Service not found." />;
  const signs = service.signs?.length ? service.signs : ['A plumbing issue has started affecting your home', 'The same issue keeps returning', 'You would like advice about repair options'];
  const steps = service.steps?.length ? service.steps : ['Tell us what you have noticed and where it is happening.', 'Discuss the available options and any questions.', 'Agree on the scope and timing before work begins.'];
  return <div className="home-page interior-page">
    <InteriorHero kicker={service.eyebrow || 'Plumbing service'} title={service.title} copy={service.short} image={imageByService[slug]}><Link className="home-button home-button-yellow" to="/contact">Ask about this service <span aria-hidden="true">↗</span></Link></InteriorHero>
    <section className="home-section"><div className="container interior-detail-grid"><article className="interior-detail-copy"><span className="home-eyebrow">Service overview</span><h2>Understand the issue. Find a way forward.</h2><p className="interior-lead">{service.intro || `${service.short} Contact us to discuss the symptoms and options for your home.`}</p><p>Every home and situation is different. The right approach depends on what is happening, the condition of the plumbing, and the details of the project. We’ll talk through your concerns and help you understand the next step.</p><Link className="home-button home-button-navy" to="/contact">Talk with us <span aria-hidden="true">→</span></Link></article>
      <aside className="interior-detail-image"><img src={imageByService[slug]} alt={`${service.title} service`} /><div><strong>Have a question?</strong><p>Tell us what you’ve noticed and we can help you get started.</p><Link to="/contact">Contact us →</Link></div></aside></div></section>
    <section className="home-section interior-process"><div className="container interior-detail-grid"><div><SectionTitle kicker="When to reach out" title="What are you noticing?" /></div><ul className="interior-check-list">{signs.map(sign => <li key={sign}><span aria-hidden="true">✓</span>{sign}</li>)}</ul></div></section>
    <section className="home-section"><div className="container"><SectionTitle kicker="What to expect" title="A thoughtful process" copy="We’ll work through the details together." align="center" /><div className="interior-step-grid">{steps.map((step, index) => <article className="interior-step-card" key={`${step}-${index}`}><span>{String(index + 1).padStart(2, '0')}</span><p>{step}</p></article>)}</div></div></section>
    {service.faqs?.length > 0 && <section className="home-section interior-process"><div className="container"><SectionTitle kicker="Questions" title="A few helpful answers" align="center" /><div className="interior-faq-grid">{service.faqs.map(([question, answer]) => <article className="interior-faq" key={question}><h3>{question}</h3><p>{answer}</p></article>)}</div></div></section>}
    <CallToAction business={data.business} title={`Need help with ${service.title.toLowerCase()}?`} />
  </div>;
}

function About({ data }) {
  const values = [['Local and personal', 'We’re part of the community and believe good service starts with listening.'], ['Clear communication', 'We explain what we understand about the issue and talk through options in plain language.'], ['Focused on your home', 'Recommendations should fit your plumbing, your project, and the needs you share with us.']];
  return <div className="home-page interior-page"><InteriorHero kicker="About us" title="We’re more than plumbers—we’re your neighbors." copy={`${data.business.name} serves local homes and businesses.`} image="/images/water-heaters-800x520.jpg"><Link className="home-button home-button-yellow" to="/contact">Let’s talk <span aria-hidden="true">↗</span></Link></InteriorHero>
    <section className="home-section"><div className="container interior-story-grid"><div className="interior-story-image"><img src="/images/water-heaters-800x520.jpg" alt="Plumbing work in a residential setting" /></div><div className="interior-story-copy"><span className="home-eyebrow">Our approach</span><h2>Neighborly service, one project at a time.</h2><p className="interior-lead">Plumbing problems can disrupt your routine. We want every customer to feel heard, understand their options, and know what to expect next.</p><p>{data.business.note}</p><Link className="home-button home-button-navy" to="/services">Explore our services <span aria-hidden="true">→</span></Link></div></div></section>
    <section className="home-why home-section"><div className="container"><SectionTitle kicker="What matters to us" title="A service experience built around you" align="center" /><div className="interior-value-grid">{values.map(([title, copy], index) => <article className="interior-value-card" key={title}><span>{String(index + 1).padStart(2, '0')}</span><h3>{title}</h3><p>{copy}</p></article>)}</div></div></section>
    <CallToAction business={data.business} />
  </div>;
}

function Reviews({ data }) {
  const items = data.reviews?.length ? data.reviews : [{ label: 'What customers value', copy: 'Thoughtful communication, clear explanations, and dependable next steps.' }, { label: 'A helpful experience', copy: 'We want every customer to feel listened to and supported throughout their project.' }, { label: 'Share your feedback', copy: 'Your comments help neighbors learn about their local plumbing options.' }];
  return <div className="home-page interior-page"><InteriorHero kicker="Customer feedback" title="Your experience matters." copy="We appreciate the opportunity to help our neighbors." image="/images/drain-cleaning-800x520.jpg" />
    <section className="home-section interior-reviews-section"><div className="container"><SectionTitle kicker="From our community" title="Stories make a difference" align="center" /><div className="interior-review-grid">{items.map((review, index) => <article className="interior-review-card" key={`${review.label}-${index}`}><span className="interior-review-quote" aria-hidden="true">“</span><h3>{review.label === 'Sample panel' ? ['Clear communication', 'Friendly local service', 'A helpful next step'][index % 3] : review.label}</h3><p>{review.copy}</p><small>Sample content — replace with an approved review</small></article>)}</div><div className="interior-center-action">{data.business.facebookUrl && <a className="home-button home-button-navy" href={data.business.facebookUrl} target="_blank" rel="noreferrer">Visit us on Facebook <span aria-hidden="true">↗</span></a>}</div></div></section>
    <CallToAction business={data.business} title="Had a recent experience with us?" />
  </div>;
}

function News({ data }) {
  return <div className="home-page interior-page"><InteriorHero kicker="News & tips" title="Useful notes for your home." copy={`Browse practical plumbing tips, project guidance, and updates from ${data.business.name}.`} image="/images/new-construction-plumbing-800x520.jpg" />
    <section className="home-section interior-services-section"><div className="container"><SectionTitle kicker="Guides and updates" title="Explore the latest articles" align="center" /><div className="interior-article-grid">{data.posts.map(post => <Link className="interior-article-card" key={post.slug} to={`/news/${post.slug}`}><span className="interior-article-image"><img src="/images/drain-cleaning-800x520.jpg" alt="Lake Country Plumbing news" /></span><div><span className="home-eyebrow">{post.category}</span><h3>{post.title}</h3><p>{post.excerpt}</p><strong>Read article <span aria-hidden="true">→</span></strong></div></Link>)}</div></div></section><CallToAction business={data.business} title="Have a plumbing question?" />
  </div>;
}

function NewsArticle({ data }) {
  const { slug } = useParams();
  const post = data.posts.find(item => item.slug === slug);
  if (!post) return <PageIntro kicker="404" title="Article not found." />;
  const paragraphs = post.body?.length ? post.body : [post.excerpt, 'Every home is different, so use this information as a starting point and consider the details of your own plumbing system.', 'If the issue continues or you are unsure what to do, make a note of what you have observed and ask a qualified plumbing professional for advice.'];
  return <div className="home-page interior-page"><InteriorHero kicker={post.category || 'News & tips'} title={post.title} copy={post.excerpt} image="/images/drain-cleaning-800x520.jpg" />
    <section className="home-section"><div className="container interior-article-layout"><article className="interior-article-body"><span className="home-eyebrow">{post.date || 'Homeowner guide'}</span><p className="interior-lead">{post.excerpt}</p>{paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}</article><aside className="interior-article-aside"><h3>Need help at home?</h3><p>Talk with us about what you’ve noticed.</p><Link className="home-button home-button-yellow" to="/contact">Contact us <span aria-hidden="true">↗</span></Link></aside></div></section><CallToAction business={data.business} />
  </div>;
}

function ServiceArea({ data }) {
  const areas = data.areas?.length ? data.areas : ['Local neighborhoods', 'Nearby communities', 'Surrounding service areas'];
  return <div className="home-page interior-page"><InteriorHero kicker="Service area" title="Local plumbing service, close to home." copy={`${data.business.name} serves local communities and nearby areas.`} image="/images/sewer-line-replacement-800x520.jpg"><Link className="home-button home-button-yellow" to="/contact">Check availability <span aria-hidden="true">↗</span></Link></InteriorHero>
    <section className="home-section"><div className="container interior-area-layout"><div><SectionTitle kicker="Where we work" title="Serving our neighbors" /><div className="interior-area-list">{areas.map((area, index) => <div key={area}><span>{String(index + 1).padStart(2, '0')}</span><strong>{area}</strong><small>Service availability confirmed by request</small></div>)}</div></div><aside className="interior-area-card"><img src="/images/new-construction-plumbing-800x520.jpg" alt="Plumbing project in a residential community" /><div><span className="home-eyebrow">Not sure if you’re in range?</span><h3>Ask us about your address.</h3><p>Contact us to check service availability for your location.</p><Link className="home-arrow-link" to="/contact">Contact our team <span aria-hidden="true">→</span></Link></div></aside></div></section>
    <CallToAction business={data.business} title="Are we in your neighborhood?" />
  </div>;
}

function ContactLinks({ business }) {
  return <div className="interior-contact-links">{business.phone && <a href={`tel:${business.phone.replace(/[^\d+]/g, '')}`}><span>Call</span><strong>{business.phone}</strong></a>}{business.email && <a href={`mailto:${business.email}`}><span>Email</span><strong>{business.email}</strong></a>}<div><span>Location</span><strong>{business.address}</strong></div>{business.mapUrl && <a href={business.mapUrl} target="_blank" rel="noreferrer"><span>Find us</span><strong>Open Google Maps ↗</strong></a>}</div>;
}

function Contact({ business }) {
  return <div className="home-page interior-page"><InteriorHero kicker="Contact" title="Let’s talk about your plumbing needs." copy={`Reach out to ${business.name} about a repair, a question, or a home project.`} image="/images/drain-cleaning-800x520.jpg" />
    <section className="home-section"><div className="container interior-contact-layout"><div className="interior-contact-copy"><span className="home-eyebrow">Get in touch</span><h2>Tell us what’s going on.</h2><p>Share a few details about your plumbing concern or project.</p><ContactLinks business={business} /></div></div></section>
    <CallToAction business={business} title="We’re ready to listen." />
  </div>;
}

export default function App() {
  const data = usePublicContent();
  return <><Header /><main><Routes>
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
  </Routes></main><Footer business={data.business} /></>;
}

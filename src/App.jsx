import { useEffect, useRef, useState } from 'react';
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
  if (!service) return <div className="home-page interior-page"><InteriorHero kicker="Not found" title="Service not found." copy="The service page you requested isn’t available." /><section className="home-section"><div className="container"><Link className="home-button home-button-navy" to="/services">Browse services</Link></div></section></div>;
  const signs = service.signs?.length ? service.signs : ['A plumbing issue has started affecting your home', 'The same issue keeps returning', 'You would like advice about repair options'];
  const steps = service.steps?.length ? service.steps : ['Tell us what you have noticed and where it is happening.', 'Discuss the available options and any questions.', 'Agree on the scope and timing before work begins.'];
  return <div className="home-page interior-page">
    <InteriorHero kicker={service.eyebrow || 'Plumbing service'} title={service.title} copy={service.short} image={imageByService[slug]}><Link className="home-button home-button-yellow" to="/contact">Ask about this service <span aria-hidden="true">↗</span></Link></InteriorHero>
    <section className="home-section"><div className="container interior-detail-grid"><article className="interior-detail-copy"><span className="home-eyebrow">Service overview</span><h2>Understand the issue. Find a way forward.</h2><p className="interior-lead">{service.intro || `${service.short} Contact us to discuss the symptoms and options for your home.`}</p><p>Every home and situation is different. The right approach depends on what is happening, the condition of the plumbing, and the details of the project. We’ll talk through your concerns and help you understand the next step.</p><Link className="home-button home-button-navy" to="/contact">Talk with us <span aria-hidden="true">→</span></Link></article>
      <aside className="interior-detail-image"><img src={imageByService[slug]} alt={`${service.title} service`} /><div><strong>Have a question?</strong><p>Tell us what you’ve noticed and we can help you get started.</p><Link to="/contact">Contact us →</Link></div></aside></div></section>
    <section className="home-section interior-process"><div className="container interior-detail-grid"><div><SectionTitle kicker="When to reach out" title="What are you noticing?" copy="These common signs can help you describe the problem when you contact us." /></div><ul className="interior-check-list">{signs.map(sign => <li key={sign}><span aria-hidden="true">✓</span>{sign}</li>)}</ul></div></section>
    <section className="home-section"><div className="container"><SectionTitle kicker="What to expect" title="A thoughtful process" copy="We’ll work through the details together, from the first conversation to agreeing on next steps." align="center" /><div className="interior-step-grid">{steps.map((step, index) => <article className="interior-step-card" key={`${step}-${index}`}><span>{String(index + 1).padStart(2, '0')}</span><p>{step}</p></article>)}</div></div></section>
    {service.faqs?.length > 0 && <section className="home-section interior-process"><div className="container"><SectionTitle kicker="Questions" title="A few helpful answers" copy="Still have a question? Contact us and we’ll talk through your situation." align="center" /><div className="interior-faq-grid">{service.faqs.map(([question, answer]) => <article className="interior-faq" key={question}><h3>{question}</h3><p>{answer}</p></article>)}</div></div></section>}
    <CallToAction business={data.business} title={`Need help with ${service.title.toLowerCase()}?`} />
  </div>;
}

function About({ data }) {
  const values = [['Local and personal', 'We’re part of the community and believe good service starts with listening.'], ['Clear communication', 'We explain what we understand about the issue and talk through options in plain language.'], ['Focused on your home', 'Recommendations should fit your plumbing, your project, and the needs you share with us.']];
  return <div className="home-page interior-page">
    <InteriorHero kicker="About us" title="We’re more than plumbers—we’re your neighbors." copy={`${data.business.name} serves local homes and businesses. Get to know how we approach plumbing questions and projects.`} image="/images/water-heaters-800x520.jpg"><Link className="home-button home-button-yellow" to="/contact">Let’s talk <span aria-hidden="true">↗</span></Link></InteriorHero>
    <section className="home-section"><div className="container interior-story-grid"><div className="interior-story-image"><img src="/images/water-heaters-800x520.jpg" alt="Plumbing work in a residential setting" /></div><div className="interior-story-copy"><span className="home-eyebrow">Our approach</span><h2>Neighborly service, one project at a time.</h2><p className="interior-lead">Plumbing problems can disrupt your routine. We want every customer to feel heard, understand their options, and know what to expect next.</p><p>{data.business.note || 'Our team works with homeowners to understand their plumbing needs and plan a practical path forward.'}</p><p>From a recurring drain concern to a larger home project, we start by learning what matters to you and your property.</p><Link className="home-button home-button-navy" to="/services">Explore our services <span aria-hidden="true">→</span></Link></div></div></section>
    <section className="home-why home-section"><div className="container"><SectionTitle kicker="What matters to us" title="A service experience built around you" copy="Simple principles guide how we approach each conversation and project." align="center" /><div className="interior-value-grid">{values.map(([title, copy], index) => <article className="interior-value-card" key={title}><span>{String(index + 1).padStart(2, '0')}</span><h3>{title}</h3><p>{copy}</p></article>)}</div></div></section>
    <section className="home-section"><div className="container"><SectionTitle kicker="Getting started" title="Let’s make the next step clear" copy="Share a few details about your project. We’ll start with a conversation and help you understand what comes next." align="center" /><div className="interior-center-action"><Link className="home-button home-button-navy" to="/contact">Get in touch <span aria-hidden="true">↗</span></Link></div></div></section>
    <CallToAction business={data.business} />
  </div>;
}

function Reviews({ data }) {
  const items = data.reviews?.length ? data.reviews : [
    { label: 'What customers value', copy: 'Thoughtful communication, clear explanations, and dependable next steps.' },
    { label: 'A helpful experience', copy: 'We want every customer to feel listened to and supported throughout their project.' },
    { label: 'Share your feedback', copy: 'Your comments help neighbors learn about their local plumbing options.' },
  ];
  return <div className="home-page interior-page">
    <InteriorHero kicker="Customer feedback" title="Your experience matters." copy="We appreciate the opportunity to help our neighbors. This page is ready for verified customer feedback when it’s available." image="/images/drain-cleaning-800x520.jpg" />
    <section className="home-section interior-reviews-section"><div className="container"><SectionTitle kicker="From our community" title="Stories make a difference" copy="These sample panels are placeholders for owner-approved customer feedback. No sample quote is presented as an actual testimonial." align="center" />
      <div className="interior-review-grid">{items.map((review, index) => <article className="interior-review-card" key={`${review.label}-${index}`}><span className="interior-review-quote" aria-hidden="true">“</span><h3>{review.label === 'Sample panel' ? ['Clear communication', 'Friendly local service', 'A helpful next step'][index % 3] : review.label}</h3><p>{review.copy}</p><small>Sample content — replace with an approved review</small></article>)}</div>
      <div className="interior-center-action">{data.business.facebookUrl && <a className="home-button home-button-navy" href={data.business.facebookUrl} target="_blank" rel="noreferrer">Visit us on Facebook <span aria-hidden="true">↗</span></a>}</div>
    </div></section>
    <CallToAction business={data.business} title="Had a recent experience with us?" copy="We’d be glad to hear your feedback and learn how we can serve you better." />
  </div>;
}

function News({ data }) {
  return <div className="home-page interior-page">
    <InteriorHero kicker="News & tips" title="Useful notes for your home." copy={`Browse practical plumbing tips, project guidance, and updates from ${data.business.name}.`} image="/images/new-construction-plumbing-800x520.jpg" />
    <section className="home-section interior-services-section"><div className="container"><SectionTitle kicker="Guides and updates" title="Explore the latest articles" copy="Helpful starting points for common questions around the home." align="center" />
      <div className="interior-article-grid">{data.posts.map(post => <Link className="interior-article-card" key={post.slug} to={`/news/${post.slug}`}><span className="interior-article-image"><img src={imageByService[post.category?.toLowerCase().includes('water') ? 'water-heaters' : post.category?.toLowerCase().includes('sewer') ? 'sewer-line-replacement' : 'drain-cleaning']} alt="" /></span><div><span className="home-eyebrow">{post.category}</span><h3>{post.title}</h3><p>{post.excerpt}</p><strong>Read article <span aria-hidden="true">→</span></strong></div></Link>)}</div>
    </div></section><CallToAction business={data.business} title="Have a plumbing question?" copy="Our guides are a starting point. Contact us to discuss the needs of your home." />
  </div>;
}

function NewsArticle({ data }) {
  const { slug } = useParams();
  const post = data.posts.find(item => item.slug === slug);
  if (!post) return <div className="home-page interior-page"><InteriorHero kicker="News & tips" title="Article not found." copy="This article may have moved or is not available." /><section className="home-section"><div className="container"><Link className="home-button home-button-navy" to="/news">Back to articles</Link></div></section></div>;
  const paragraphs = post.body?.length ? post.body : [post.excerpt, 'Every home is different, so use this information as a starting point and consider the details of your own plumbing system.', 'If the issue continues or you are unsure what to do, make a note of what you have observed and ask a qualified plumbing professional for advice.'];
  return <div className="home-page interior-page">
    <InteriorHero kicker={post.category || 'News & tips'} title={post.title} copy={post.excerpt} image={imageByService[post.category?.toLowerCase().includes('water') ? 'water-heaters' : post.category?.toLowerCase().includes('sewer') ? 'sewer-line-replacement' : 'drain-cleaning']} />
    <section className="home-section"><div className="container interior-article-layout"><article className="interior-article-body"><span className="home-eyebrow">{post.date || 'Homeowner guide'}</span><p className="interior-lead">{post.excerpt}</p>{paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}<div className="interior-article-note"><strong>A helpful reminder</strong><p>For urgent water issues, prioritize safety and contact a professional when needed. This article is general information, not a diagnosis of a specific plumbing system.</p></div><Link className="home-arrow-link" to="/news">← Back to all articles</Link></article>
      <aside className="interior-article-aside"><h3>Need help at home?</h3><p>Talk with us about what you’ve noticed and the next step for your plumbing project.</p><Link className="home-button home-button-yellow" to="/contact">Contact us <span aria-hidden="true">↗</span></Link></aside></div></section>
    <CallToAction business={data.business} />
  </div>;
}

function ServiceArea({ data }) {
  const areas = data.areas?.length ? data.areas : ['Local neighborhoods', 'Nearby communities', 'Surrounding service areas'];
  return <div className="home-page interior-page">
    <InteriorHero kicker="Service area" title="Local plumbing service, close to home." copy={`${data.business.name} serves local communities and nearby areas. Reach out to confirm service availability for your address.`} image="/images/sewer-line-replacement-800x520.jpg"><Link className="home-button home-button-yellow" to="/contact">Check availability <span aria-hidden="true">↗</span></Link></InteriorHero>
    <section className="home-section"><div className="container interior-area-layout"><div><SectionTitle kicker="Where we work" title="Serving our neighbors" copy="Our listed service communities include the following. Contact us if your location is nearby and you would like to check availability." /><div className="interior-area-list">{areas.map((area, index) => <div key={area}><span>{String(index + 1).padStart(2, '0')}</span><strong>{area}</strong><small>Service availability confirmed by request</small></div>)}</div></div>
      <aside className="interior-area-card"><img src="/images/new-construction-plumbing-800x520.jpg" alt="Plumbing project in a residential community" /><div><span className="home-eyebrow">Not sure if you’re in range?</span><h3>Ask us about your address.</h3><p>Service availability can vary by location and project. We’ll help you find out whether we can assist.</p><Link className="home-arrow-link" to="/contact">Contact our team <span aria-hidden="true">→</span></Link></div></aside></div></section>
    <section className="home-why home-section"><div className="container home-why-layout"><div className="home-why-intro"><span className="home-eyebrow">Local support</span><h2>Plumbing help for the places we call home.</h2><p>Whether you have a repair question or a larger project in mind, start with a quick conversation about your location and needs.</p></div><div className="home-area-highlights"><div><strong>{areas.length}</strong><span>listed service areas</span></div><div><strong>Local</strong><span>service availability by request</span></div></div></div></section>
    <CallToAction business={data.business} title="Are we in your neighborhood?" copy="Get in touch with your location and a few details about your project." />
  </div>;
}

function ContactLinks({ business }) {
  return <div className="interior-contact-links">
    {business.phone && <a href={`tel:${business.phone.replace(/[^\d+]/g, '')}`}><span>Call</span><strong>{business.phone}</strong></a>}
    {business.email && <a href={`mailto:${business.email}`}><span>Email</span><strong>{business.email}</strong></a>}
    {business.address && <div><span>Location</span><strong>{business.address}</strong></div>}
    {business.mapUrl && <a href={business.mapUrl} target="_blank" rel="noreferrer"><span>Find us</span><strong>Open Google Maps ↗</strong></a>}
  </div>;
}

function Contact({ business }) {
  const [sent, setSent] = useState(false);
  return <div className="home-page interior-page">
    <InteriorHero kicker="Contact" title="Let’s talk about your plumbing needs." copy={`Reach out to ${business.name} about a repair, a question, or a home project. We’ll help you figure out where to start.`} image="/images/drain-cleaning-800x520.jpg" />
    <section className="home-section"><div className="container interior-contact-layout"><div className="interior-contact-copy"><span className="home-eyebrow">Get in touch</span><h2>Tell us what’s going on.</h2><p>Share a few details about your plumbing concern or project. The more you can tell us, the easier it is to start the conversation.</p><ContactLinks business={business} /><div className="interior-contact-note"><strong>Prefer social media?</strong><p>Follow Lake Country Plumbing for company updates and information.</p>{business.facebookUrl && <a href={business.facebookUrl} target="_blank" rel="noreferrer">Visit our Facebook page ↗</a>}</div></div>
      <form className="interior-contact-form" onSubmit={event => { event.preventDefault(); setSent(true); }}><span className="home-eyebrow">Send an inquiry</span><h3>How can we help?</h3>
        <label>Name<input name="name" autoComplete="name" placeholder="Your name" required /></label><label>Email<input name="email" type="email" autoComplete="email" placeholder="you@example.com" required /></label><label>Phone <span className="interior-optional">(optional)</span><input name="phone" type="tel" autoComplete="tel" placeholder="Your phone number" /></label><label>Project details<textarea name="message" placeholder="Tell us a little about what you’re experiencing" rows="5" required /></label>
        <button className="home-button home-button-navy" type="submit">Send inquiry <span aria-hidden="true">→</span></button>{sent && <p className="interior-form-status" role="status">Thanks for reaching out. This preview does not send or store submissions; please contact us directly using the details shown.</p>}
      </form></div></section>
    <CallToAction business={business} title="We’re ready to listen." copy="Call or email us directly if you’d prefer to start with a quick conversation." />
  </div>;
}

function Chatbot() {
  const [open, setOpen] = useState(false);
  const [position, setPosition] = useState(null);
  const drag = useRef(null);
  const suppressClick = useRef(false);

  const clampPosition = (left, top, width, height) => ({
    left: Math.max(12, Math.min(left, window.innerWidth - width - 12)),
    top: Math.max(12, Math.min(top, window.innerHeight - height - 12)),
  });

  useEffect(() => {
    const keepOnScreen = () => {
      setPosition(current => {
        if (!current) return current;
        const el = document.querySelector('.chatbot');
        if (!el) return null;
        const bounds = el.getBoundingClientRect();
        return clampPosition(current.left, current.top, bounds.width, bounds.height);
      });
    };
    window.addEventListener('resize', keepOnScreen);
    return () => window.removeEventListener('resize', keepOnScreen);
  }, []);

  const onPointerDown = event => {
    if (event.button !== undefined && event.button !== 0) return;
    const bounds = event.currentTarget.closest('.chatbot').getBoundingClientRect();
    drag.current = { pointerId: event.pointerId, startX: event.clientX, startY: event.clientY, left: bounds.left, top: bounds.top, moved: false };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const onPointerMove = event => {
    const activeDrag = drag.current;
    if (!activeDrag || activeDrag.pointerId !== event.pointerId) return;
    const dx = event.clientX - activeDrag.startX;
    const dy = event.clientY - activeDrag.startY;
    if (!activeDrag.moved && Math.hypot(dx, dy) < 5) return;
    activeDrag.moved = true;
    suppressClick.current = true;
    const bounds = event.currentTarget.closest('.chatbot').getBoundingClientRect();
    setPosition(clampPosition(activeDrag.left + dx, activeDrag.top + dy, bounds.width, bounds.height));
    event.preventDefault();
  };

  const finishDrag = event => {
    if (drag.current?.pointerId === event.pointerId) drag.current = null;
  };

  const handleClick = () => {
    if (suppressClick.current) {
      suppressClick.current = false;
      return;
    }
    setOpen(value => !value);
  };

  return <aside className={`chatbot${drag.current?.moved ? ' is-dragging' : ''}`} style={position ? { left: position.left, top: position.top, right: 'auto', bottom: 'auto' } : undefined}>
    <button className="chat-toggle" type="button" aria-label={open ? 'Close chat' : 'Open chat'} aria-expanded={open} title="Drag to move chat; click to open" onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={finishDrag} onPointerCancel={finishDrag} onClick={handleClick}>Chat</button>
    {open && <div className="chat-panel"><strong>Lake Country Plumbing</strong><p>This chat preview does not send messages. Please use the contact page.</p><Link to="/contact">Contact us</Link></div>}
  </aside>;
}

function SiteStyles() {
  return <style>{`
    :root{font-family:Arial,sans-serif;color:#14264a;background:#fff;--navy:#122957;--navy-deep:#0c1f31;--copper:#ffd73f;--paper:#fff}*{box-sizing:border-box}html{scroll-behavior:smooth}body{margin:0;min-width:320px;background:#fff}a{color:inherit}button,input,textarea{font:inherit}.container{width:min(1200px,calc(100% - 64px));margin-inline:auto}.topbar{background:#0b1c2a;color:#fff;text-align:center;padding:9px;font-size:13px}.header{position:sticky;top:0;background:#fff;border-bottom:1px solid #e4e8ef;z-index:5}.header-inner{min-height:82px;display:flex;align-items:center;justify-content:space-between;gap:20px}.brand img{width:205px;max-height:68px;object-fit:contain}.main-nav{display:flex;align-items:center;gap:22px}.main-nav a{text-decoration:none;font-size:14px;font-weight:700}.main-nav a.active{color:#c28d00}.menu-button{display:none}.footer{background:#0b1c2a;color:#fff;padding:38px 0}.footer-grid{display:flex;gap:26px;align-items:center;justify-content:space-between;flex-wrap:wrap}.footer-grid nav{display:flex;gap:14px;flex-wrap:wrap}.footer-grid nav a,.footer-contact a{color:inherit}.footer-contact{display:grid;gap:8px}.home-page{--home-navy:#122957;--home-blue:#1a376c;--home-yellow:#ffd73f;--home-ink:#14264a;--home-muted:#667085;color:var(--home-ink)}.home-page .container{width:min(1200px,calc(100% - 64px));margin-inline:auto}.home-eyebrow{display:inline-block;margin-bottom:16px;color:#667da8;font-size:12px;font-weight:800;letter-spacing:.13em;text-transform:uppercase}.home-hero{position:relative;min-height:610px;display:flex;align-items:center;overflow:hidden;background:var(--home-navy);color:#fff}.home-hero-image,.home-hero-shade{position:absolute;inset:0;width:100%;height:100%}.home-hero-image{object-fit:cover;object-position:center 42%}.home-hero-shade{background:linear-gradient(90deg,rgba(9,24,57,.92),rgba(13,34,76,.78) 46%,rgba(13,34,76,.2))}.home-hero-content{position:relative;z-index:1;padding-block:100px 145px}.home-hero .home-eyebrow,.home-why .home-eyebrow,.home-cta .home-eyebrow{color:#b4c2df}.home-hero h1{max-width:680px;margin:0;font-size:clamp(44px,6.2vw,78px);line-height:1.04;letter-spacing:-.045em;text-transform:uppercase}.home-hero-content>p{max-width:510px;margin:22px 0 30px;color:#e3e8f4;font-size:18px;line-height:1.65}.home-hero-actions{display:flex;align-items:center;gap:26px;flex-wrap:wrap}.home-button{display:inline-flex;align-items:center;justify-content:center;gap:15px;min-height:48px;padding:12px 19px;border:0;border-radius:4px;font-size:13px;font-weight:800;text-decoration:none;transition:transform .2s,background .2s;cursor:pointer}.home-button:hover{transform:translateY(-2px)}.home-button-yellow{background:var(--home-yellow);color:#17284d}.home-button-navy{background:var(--home-navy);color:#fff}.home-text-link,.home-arrow-link{color:#fff;font-size:14px;font-weight:700}.home-hero-note{position:absolute;z-index:2;right:max(32px,calc((100vw - 1200px)/2));bottom:0;display:flex;align-items:center;gap:17px;width:min(410px,44%);padding:25px 30px;background:var(--home-navy);color:#fff;font-size:13px;line-height:1.5}.home-note-mark{display:grid;place-items:center;width:45px;height:45px;border:1px solid #ffffff59;border-radius:50%;font-size:11px;font-weight:800}.home-section{padding:94px 0}.home-about-grid{display:grid;grid-template-columns:1fr 1fr;gap:72px;align-items:center}.home-about-image-wrap{height:430px;overflow:hidden;border-radius:5px;background:#e8edf4}.home-about-image-wrap img{width:100%;height:100%;object-fit:cover}.home-about-copy h2,.home-why-intro h2,.home-area h2{margin:0 0 18px;font-size:clamp(30px,3.8vw,48px);line-height:1.12;letter-spacing:-.035em;text-transform:uppercase}.home-about-copy p,.home-why-intro p,.home-area-layout>div:first-child p{color:var(--home-muted);font-size:15px;line-height:1.8}.home-about-copy .home-button{margin-top:12px}.home-services,.interior-process,.interior-services-section,.interior-reviews-section{background:#f4f6fa}.home-section-heading{max-width:680px;margin:0 auto 42px;text-align:center}.home-section-heading h2{margin:0 0 13px;font-size:clamp(30px,3.6vw,44px);line-height:1.12;letter-spacing:-.035em;text-transform:uppercase}.home-section-heading>p{margin:0;color:var(--home-muted);line-height:1.7}.home-service-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:22px}.home-service-card{overflow:hidden;background:#fff;border:1px solid #e8ebf1;border-radius:5px;color:inherit;text-decoration:none;transition:transform .2s,box-shadow .2s}.home-service-card:hover{transform:translateY(-4px);box-shadow:0 15px 32px #14264a16}.home-service-card>img{width:100%;height:220px;object-fit:cover}.home-service-card-copy{position:relative;padding:23px}.home-service-card-copy h3{margin:0 35px 9px 0;font-size:21px}.home-service-card-copy p{min-height:48px;margin:0 0 18px;color:var(--home-muted);font-size:14px;line-height:1.6}.home-service-card-copy strong{font-size:13px}.home-service-arrow{position:absolute;right:20px;top:20px;display:grid;place-items:center;width:31px;height:31px;border-radius:50%;background:#eef1f7;color:var(--home-navy)}.home-centered-link,.interior-center-action{text-align:center;margin-top:34px}.home-why{background:var(--home-navy);color:#fff}.home-why-layout{display:grid;grid-template-columns:.9fr 1.1fr;gap:90px;align-items:center}.home-why-intro h2{max-width:470px}.home-why-intro p{max-width:460px;color:#d0d8e8}.home-arrow-link{display:inline-block;margin-top:15px;color:var(--home-navy);font-weight:800}.home-why .home-arrow-link{color:#fff}.home-advantage{display:grid;grid-template-columns:55px 1fr;gap:20px;padding:24px 0;border-bottom:1px solid #ffffff2a}.home-advantage:first-child{border-top:1px solid #ffffff2a}.home-advantage>span{color:var(--home-yellow);font-size:13px;font-weight:800}.home-advantage h3{margin:0 0 7px;font-size:19px}.home-advantage p{margin:0;color:#d0d8e8;font-size:14px;line-height:1.65}.home-reviews{background:#f4f6fa}.home-reviews-inner{display:grid;grid-template-columns:1fr .9fr;gap:60px;align-items:center}.home-reviews .home-section-heading{text-align:left;margin:0}.home-review-panel{position:relative;padding:35px 38px;background:#fff;border-radius:5px;box-shadow:0 12px 40px #14264a0d}.home-review-quote{color:#e0bb25;font-family:Georgia,serif;font-size:66px;line-height:.8}.home-review-panel p{margin:13px 0 23px;color:#475467;font-size:16px;line-height:1.7}.home-area-layout{display:grid;grid-template-columns:1fr 1fr;gap:70px;align-items:center}.home-area-list{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}.home-area-list>div{display:flex;align-items:center;gap:12px;padding:18px;background:#f4f6fa;border-radius:4px;font-weight:700}.home-area-list span{color:#8798bd;font-size:21px}.home-cta{padding:68px 0;background:var(--home-navy);color:#fff}.home-cta-inner{display:flex;justify-content:space-between;align-items:center;gap:30px}.home-cta h2{margin:0 0 9px;font-size:clamp(30px,4vw,46px);line-height:1.12;text-transform:uppercase}.home-cta p{margin:0;color:#d0d8e8;line-height:1.7}.home-cta .home-button{flex-shrink:0}
    .interior-page{color:var(--home-ink)}.interior-page .interior-hero{position:relative;min-height:480px;display:flex;align-items:center;overflow:hidden;background:var(--home-navy);color:#fff}.interior-hero>img,.interior-hero-shade{position:absolute;inset:0;width:100%;height:100%}.interior-hero>img{object-fit:cover;object-position:center 45%}.interior-hero-shade{background:linear-gradient(90deg,rgba(9,24,57,.93),rgba(13,34,76,.78) 52%,rgba(13,34,76,.35))}.interior-hero-content{position:relative;z-index:1;padding-block:80px}.interior-hero h1{max-width:820px;margin:0;font-size:clamp(40px,6vw,70px);line-height:1.04;letter-spacing:-.045em;text-transform:uppercase}.interior-hero-content>p{max-width:650px;margin:20px 0 26px;color:#e1e7f2;font-size:17px;line-height:1.7}.interior-hero .home-eyebrow{color:#c2cfea}.interior-section-title{max-width:690px;margin-bottom:38px}.interior-section-title h2{margin:0 0 13px;font-size:clamp(30px,3.6vw,44px);line-height:1.12;letter-spacing:-.035em;text-transform:uppercase}.interior-section-title p{margin:0;color:var(--home-muted);font-size:15px;line-height:1.75}.interior-section-title.align-center{text-align:center;margin-inline:auto}.interior-step-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px}.interior-step-card{min-height:180px;padding:27px;background:#fff;border:1px solid #e3e8f0;border-radius:5px}.interior-step-card>span,.interior-value-card>span{display:inline-grid;place-items:center;width:42px;height:42px;margin-bottom:20px;border-radius:50%;background:#edf1f8;color:var(--home-navy);font-size:12px;font-weight:800}.interior-step-card h3{margin:0 0 10px;font-size:19px}.interior-step-card p{margin:0;color:var(--home-muted);font-size:14px;line-height:1.7}.interior-detail-grid,.interior-story-grid{display:grid;grid-template-columns:1.05fr .95fr;gap:68px;align-items:center}.interior-detail-copy h2,.interior-story-copy h2,.interior-contact-copy h2{margin:0 0 18px;font-size:clamp(30px,3.5vw,44px);line-height:1.12;text-transform:uppercase}.interior-detail-copy p,.interior-story-copy p,.interior-contact-copy>p{color:var(--home-muted);font-size:15px;line-height:1.8}.interior-lead{font-size:19px!important;color:#37445e!important}.interior-detail-image{overflow:hidden;background:#f4f6fa;border-radius:5px}.interior-detail-image>img,.interior-story-image img{display:block;width:100%;height:330px;object-fit:cover}.interior-detail-image>div{padding:24px}.interior-detail-image p,.interior-detail-image a{font-size:14px;line-height:1.6}.interior-detail-image p{color:var(--home-muted)}.interior-detail-image a{font-weight:800}.interior-check-list{display:grid;gap:14px;margin:0;padding:0;list-style:none}.interior-check-list li{display:flex;align-items:flex-start;gap:13px;padding:17px 18px;background:#fff;border:1px solid #e4e9f1;border-radius:4px;font-size:15px;line-height:1.55}.interior-check-list li span{color:#8f7411;font-weight:900}.interior-faq-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px}.interior-faq{padding:23px;background:#fff;border:1px solid #e3e8f0;border-radius:5px}.interior-faq h3{margin:0 0 10px;font-size:17px}.interior-faq p{margin:0;color:var(--home-muted);font-size:14px;line-height:1.7}.interior-story-image{overflow:hidden;border-radius:5px}.interior-value-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px}.interior-value-card{padding:28px;background:#ffffff12;border:1px solid #ffffff2c;border-radius:5px}.interior-value-card>span{background:#ffffff18;color:var(--home-yellow)}.interior-value-card h3{margin:0 0 10px;font-size:20px}.interior-value-card p{margin:0;color:#d0d8e8;font-size:14px;line-height:1.7}.interior-center-action{margin-top:30px}.interior-review-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px}.interior-review-card{padding:27px;background:#fff;border:1px solid #e5e9f0;border-radius:5px;box-shadow:0 10px 24px #14264a0a}.interior-review-quote{color:#d8b526;font-family:Georgia,serif;font-size:50px;line-height:.8}.interior-review-card h3{font-size:19px}.interior-review-card p{min-height:66px;color:var(--home-muted);font-size:14px;line-height:1.7}.interior-review-card small{color:#8791a3;font-size:11px}.interior-article-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:21px}.interior-article-card{overflow:hidden;background:#fff;border:1px solid #e5e9f0;border-radius:5px;text-decoration:none;transition:transform .2s,box-shadow .2s}.interior-article-card:hover{transform:translateY(-4px);box-shadow:0 15px 30px #14264a16}.interior-article-image{display:block;height:200px;overflow:hidden}.interior-article-image img{width:100%;height:100%;object-fit:cover}.interior-article-card>div{padding:22px}.interior-article-card .home-eyebrow{margin-bottom:8px}.interior-article-card h3{margin:0 0 10px;font-size:20px;line-height:1.25}.interior-article-card p{min-height:66px;color:var(--home-muted);font-size:14px;line-height:1.65}.interior-article-card strong{font-size:13px}.interior-article-layout{display:grid;grid-template-columns:minmax(0,1fr) 300px;gap:60px;align-items:start}.interior-article-body{max-width:780px}.interior-article-body>p{color:#475467;font-size:16px;line-height:1.85}.interior-article-body .interior-lead{font-size:20px!important}.interior-article-note{margin:28px 0;padding:22px 24px;border-left:4px solid var(--home-yellow);background:#f4f6fa}.interior-article-note p{margin-bottom:0;color:var(--home-muted);font-size:14px;line-height:1.7}.interior-article-aside{position:sticky;top:110px;padding:25px;background:var(--home-navy);color:#fff;border-radius:5px}.interior-article-aside h3{font-size:21px}.interior-article-aside p{color:#d0d8e8;font-size:14px;line-height:1.7}.interior-area-layout{display:grid;grid-template-columns:1fr .85fr;gap:65px;align-items:center}.interior-area-list{display:grid;gap:11px;margin-top:27px}.interior-area-list>div{display:grid;grid-template-columns:45px 1fr;align-items:center;padding:16px 18px;background:#f4f6fa;border-radius:4px}.interior-area-list>div>span{grid-row:span 2;color:#8f7411;font-size:12px;font-weight:800}.interior-area-list small{margin-top:4px;color:var(--home-muted)}.interior-area-card{overflow:hidden;background:#f4f6fa;border-radius:5px}.interior-area-card img{width:100%;height:240px;object-fit:cover}.interior-area-card>div{padding:25px}.interior-area-card h3{margin:0 0 10px;font-size:24px}.interior-area-card p{color:var(--home-muted);font-size:14px;line-height:1.7}.home-area-highlights{display:grid;grid-template-columns:1fr 1fr;gap:18px}.home-area-highlights>div{display:grid;gap:6px;padding:22px;background:#ffffff14;border:1px solid #ffffff2a;border-radius:5px}.home-area-highlights strong{color:var(--home-yellow);font-size:26px}.home-area-highlights span{color:#d0d8e8;font-size:13px}.interior-contact-layout{display:grid;grid-template-columns:.9fr 1.1fr;gap:75px;align-items:start}.interior-contact-links{display:grid;gap:11px;margin:28px 0}.interior-contact-links>a,.interior-contact-links>div{display:grid;gap:6px;padding:16px 18px;background:#f4f6fa;border-radius:4px;text-decoration:none}.interior-contact-links span{color:#77839a;font-size:11px;font-weight:800;letter-spacing:.08em;text-transform:uppercase}.interior-contact-links strong{font-size:15px;overflow-wrap:anywhere}.interior-contact-note{margin-top:27px;padding:21px;background:#f4f6fa;border-radius:5px}.interior-contact-note p{color:var(--home-muted);font-size:14px;line-height:1.65}.interior-contact-note>a{font-weight:800;font-size:14px}.interior-contact-form{display:grid;gap:16px;padding:32px;background:#f4f6fa;border-radius:6px}.interior-contact-form .home-eyebrow{margin-bottom:-10px}.interior-contact-form h3{margin:0 0 4px;font-size:26px}.interior-contact-form label{display:grid;gap:8px;font-size:13px;font-weight:700}.interior-contact-form input,.interior-contact-form textarea{width:100%;padding:13px 14px;border:1px solid #d6dce7;border-radius:4px;background:#fff;color:var(--home-ink);font-size:14px}.interior-contact-form input:focus,.interior-contact-form textarea:focus{outline:2px solid #93a6d0;outline-offset:1px}.interior-contact-form textarea{resize:vertical}.interior-optional{color:#8992a2;font-weight:400}.interior-form-status{margin:0;padding:12px;background:#e6f4ea;color:#285d37;font-size:13px;line-height:1.6}.interior-cta-actions{display:flex;align-items:center;gap:20px;flex-wrap:wrap}
    @media(max-width:800px){.main-nav{gap:13px}.main-nav a{font-size:12px}.home-page .container,.container{width:min(100% - 40px,680px)}.home-hero,.interior-page .interior-hero{min-height:550px}.home-hero-content{padding-block:85px 155px}.home-hero-note{right:20px;width:min(360px,75%)}.home-section{padding:70px 0}.home-about-grid,.home-why-layout,.home-reviews-inner,.home-area-layout,.interior-detail-grid,.interior-story-grid,.interior-area-layout,.interior-contact-layout{grid-template-columns:1fr;gap:38px}.home-about-image-wrap{height:350px}.home-service-grid,.interior-article-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.home-reviews-inner{gap:28px}.home-section-heading{margin-bottom:30px}.home-reviews .home-section-heading{text-align:center}.home-cta-inner{align-items:flex-start;flex-direction:column}.interior-step-grid{grid-template-columns:1fr}.interior-step-card{min-height:0}.interior-value-grid,.interior-review-grid{grid-template-columns:1fr}.interior-article-layout{grid-template-columns:1fr;gap:30px}.interior-article-aside{position:static}.interior-contact-layout{gap:32px}.main-nav{display:none;position:absolute;top:100%;left:0;right:0;background:#fff;padding:18px 22px;flex-direction:column;align-items:flex-start}.main-nav.open{display:flex}.menu-button{display:block;border:0;background:none;font-size:24px}.header-inner{min-height:70px}}
    @media(max-width:540px){.home-page .container,.container{width:calc(100% - 36px)}.home-hero{min-height:590px}.home-hero-image{object-position:58% center}.home-hero-content{padding-block:75px 165px}.home-hero h1{font-size:clamp(40px,12vw,58px)}.home-hero-content>p{font-size:16px}.home-hero-actions{gap:18px}.home-hero-note{right:18px;width:calc(100% - 36px);padding:19px 22px}.home-section{padding:58px 0}.home-about-grid{gap:27px}.home-about-image-wrap{height:270px}.home-service-grid,.interior-article-grid,.interior-faq-grid{grid-template-columns:1fr}.home-service-card>img{height:215px}.home-service-card-copy p{min-height:0}.home-advantage{grid-template-columns:37px 1fr;gap:12px;padding:20px 0}.home-area-list{grid-template-columns:1fr}.home-review-panel{padding:28px 24px}.home-cta{padding:52px 0}.interior-page .interior-hero{min-height:520px}.interior-hero-content{padding-block:65px}.interior-hero h1{font-size:clamp(38px,11vw,54px)}.interior-hero-content>p{font-size:15px}.interior-section-title{margin-bottom:28px}.interior-review-grid,.interior-value-grid{gap:14px}.interior-contact-form{padding:23px 18px}.home-area-highlights{grid-template-columns:1fr}.interior-detail-image>img,.interior-story-image img{height:260px}}
    @media(prefers-reduced-motion:reduce){*,*::before,*::after{scroll-behavior:auto!important;transition-duration:.01ms!important}}
  `}</style>;
}

export default function App() {
  const data = usePublicContent();
  return <><SiteStyles /><Header /><main><Routes>
    <Route path="/" element={<Home data={data} />} />
    <Route path="/services" element={<Services data={data} />} />
    <Route path="/services/:slug" element={<ServiceDetail data={data} />} />
    <Route path="/about" element={<About data={data} />} />
    <Route path="/reviews" element={<Reviews data={data} />} />
    <Route path="/news" element={<News data={data} />} />
    <Route path="/news/:slug" element={<NewsArticle data={data} />} />
    <Route path="/service-area" element={<ServiceArea data={data} />} />
    <Route path="/contact" element={<Contact business={data.business} />} />
    <Route path="*" element={<div className="home-page interior-page"><InteriorHero kicker="404" title="Page not found." copy="The page you’re looking for may have moved or is no longer available." /><section className="home-section"><div className="container"><Link className="home-button home-button-navy" to="/">Return home</Link></div></section></div>} />
  </Routes></main><Footer business={data.business} /><Chatbot /></>;
}

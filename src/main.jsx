import React, { useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, useLocation } from 'react-router-dom';
import App from './App.jsx';
import GlobalLowerPage from './GlobalLowerPage.jsx';
import './styles.css';
import './chatbot.css';
import './lower-page.css';
import './contact-map.css';
import './lower-polish.css';

function ContactMap() {
  const location = useLocation();
  if (location.pathname !== '/contact') return null;

  return <section className="contact-map-section" aria-labelledby="contact-map-title">
    <div className="contact-map-inner">
      <div className="contact-map-copy">
        <span className="contact-map-eyebrow">Find us</span>
        <h2 id="contact-map-title">Serving Lake Country and nearby communities.</h2>
        <p>Use the map to view the local area. Contact us to confirm service availability at your address.</p>
      </div>
      <div className="contact-map-frame">
        <iframe
          title="Map showing Lake Country Plumbing near Sand Springs, Oklahoma"
          src="https://www.google.com/maps?q=Lake%20Country%20Plumbing%20Sand%20Springs%20Oklahoma&output=embed"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </div>
    </div>
  </section>;
}

function AppShell() {
  const location = useLocation();
  useEffect(() => {
    document.body.classList.toggle('contact-page', location.pathname === '/contact');
    document.body.classList.toggle('news-page', location.pathname === '/news' || location.pathname.startsWith('/news/'));
    return () => {
      document.body.classList.remove('contact-page');
      document.body.classList.remove('news-page');
    };
  }, [location.pathname]);

  return <>
    <App />
    <ContactMap />
    <GlobalLowerPage />
  </>;
}

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  </React.StrictMode>,
);

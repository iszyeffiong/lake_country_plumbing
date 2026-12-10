import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import GlobalLowerPage from './GlobalLowerPage.jsx';
import './styles.css';
import './chatbot.css';
import './lower-page.css';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
      <GlobalLowerPage />
    </BrowserRouter>
  </React.StrictMode>,
);

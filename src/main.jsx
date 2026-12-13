import React from 'react';
import ReactDOM from 'react-dom/client';
import { flushSync } from 'react-dom';
import App from './App.jsx';
import './index.css';

const root = ReactDOM.createRoot(document.getElementById('root'));

// Draw before the browser looks for a #link target, which needs it on the page
flushSync(() => {
  root.render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
});

// See html.smooth-scroll in index.css
window.addEventListener('load', () => window.setTimeout(() => document.documentElement.classList.add('smooth-scroll'), 100), {
  once: true,
});

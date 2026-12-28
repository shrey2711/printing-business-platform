import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import { AuthProvider } from './context/AuthContext';
import { CurrencyProvider } from './context/CurrencyContext';
import { ContentProvider } from './context/ContentContext';
import { CartProvider } from './context/CartContext';
import './styles.css';

const tree = (
  <React.StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <CurrencyProvider>
          <ContentProvider>
            <CartProvider>
              <App />
            </CartProvider>
          </ContentProvider>
        </CurrencyProvider>
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
);

const rootEl = document.getElementById('root');
const prerender = document.getElementById('seo-prerender');
const paint = Boolean(prerender && document.documentElement.classList.contains('paint-prerender'));

if (paint) {
  // Keep the prerendered header/hero/footer on screen until the lazy route has
  // a real H1. createRoot() on #root would wipe that first paint and flash the
  // Suspense fallback, which is the inner-page CLS/LCP failure.
  const mount = document.createElement('div');
  mount.id = 'app-root';
  mount.hidden = true;
  rootEl.appendChild(mount);
  ReactDOM.createRoot(mount).render(tree);
  const started = Date.now();
  const reveal = () => {
    const ready = mount.querySelector('.app-shell h1') && mount.querySelector('footer.site-footer');
    if (ready || Date.now() - started > 8000) {
      prerender.remove();
      mount.hidden = false;
      return;
    }
    requestAnimationFrame(reveal);
  };
  reveal();
} else {
  ReactDOM.createRoot(rootEl).render(tree);
}

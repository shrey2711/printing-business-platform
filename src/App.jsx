import { useState, useEffect, Suspense, lazy } from 'react';
import { Routes, Route, Link, NavLink, useNavigate, useLocation } from 'react-router-dom';
import EmailCapture from './components/EmailCapture';
import { useAuth } from './context/AuthContext';
import HomePage from './pages/HomePage'; // eager — the landing page / LCP route
// Route-level code-splitting: every other page loads as its own chunk on demand,
// shrinking the initial bundle. The Suspense boundary below shows a fallback.
const ProductsPage = lazy(() => import('./pages/ProductsPage'));
const ProductConfigurator = lazy(() => import('./pages/ProductConfigurator'));
const QuotePage = lazy(() => import('./pages/QuotePage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const LoginPage = lazy(() => import('./pages/LoginPage'));
const RegisterPage = lazy(() => import('./pages/RegisterPage'));
const AccountPage = lazy(() => import('./pages/AccountPage'));
const PlaceOrderPage = lazy(() => import('./pages/PlaceOrderPage'));
const AdminPage = lazy(() => import('./pages/AdminPage'));
const LocationsPage = lazy(() => import('./pages/LocationsPage'));
const LocationPage = lazy(() => import('./pages/LocationPage'));
const CityPage = lazy(() => import('./pages/CityPage'));
const SizePage = lazy(() => import('./pages/SizePage'));
const SolutionPage = lazy(() => import('./pages/SolutionPage'));
const BlogIndex = lazy(() => import('./pages/BlogIndex'));
const ResourcesPage = lazy(() => import('./pages/ResourcesPage'));
const TentRulesPage = lazy(() => import('./pages/TentRulesPage'));
const BlogPost = lazy(() => import('./pages/BlogPost'));
const InfoPage = lazy(() => import('./pages/InfoPage'));
const CategoryPage = lazy(() => import('./pages/CategoryPage'));
const BoothPackagesPage = lazy(() => import('./pages/BoothPackagesPage'));
const CityCategoryPage = lazy(() => import('./pages/CityCategoryPage'));
const CityProductPage = lazy(() => import('./pages/CityProductPage'));
const CartPage = lazy(() => import('./pages/CartPage'));
const ReviewPage = lazy(() => import('./pages/ReviewPage'));
const LandingPage = lazy(() => import('./pages/LandingPage'));
import Logo from './components/Logo';
import ChunkErrorBoundary from './components/ChunkErrorBoundary';
import { brand, currencyCodes } from './config/brand';
import { CITY_PRODUCT_SLUGS } from './generated/cityProductSlugs';
import { useCurrency } from './context/CurrencyContext';
import { useCart } from './context/CartContext';
import { useContentResolver, useListResolver } from './context/ContentContext';
import { categoryQueryTarget } from './lib/categoryQueryRedirects';

// Shop menu — grouped by the real categories, one level deep, every link a real
// destination (category page or product page). Shared by the desktop dropdown
// and the mobile accordion.
const shopMenu = [
  {
    label: 'Custom Canopies',
    to: '/custom-canopies',
    items: [
      { label: "10' × 10' Canopy", to: '/products/canopy-tent-10x10' },
      { label: "10' × 15' Canopy", to: '/products/canopy-tent-10x15' },
      { label: "10' × 20' Canopy", to: '/products/canopy-tent-10x20' },
      { label: 'Size guides', to: '/sizes/10x10' }
    ]
  },
  {
    label: 'Banner Stands',
    to: '/banner-stands',
    items: [
      { label: 'Standard Retractable', to: '/products/standard-retractable-banner' },
      { label: 'Deluxe Retractable', to: '/products/deluxe-retractable-banner' },
      { label: 'X-Stand Banner', to: '/products/x-stand-banner' },
      { label: 'Table Top Banner', to: '/products/table-top-banner-stand' }
    ]
  },
  {
    label: 'Banners',
    to: '/banners',
    items: [
      { label: '13oz Vinyl Banner', to: '/products/13oz-vinyl-banner' },
      { label: '18oz Blockout Banner', to: '/products/18oz-blockout-banner' },
      { label: 'Mesh Banner', to: '/products/mesh-banner' },
      { label: '9oz Fabric Banner', to: '/products/fabric-banner-9oz-wrinkle-free' }
    ]
  },
  {
    label: 'Backdrops',
    to: '/backdrops',
    items: [
      { label: 'Step & Repeat Backdrop', to: '/products/step-and-repeat-backdrop' },
      { label: 'Straight Tension Fabric Display', to: '/products/straight-tension-fabric-display' }
    ]
  },
  {
    label: 'Trade Show Displays',
    to: '/trade-show-displays',
    items: [
      { label: 'SEG Displays', to: '/seg-displays' },
      { label: 'Tension Fabric Displays', to: '/tension-fabric-displays' },
      { label: 'Pop-Up Displays', to: '/pop-up-displays' }
    ]
  },
  {
    label: 'Table Covers',
    to: '/table-covers',
    items: [
      { label: 'Pleated Table Covers', to: '/products/pleated-table-covers' },
      { label: 'Stretch Table Covers', to: '/products/stretch-table-covers' },
      { label: 'Custom Table Runner', to: '/products/custom-table-runner' }
    ]
  },
  {
    label: 'Flags',
    to: categoryQueryTarget('flags'),
    items: [
      { label: 'Feather Angled Flag', to: '/products/feather-angled-flag' },
      { label: 'Feather Convex Flag', to: '/products/feather-convex-flag' },
      { label: 'Teardrop Flag', to: '/products/teardrop-flag' }
    ]
  },
  {
    label: 'SEG Modular Kits',
    to: categoryQueryTarget('seg-kits'),
    items: [
      { label: 'SEG Modular Kit A', to: '/products/seg-modular-trade-show-kit-a' },
      { label: 'SEG Modular Kit B', to: '/products/seg-modular-trade-show-kit-b' },
      { label: 'SEG Modular Kit C', to: '/products/seg-modular-trade-show-kit-c' }
    ]
  },
  // Categories whose landing pages are live while their products are still
  // being added. `items` stays empty deliberately — every entry in this menu
  // must be a real destination, and a link to a product page that does not
  // exist yet renders a not-found. Add the item links with the products.
  {
    label: 'Rigid Signs',
    to: '/rigid-signs',
    items: [
      { label: 'Coroplast Signs (4mm)', to: '/products/coroplast-signs' },
      { label: 'PVC Board (1/8")', to: '/products/pvc-board-signs' },
      { label: 'ACP Aluminum Sandwich Board', to: '/products/acp-aluminum-signs' },
      { label: 'A-Frame Sign', to: '/products/a-frame-sign' },
      { label: 'Sandwich Board Sign', to: '/products/sandwich-board-sign' }
    ]
  },
  {
    label: 'Marketing Essentials',
    to: '/marketing-essentials',
    items: [
      { label: 'Business Cards (16pt Matte)', to: '/products/business-cards-16pt-matte' },
      { label: 'Flyers (80lb Uncoated)', to: '/products/flyers-80lb-uncoated' },
      { label: 'Brochures (80lb Uncoated)', to: '/products/brochures-80lb-uncoated' },
      { label: 'Custom Lanyards', to: '/products/custom-lanyards' },
      { label: 'Silicone Wristbands', to: '/products/silicone-wristbands' }
    ]
  },
  {
    label: 'Channel Letters',
    to: '/channel-letters',
    items: [
      { label: 'Front-Lit Channel Letters', to: '/products/front-lit-channel-letters' },
      { label: 'Halo-Lit (Back-Lit) Letters', to: '/products/halo-lit-channel-letters' },
      { label: 'Front & Back-Lit Letters', to: '/products/front-and-back-lit-channel-letters' },
      { label: 'Non-Illuminated Letters', to: '/products/non-illuminated-channel-letters' }
    ]
  }
];

function CurrencySwitch() {
  const { currency, setCurrency } = useCurrency();
  return (
    <div className="currency-switch" role="group" aria-label="Display currency">
      {currencyCodes.map((code) => (
        <button
          key={code}
          type="button"
          className={currency === code ? 'cur-active' : ''}
          aria-pressed={currency === code}
          onClick={() => setCurrency(code)}
        >
          {code}
        </button>
      ))}
    </div>
  );
}

// Compact account links for the header bar. Signing in happens on /login: an
// inline email + password form in the header was the busiest thing on every
// page and was hidden on phones anyway.
function HeaderAuth() {
  const { isAuthenticated, canSeeAdmin, displayName, logout } = useAuth();
  const navigate = useNavigate();

  if (!isAuthenticated) {
    return (
      <Link to="/login" className="header-link">
        <UserIcon /> <span>Sign in</span>
      </Link>
    );
  }
  return (
    <>
      {canSeeAdmin && <Link to="/admin" className="header-link">Dashboard</Link>}
      <Link to="/account" className="header-link">
        <UserIcon /> <span>{displayName?.split(' ')[0] || 'Account'}</span>
      </Link>
      <button
        type="button"
        className="header-link header-link-btn"
        onClick={async () => { await logout(); navigate('/'); }}
      >
        Sign out
      </button>
    </>
  );
}

// Inline SVG icons: a few hundred bytes, no icon font, and they take
// currentColor so hover and active states need no extra rules.
const iconProps = { width: 20, height: 20, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true };
const UserIcon = () => (
  <svg {...iconProps}><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7" /></svg>
);
const CartIcon = () => (
  <svg {...iconProps}><path d="M3 4h2l2.4 11.2a1 1 0 0 0 1 .8h8.9a1 1 0 0 0 1-.8L20 8H6.2" /><circle cx="9" cy="20" r="1.2" /><circle cx="17" cy="20" r="1.2" /></svg>
);
const MenuIcon = ({ open }) => (
  <svg {...iconProps} width={22} height={22}>
    {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
  </svg>
);

// Account links for the mobile menu. The desktop header shows an inline
// sign-in form, which is hidden below 820px, so these are the only way in on a
// phone.
function MobileAuthLinks({ onNavigate }) {
  const { isAuthenticated, canSeeAdmin, displayName, logout } = useAuth();
  const navigate = useNavigate();
  if (isAuthenticated) {
    return (
      <>
        <Link className="m-link" to="/account" onClick={onNavigate}>
          {displayName?.split(' ')[0] || 'My account'}
        </Link>
        <Link className="m-link" to="/account" onClick={onNavigate}>My orders</Link>
        {canSeeAdmin && <Link className="m-link" to="/admin" onClick={onNavigate}>Dashboard</Link>}
        <button
          type="button"
          className="m-link m-link-btn"
          onClick={async () => { onNavigate?.(); await logout(); navigate('/'); }}
        >
          Sign out
        </button>
      </>
    );
  }
  return (
    <>
      <Link className="m-link" to="/login" onClick={onNavigate}>Sign in</Link>
      <Link className="m-link" to="/register" onClick={onNavigate}>Create account</Link>
    </>
  );
}

// Cart indicator. Hidden entirely when the cart is empty: an always-visible
// empty cart is noise on a site where most visitors buy a single item and never
// touch it.
function CartLink({ mobile = false }) {
  const { count } = useCart();
  if (!count) return null;
  return mobile
    ? <Link className="m-link" to="/cart">Cart ({count})</Link>
    : (
      <Link className="header-icon cart-link" to="/cart" aria-label={`Cart, ${count} items`}>
        <CartIcon /><span className="cart-count">{count}</span>
      </Link>
    );
}

// Top-level links beside the Shop menu: the categories people come for most,
// plus the two ways in that are not a product. Everything else is one level
// down in the Shop menu, so the bar stays a single calm row.
const primaryNav = [
  { label: 'Canopies', to: '/custom-canopies' },
  { label: 'Displays', to: '/trade-show-displays' },
  { label: 'Banner Stands', to: '/banner-stands' },
  { label: 'Booth Packages', to: '/trade-show-booth-packages' },
  { label: 'Guides', to: '/resources' }
];

// Thin site-wide bar above the (sticky) header. It scrolls away with the page,
// so it is seen on arrival without costing height while browsing.
function AnnouncementBar() {
  const promo = brand.shippingPromo;
  if (!promo) return null;
  return (
    <div className="announce">
      <span>
        Free shipping credit: use code <strong>{promo.code}</strong> at checkout for ${promo.amount} off.
      </span>{' '}
      <Link to="/shipping">Shipping details</Link>
    </div>
  );
}

function Header() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <header className={`site-header${scrolled ? ' scrolled' : ''}`}>
      <div className="header-bar">
        <Link className="logo" to="/" aria-label={brand.name}>
          <Logo />
        </Link>
        <HeaderNav />
      </div>
    </header>
  );
}

// Desktop: a "Shop" mega-menu (CSS hover/focus) plus a few direct links, then
// account, cart and the quote CTA on the right. Mobile: the same bar collapses
// to cart, quote and a menu button that opens a full-height accordion, one
// level deep. Both reuse `shopMenu`.
function HeaderNav() {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState(null);
  // The desktop Shop menu opens on hover/focus (CSS). After an SPA click the
  // cursor/focus stays over it, so it would stay open — this flag force-closes
  // it on click and resets when the pointer leaves so hover works again.
  const [shopClosed, setShopClosed] = useState(false);
  const closeShop = () => {
    setShopClosed(true);
    if (typeof document !== 'undefined' && document.activeElement?.blur) document.activeElement.blur();
  };

  // Close the mobile menu whenever the route changes.
  useEffect(() => { setMobileOpen(false); }, [location]);

  // When the mobile menu is open, lock body scroll and pin the menu overlay to
  // start just below the header, so page content can't show/scroll behind it.
  useEffect(() => {
    document.body.classList.toggle('menu-open', mobileOpen);
    if (mobileOpen) {
      const h = document.querySelector('.site-header')?.getBoundingClientRect().bottom || 64;
      document.documentElement.style.setProperty('--m-menu-top', `${Math.max(0, Math.round(h))}px`);
    }
    return () => document.body.classList.remove('menu-open');
  }, [mobileOpen]);

  return (
    <>
      {/* Desktop navigation */}
      <nav className="header-nav" aria-label="Primary">
        <div
          className={`shop-dd ${shopClosed ? 'shop-dd-collapsed' : ''}`}
          onMouseLeave={() => setShopClosed(false)}
        >
          <Link className="shop-dd-trigger" to="/products" onClick={closeShop}>
            Shop <span className="caret" aria-hidden="true" />
          </Link>
          <div className="shop-menu">
            <div className="shop-menu-inner">
              {shopMenu.map((g) => (
                <div className="shop-col" key={g.label}>
                  <Link className="shop-col-head" to={g.to} onClick={closeShop}>{g.label}</Link>
                  {g.items.map((it) => (
                    <Link key={it.to} to={it.to} onClick={closeShop}>{it.label}</Link>
                  ))}
                </div>
              ))}
              <Link className="shop-all" to="/products" onClick={closeShop}>Shop all products →</Link>
            </div>
          </div>
        </div>
        {primaryNav.map((l) => (
          <NavLink key={l.to} to={l.to}>{l.label}</NavLink>
        ))}
      </nav>

      <div className="header-actions">
        <CurrencySwitch />
        <HeaderAuth />
        <CartLink />
        <Link className="btn btn-red btn-sm header-cta" to="/quote">Get a quote</Link>
        <button
          type="button"
          className="header-icon nav-toggle"
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMobileOpen((o) => !o)}
        >
          <MenuIcon open={mobileOpen} />
        </button>
      </div>

      {mobileOpen && (
        <div className="m-menu" id="mobile-menu">
          <Link className="m-all" to="/products">Shop all products</Link>
          {shopMenu.map((g, i) => (
            <div className="m-group" key={g.label}>
              <button
                type="button"
                className="m-group-head"
                aria-expanded={openGroup === i}
                onClick={() => setOpenGroup(openGroup === i ? null : i)}
              >
                {g.label} <span aria-hidden="true">{openGroup === i ? '−' : '+'}</span>
              </button>
              {openGroup === i && (
                <div className="m-sub">
                  <Link to={g.to}>All {g.label}</Link>
                  {g.items.map((it) => (
                    <Link key={it.to} to={it.to}>{it.label}</Link>
                  ))}
                </div>
              )}
            </div>
          ))}
          <Link className="m-link" to="/trade-show-booth-packages">Booth Packages</Link>
          <Link className="m-link" to="/resources">Guides</Link>
          <Link className="m-link" to="/blog">Blog</Link>
          <Link className="m-link" to="/locations">Locations</Link>
          <Link className="m-link" to="/contact">Contact</Link>
          <CartLink mobile />
          <MobileAuthLinks onNavigate={() => setMobileOpen(false)} />
          <div className="m-foot">
            <span>Currency</span>
            <CurrencySwitch />
          </div>
        </div>
      )}
    </>
  );
}

function Footer() {
  // Editable footer text. Each key falls back to the brand default when blank,
  // so clearing a field in the CMS restores the shipped value rather than
  // leaving a hole.
  const c = useContentResolver();
  const list = useListResolver();
  const phone = c('footer.phone') || brand.phone;
  const email = c('footer.email') || brand.email;
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div>
          <span className="ft-logo">
            <img src="/images/logo.webp" alt={brand.name} width="203" height="46" />
          </span>
          <p className="ft-blurb">{c('footer.blurb') || brand.description}</p>
          <EmailCapture variant="footer" source="footer" />
        </div>
        <div>
          <h4>Shop</h4>
          <div className="ft-links">
            <Link to="/trade-show-displays">Trade Show Displays</Link>
            <Link to="/custom-canopies">Canopy Tents</Link>
            <Link to="/banner-stands">Banner Stands</Link>
            <Link to="/banners">Banners</Link>
            <Link to="/backdrops">Backdrops</Link>
            <Link to="/table-covers">Table Covers</Link>
            <Link to="/rigid-signs">Rigid Signs</Link>
            <Link to="/marketing-essentials">Marketing Essentials</Link>
            <Link to="/channel-letters">Channel Letters</Link>
            <Link to="/seg-displays">SEG Displays</Link>
            <Link to="/tension-fabric-displays">Tension Fabric Displays</Link>
            <Link to="/pop-up-displays">Pop-Up Displays</Link>
            <Link to="/flags">Flags</Link>
            <Link to="/trade-show-booth-packages">Booth Packages</Link>
            <Link to="/resources">Learning Center</Link>
            <Link to="/blog">Blog</Link>
            <Link to="/locations">Locations</Link>
          </div>
        </div>
        <div>
          <h4>Account &amp; Support</h4>
          <div className="ft-links">
            <Link to="/login">Sign In</Link>
            <Link to="/register">Create Account</Link>
            <Link to="/account">My Orders</Link>
            <Link to="/quote">Request a Quote</Link>
            <Link to="/contact">Contact Us</Link>
          </div>
        </div>
        <div>
          <h4>Company</h4>
          <div className="ft-links">
            <Link to="/about">About Apex Trade Show</Link>
            <Link to="/artwork-guidelines">Artwork Guidelines</Link>
            <Link to="/free-artwork-proof">Free Artwork Proof</Link>
            <Link to="/shipping">Shipping</Link>
            <Link to="/returns">Returns</Link>
            <Link to="/warranty">Warranty</Link>
            <Link to="/privacy">Privacy</Link>
            <Link to="/terms">Terms</Link>
          </div>
        </div>
        <div>
          <h4>Contact</h4>
          <p className="ft-muted">Customer Service Hours:</p>
          <p>{c('footer.hours') || brand.hours}</p>
          <p className="ft-muted">Email:</p>
          <p><a href={`mailto:${email}`}>{email}</a></p>
          <p><a href={`tel:${c('footer.phone') ? phone.replace(/[^0-9+]/g, '') : brand.phoneHref}`}>{phone}</a></p>
          {list('footer.social').length > 0 && (
            <div className="ft-social">
              {list('footer.social')
                .filter((sn) => sn.label && sn.url)
                .map((sn) => (
                  <a key={sn.url} href={sn.url} rel="noopener noreferrer" target="_blank">{sn.label}</a>
                ))}
            </div>
          )}
        </div>
      </div>
      <div className="footer-legal">
        © {new Date().getFullYear()} {brand.name} • Custom printed canopy tents • {brand.shippingBlurb}
      </div>
    </footer>
  );
}

// On every route change — including browser back/forward — jump to the top.
// The browser's default scroll restoration ('auto') otherwise re-applies the old
// position on back/forward and fights the reset, leaving the new page mid-scroll.
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    if ('scrollRestoration' in window.history) window.history.scrollRestoration = 'manual';
  }, []);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function App() {
  const { pathname } = useLocation();
  return (
    <div className="app-shell">
      <ScrollToTop />
      <AnnouncementBar />
      <Header />
      <ChunkErrorBoundary resetKey={pathname}>
      <Suspense fallback={<main className="page"><p className="muted">Loading…</p></main>}>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/products" element={<ProductsPage />} />
        <Route path="/products/:slug" element={<ProductConfigurator />} />
        <Route path="/sizes/:size" element={<SizePage />} />
        <Route path="/solutions/:useCase" element={<SolutionPage />} />
        <Route path="/resources" element={<ResourcesPage />} />
        <Route path="/resources/tent-weight-rules" element={<TentRulesPage />} />
        <Route path="/blog" element={<BlogIndex />} />
        <Route path="/blog/:slug" element={<BlogPost />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/order" element={<PlaceOrderPage />} />
        <Route path="/quote" element={<QuotePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/account" element={<AccountPage />} />
        <Route path="/admin" element={<AdminPage />} />
        <Route path="/review" element={<ReviewPage />} />
        <Route path="/locations" element={<LocationsPage />} />
        <Route path="/locations/:stateSlug" element={<LocationPage />} />
        <Route path="/locations/:stateSlug/:citySlug" element={<CityPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/trade-show-displays" element={<CategoryPage slug="trade-show-displays" />} />
        <Route path="/custom-canopies" element={<CategoryPage slug="custom-canopies" />} />
        <Route path="/banner-stands" element={<CategoryPage slug="banner-stands" />} />
        <Route path="/banners" element={<CategoryPage slug="banners" />} />
        <Route path="/table-covers" element={<CategoryPage slug="table-covers" />} />
        <Route path="/backdrops" element={<CategoryPage slug="backdrops" />} />
        <Route path="/rigid-signs" element={<CategoryPage slug="rigid-signs" />} />
        <Route path="/channel-letters" element={<CategoryPage slug="channel-letters" />} />
        <Route path="/marketing-essentials" element={<CategoryPage slug="marketing-essentials" />} />
        <Route path="/trade-show-booth-packages" element={<BoothPackagesPage />} />
        {/* Display-type SEO landing pages (quote-based, no invented pricing) */}
        <Route path="/seg-displays" element={<LandingPage slug="seg-displays" />} />
        <Route path="/tension-fabric-displays" element={<LandingPage slug="tension-fabric-displays" />} />
        <Route path="/pop-up-displays" element={<LandingPage slug="pop-up-displays" />} />
        <Route path="/flags" element={<LandingPage slug="flags" />} />
        {/* City × category local landing pages (option A canonical local pages) */}
        {/* Transactional product + city pages. Generated from the data so
            adding one is a single edit, and so the router and the
            prerenderer can never disagree about which exist. */}
        {CITY_PRODUCT_SLUGS.map((slug) => (
          <Route key={slug} path={`/${slug}`} element={<CityProductPage slug={slug} />} />
        ))}
        <Route path="/trade-show-canopies/:city" element={<CityCategoryPage categoryKey="canopies" />} />
        <Route path="/trade-show-displays/:city" element={<CityCategoryPage categoryKey="displays" />} />
        <Route path="/banner-stands/:city" element={<CityCategoryPage categoryKey="banner-stands" />} />
        <Route path="/banners/:city" element={<CityCategoryPage categoryKey="banners" />} />
        <Route path="/trade-show-backdrops/:city" element={<CityCategoryPage categoryKey="backdrops" />} />
        <Route path="/table-covers/:city" element={<CityCategoryPage categoryKey="table-covers" />} />
        <Route path="/about" element={<InfoPage slug="about" />} />
        <Route path="/artwork-guidelines" element={<InfoPage slug="artwork-guidelines" />} />
        <Route path="/free-artwork-proof" element={<InfoPage slug="free-artwork-proof" />} />
        <Route path="/shipping" element={<InfoPage slug="shipping" />} />
        <Route path="/returns" element={<InfoPage slug="returns" />} />
        <Route path="/warranty" element={<InfoPage slug="warranty" />} />
        <Route path="/privacy" element={<InfoPage slug="privacy" />} />
        <Route path="/terms" element={<InfoPage slug="terms" />} />
      </Routes>
      </Suspense>
      </ChunkErrorBoundary>
      <Footer />
    </div>
  );
}

export default App;

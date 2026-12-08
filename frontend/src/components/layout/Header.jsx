import CookieConsent from './CookieConsent';
import './Header.css';

// Slim tool navbar (owner decision 2026-12-08): [logo + app name] on the left, Pricing link + About Us button on the right.
// Same layout in YPYM Appraisal, YPYM Web Sitemap and YPYM Query Mapping. Both links point to the Indonesian pages of ypym.app.
const PRICING_URL = 'https://ypym.app/id-id/jasa/pricing';
const ABOUT_URL = 'https://ypym.app/id-id/tentang-kami';

export default function Header() {
  const isId = typeof window !== 'undefined' && (window.location.pathname.includes('/id-id') || window.location.hostname.includes('.id'));

  return (
    <header id="main-header-v2" className="ypym-header-v2">
      <div className="header-inner">
        <a href="https://ypym.app/" className="logo-group">
          <img src="/brand/ypym-logomark-light.png" alt="YPYM" className="logo-icon" width="22" height="22" />
          <span className="logo-text">
            <span className="logo-text-bold">YPYM</span>
            <span className="logo-text-suffix">Appraisal</span>
          </span>
        </a>

        <div className="header-right">
          <a href={PRICING_URL} className="header-pricing-link">Pricing</a>
          <a href={ABOUT_URL} className="header-contact-pill">About Us</a>
        </div>
      </div>

      <CookieConsent isId={isId} />
    </header>
  );
}

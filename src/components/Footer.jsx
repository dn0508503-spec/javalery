import React, { useState } from 'react';

const Footer = ({ onNavigate, onSelectCategory }) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          {/* Column 1: Brand & Philosophy */}
          <div>
            <div className="brand-logo" style={{ marginBottom: '16px' }}>
              <span className="brand-logo-main">
                AURELLE
                <span className="brand-logo-diamond" />
              </span>
              <span className="brand-logo-sub">Haute Joaillerie • Genève • Paris</span>
            </div>
            <p style={{ fontSize: '0.9rem', color: 'var(--taupe-body)', maxWidth: '320px' }}>
              Handcrafted in recycled 18k champagne gold, platinum-grade silver, and ethically sourced
              GIA-certified diamonds. Timeless heirlooms sculpted for luminous moments.
            </p>
            <div className="social-pills">
              {['IG', 'PI', 'YT', 'TG'].map((code) => (
                <button
                  key={code}
                  type="button"
                  className="social-pill-btn"
                  onClick={() => onNavigate('about')}
                  aria-label={`Maison Aurelle ${code}`}
                >
                  <span style={{ fontSize: '0.72rem', fontWeight: 600 }}>{code}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="footer-heading">Maison</h4>
            <ul className="footer-links">
              <li>
                <button type="button" onClick={() => onNavigate('home')}>
                  Home Boutique
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('shop')}>
                  Full Jewelry Catalog
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('atelier')}>
                  Bespoke Jewelry Atelier
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('about')}>
                  Our Heritage &amp; Craft
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('wishlist')}>
                  Saved Wishlist
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('contact')}>
                  Private Salon Appointments
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Categories */}
          <div>
            <h4 className="footer-heading">Collections</h4>
            <ul className="footer-links">
              <li>
                <button type="button" onClick={() => onSelectCategory('Gold Rings')}>
                  18k Gold Rings
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onSelectCategory('Diamond Rings')}>
                  Diamond &amp; Bridal Rings
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onSelectCategory('Pearl Jewelry')}>
                  South Sea Pearl Creations
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onSelectCategory('Gold Necklaces')}>
                  Signature Gold Necklaces
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onSelectCategory('Earrings')}>
                  Sculptural Earrings
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onSelectCategory('Bracelets')}>
                  Tennis &amp; Cuff Bracelets
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onSelectCategory('Luxury Sets')}>
                  Haute Couture Luxury Sets
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Contacts & Private Newsletter */}
          <div>
            <h4 className="footer-heading">Private Concierge</h4>
            <p style={{ fontSize: '0.86rem', color: 'var(--taupe-body)', margin: '0 0 8px' }}>
              14 Place Vendôme, 75001 Paris
            </p>
            <p style={{ fontSize: '0.86rem', color: 'var(--taupe-body)', margin: '0 0 8px' }}>
              concierge@maison-aurelle.com
            </p>
            <p style={{ fontSize: '0.86rem', color: 'var(--champagne-dark)', margin: '0 0 18px', fontWeight: 500 }}>
              +33 (0)1 42 68 90 14 • Mon–Sat 10:00–20:00
            </p>

            <form onSubmit={handleSubscribe} style={{ display: 'flex', gap: '8px' }}>
              <input
                type="email"
                placeholder="Your email for private previews"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="newsletter-input"
                style={{ padding: '10px 14px', fontSize: '0.8rem' }}
                required
              />
              <button
                type="submit"
                className="btn-luxury"
                style={{ padding: '10px 18px', fontSize: '0.72rem' }}
              >
                Join
              </button>
            </form>
            {subscribed && (
              <p style={{ fontSize: '0.78rem', color: 'var(--champagne-dark)', marginTop: '8px' }}>
                ✓ Welcome to the Aurelle Private Circle.
              </p>
            )}
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 MAISON AURELLE. All Rights Reserved. Ethical 18k Gold &amp; GIA Certified.</span>
          <span className="footer-signature">Made with ❤️ by Dildora | 2026</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
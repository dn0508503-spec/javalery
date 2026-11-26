import React, { useState, useEffect } from 'react';

const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'shop', label: 'Shop' },
  { id: 'rings', label: 'Rings' },
  { id: 'necklaces', label: 'Necklaces' },
  { id: 'earrings', label: 'Earrings' },
  { id: 'bracelets', label: 'Bracelets' },
  { id: 'atelier', label: 'Jewelry Atelier', highlight: true },
  { id: 'about', label: 'About Us' },
  { id: 'contact', label: 'Contact' },
];

const Header = ({
  currentPage,
  onNavigate,
  cartCount,
  wishlistCount,
  searchQuery,
  onSearchChange,
  onOpenCartDrawer,
  pulseCart,
  pulseWishlist,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (pageId) => {
    setMobileMenuOpen(false);
    onNavigate(pageId);
  };

  const handleSearchInput = (e) => {
    onSearchChange(e.target.value);
    if (
      currentPage !== 'shop' &&
      currentPage !== 'rings' &&
      currentPage !== 'necklaces' &&
      currentPage !== 'earrings' &&
      currentPage !== 'bracelets'
    ) {
      onNavigate('shop');
    }
  };

  return (
    <>
      <div className="announcement-bar">
        Complimentary Insured Courier Worldwide &amp; Signature Silk Coffret on Orders Over <span>$650</span>
      </div>

      <header className={`site-header ${scrolled ? 'scrolled' : ''}`}>
        <div className="container header-inner">
          {/* Brand Logo */}
          <button
            type="button"
            className="brand-logo"
            onClick={() => handleNavClick('home')}
            aria-label="Maison Aurelle Home"
          >
            <span className="brand-logo-main">
              AURELLE
              <span className="brand-logo-diamond" />
            </span>
            <span className="brand-logo-sub">Haute Joaillerie • Paris</span>
          </button>

          {/* Desktop Navigation */}
          <nav className="desktop-nav" aria-label="Main Navigation">
            {NAV_LINKS.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`nav-item-btn ${item.highlight ? 'nav-item-atelier' : ''} ${
                  currentPage === item.id ? 'active' : ''
                }`}
                onClick={() => handleNavClick(item.id)}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Search, Wishlist, Cart & Mobile Toggle */}
          <div className="header-actions">
            <div className="header-search-box">
              <input
                type="text"
                className="header-search-input"
                placeholder="Search diamonds, pearls..."
                value={searchQuery}
                onChange={handleSearchInput}
                aria-label="Search jewelry"
              />
              <span className="header-search-icon" aria-hidden="true">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <circle cx="11" cy="11" r="7" />
                  <path d="M20 20l-3.5-3.5" strokeLinecap="round" />
                </svg>
              </span>
            </div>

            {/* Wishlist Button */}
            <button
              type="button"
              className={`icon-action-btn ${pulseWishlist ? 'pulse-badge' : ''}`}
              onClick={() => handleNavClick('wishlist')}
              aria-label="Open Wishlist"
              title="Wishlist"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill={wishlistCount > 0 ? '#C98A7B' : 'none'} stroke="currentColor" strokeWidth="1.7">
                <path d="M12 20.5s-7-4.5-9.2-9.1C1.3 8.2 3.3 5 6.8 5c2 0 3.6 1 5.2 2.7C13.6 6 15.2 5 17.2 5c3.5 0 5.5 3.2 4 6.4-2.2 4.6-9.2 9.1-9.2 9.1z" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              {wishlistCount > 0 && <span className="action-badge rose">{wishlistCount}</span>}
            </button>

            {/* Cart Button */}
            <button
              type="button"
              className={`icon-action-btn ${pulseCart ? 'pulse-badge' : ''}`}
              onClick={onOpenCartDrawer}
              aria-label="Open Shopping Bag"
              title="Shopping Bag"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                <path d="M6 8h12l1 12H5L6 8z" strokeLinejoin="round" />
                <path d="M9 8V6a3 3 0 0 1 6 0v2" strokeLinecap="round" />
              </svg>
              {cartCount > 0 && <span className="action-badge">{cartCount}</span>}
            </button>

            {/* Mobile Menu Button */}
            <button
              type="button"
              className="icon-action-btn mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open Navigation Menu"
            >
              <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M4 7h16M4 12h16M4 17h12" strokeLinecap="round" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <div
        className={`mobile-drawer-backdrop ${mobileMenuOpen ? 'open' : ''}`}
        onClick={() => setMobileMenuOpen(false)}
      />
      <aside className={`mobile-drawer ${mobileMenuOpen ? 'open' : ''}`} aria-label="Mobile Menu">
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span className="brand-logo-main" style={{ fontSize: '1.45rem' }}>
              AURELLE
            </span>
            <button
              type="button"
              className="icon-action-btn"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Close Menu"
            >
              ✕
            </button>
          </div>

          <div style={{ marginTop: '18px' }}>
            <input
              type="text"
              className="header-search-input"
              style={{ width: '100%' }}
              placeholder="Search catalog..."
              value={searchQuery}
              onChange={handleSearchInput}
            />
          </div>

          <div className="mobile-nav-list">
            {NAV_LINKS.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`mobile-nav-link ${currentPage === item.id ? 'active' : ''}`}
                onClick={() => handleNavClick(item.id)}
              >
                <span>{item.label}</span>
                <span style={{ fontSize: '0.9rem', color: 'var(--champagne-gold)' }}>→</span>
              </button>
            ))}
            <button
              type="button"
              className={`mobile-nav-link ${currentPage === 'wishlist' ? 'active' : ''}`}
              onClick={() => handleNavClick('wishlist')}
            >
              <span>Wishlist ({wishlistCount})</span>
              <span style={{ color: 'var(--rose-gold)' }}>♥</span>
            </button>
            <button
              type="button"
              className={`mobile-nav-link ${currentPage === 'cart' ? 'active' : ''}`}
              onClick={() => handleNavClick('cart')}
            >
              <span>Shopping Bag ({cartCount})</span>
              <span>→</span>
            </button>
          </div>
        </div>

        <p style={{ fontSize: '0.78rem', color: 'var(--stone-muted)', margin: 0 }}>
          Place Vendôme • Geneva • Tashkent Salon
        </p>
      </aside>
    </>
  );
};

export default Header;
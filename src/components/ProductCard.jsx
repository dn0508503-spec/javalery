import React, { useState } from 'react';

const createFallbackIllustration = (title, material) => {
  const accent =
    material === 'Soft Silver'
      ? '#A4AAB2'
      : material === 'Muted Rose Gold'
      ? '#C98A7B'
      : '#C49E54';
  const safeTitle = (title || 'AURELLE').slice(0, 26);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="680" viewBox="0 0 600 680">
    <rect width="600" height="680" fill="#F2EBE0"/>
    <circle cx="300" cy="300" r="155" fill="none" stroke="${accent}" stroke-width="2" opacity="0.55"/>
    <circle cx="300" cy="300" r="118" fill="none" stroke="${accent}" stroke-width="5"/>
    <polygon points="300,146 322,176 300,206 278,176" fill="${accent}"/>
    <text x="300" y="545" text-anchor="middle" font-family="Georgia, serif" font-size="22" fill="#3A312B" letter-spacing="4">MAISON AURELLE</text>
    <text x="300" y="582" text-anchor="middle" font-family="Georgia, serif" font-size="18" fill="#6B5E55">${safeTitle}</text>
  </svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
};

const ProductCard = ({
  product,
  isWishlisted,
  onToggleWishlist,
  onAddToCart,
  onSelectProduct,
}) => {
  const [justAdded, setJustAdded] = useState(false);
  const [imgSrc, setImgSrc] = useState(product.image);

  const handleAddClick = (e) => {
    e.stopPropagation();
    onAddToCart(product, 1, product.sizes ? product.sizes[0] : 'Standard');
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1100);
  };

  const handleWishlistClick = (e) => {
    e.stopPropagation();
    onToggleWishlist(product.id);
  };

  return (
    <article className="product-card">
      <div
        className="product-card-media"
        onClick={() => onSelectProduct(product)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.key === 'Enter' && onSelectProduct(product)}
      >
        <img
          src={imgSrc}
          alt={product.name}
          loading="lazy"
          onError={() => setImgSrc(createFallbackIllustration(product.name, product.material))}
        />

        {/* Editorial Ribbons */}
        <div className="product-badges">
          {product.isNew && <span className="badge-pill gold">New Arrival</span>}
          {product.isBestSeller && <span className="badge-pill">Best Seller</span>}
          {product.material === 'Muted Rose Gold' && (
            <span className="badge-pill rose">Rose Gold</span>
          )}
        </div>

        {/* Wishlist Heart */}
        <button
          type="button"
          className={`wishlist-card-btn ${isWishlisted ? 'active' : ''}`}
          onClick={handleWishlistClick}
          aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          title={isWishlisted ? 'Saved in Wishlist' : 'Add to Wishlist'}
        >
          <svg
            width="17"
            height="17"
            viewBox="0 0 24 24"
            fill={isWishlisted ? 'currentColor' : 'none'}
            stroke="currentColor"
            strokeWidth="1.8"
          >
            <path
              d="M12 20.5s-7-4.5-9.2-9.1C1.3 8.2 3.3 5 6.8 5c2 0 3.6 1 5.2 2.7C13.6 6 15.2 5 17.2 5c3.5 0 5.5 3.2 4 6.4-2.2 4.6-9.2 9.1-9.2 9.1z"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>

      <div className="product-card-body">
        <div className="product-card-meta">
          <span>{product.category}</span>
          <span className="product-rating">
            ★ {product.rating.toFixed(1)}
          </span>
        </div>

        <h3
          className="product-card-title"
          onClick={() => onSelectProduct(product)}
        >
          {product.name}
        </h3>

        <p className="product-card-desc">{product.description}</p>

        <div className="product-card-footer">
          <span className="product-price">
            ${product.price.toLocaleString()}
          </span>

          <button
            type="button"
            className={`add-cart-mini-btn ${justAdded ? 'added' : ''}`}
            onClick={handleAddClick}
          >
            {justAdded ? '✓ Added' : '+ Add to Cart'}
          </button>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
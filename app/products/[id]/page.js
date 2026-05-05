"use client";

import { useState } from 'react';
import { useParams } from 'next/navigation';
import ProductCard from '@/components/ProductCard';
import { products } from '@/data/products';
import { useStore } from '@/context/StoreContext';
import styles from './page.module.css';

export default function ProductPage() {
  const params = useParams();
  const product = products.find(p => p.id === params.id);
  const { addToCart, toggleWishlist, wishlist } = useStore();

  const [selectedSize, setSelectedSize] = useState('');
  const [selectedImage, setSelectedImage] = useState(0);
  const [addedMsg, setAddedMsg] = useState(false);
  const [sizeError, setSizeError] = useState(false);

  if (!product) return <div style={{ padding: '8rem 2rem' }}>Product not found.</div>;

  const isWishlisted = wishlist.some(item => item.id === product.id);
  const recommendations = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .sort(() => 0.5 - Math.random())
    .slice(0, 4);
  const discount = Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100);

  const handleAddToCart = () => {
    if (!selectedSize) {
      setSizeError(true);
      return;
    }
    addToCart(product, selectedSize);
    setAddedMsg(true);
    setSizeError(false);
    setTimeout(() => setAddedMsg(false), 2000);
  };

  return (
    <main>
      <div className={`${styles.page} container`}>
        {/* Image Gallery */}
        <div className={styles.gallery}>
          <div className={styles.thumbnails}>
            {product.images.map((img, i) => (
              <button key={i} className={`${styles.thumb} ${selectedImage === i ? styles.thumbActive : ''}`} onClick={() => setSelectedImage(i)}>
                <img src={img} alt={`${product.name} ${i + 1}`} />
              </button>
            ))}
          </div>
          <div className={styles.mainImage}>
            <img src={product.images[selectedImage]} alt={product.name} />
            {discount > 0 && <span className={styles.discountBadge}>-{discount}% OFF</span>}
          </div>
        </div>

        {/* Product Info */}
        <div className={styles.info}>
          <p className={styles.category}>{product.category.toUpperCase()} / {product.subCategory?.toUpperCase()}</p>
          <h1 className={styles.title}>{product.name}</h1>
          
          <div className={styles.prices}>
            <span className={styles.price}>${product.price}</span>
            {product.compareAtPrice > product.price && (
              <span className={styles.comparePrice}>${product.compareAtPrice}</span>
            )}
          </div>

          <p className={styles.description}>{product.description}</p>

          {/* Size Selector */}
          <div className={styles.sizeSection}>
            <p className={styles.sizeLabel}>SELECT SIZE {sizeError && <span className={styles.sizeError}>— Please select a size</span>}</p>
            <div className={styles.sizes}>
              {product.sizes.map(size => (
                <button
                  key={size}
                  className={`${styles.sizeBtn} ${selectedSize === size ? styles.sizeActive : ''}`}
                  onClick={() => { setSelectedSize(size); setSizeError(false); }}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className={styles.actions}>
            <button className={styles.addToCartBtn} onClick={handleAddToCart}>
              {addedMsg ? '✓ ADDED TO CART' : 'ADD TO CART'}
            </button>
            <button className={`${styles.wishlistBtn} ${isWishlisted ? styles.wishlisted : ''}`} onClick={() => toggleWishlist(product)}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill={isWishlisted ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
              </svg>
            </button>
          </div>

          <div className={styles.features}>
            <p>✓ Free shipping on orders over $150</p>
            <p>✓ Easy 30-day returns</p>
            <p>✓ 100% authentic products</p>
          </div>
        </div>
      </div>

      {/* Recommendations */}
      {recommendations.length > 0 && (
        <section className="section">
          <div className="container">
            <h2 className={styles.recoTitle}>YOU MAY ALSO LIKE</h2>
            <div className={styles.recoGrid}>
              {recommendations.map(p => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}

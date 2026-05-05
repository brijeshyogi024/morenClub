"use client";

import React from 'react';
import Link from 'next/link';
import { useStore } from '@/context/StoreContext';
import styles from './ProductCard.module.css';

const ProductCard = ({ product }) => {
  const { toggleWishlist, wishlist, addToCart } = useStore();
  const isWishlisted = wishlist.some(item => item.id === product.id);

  return (
    <div className={styles.card}>
      <div className={styles.imgContainer}>
        <Link href={`/products/${product.id}`}>
          <img src={product.images[0]} alt={product.name} className={styles.mainImg} />
        </Link>
        
        {product.isNew && <span className={styles.tag}>NEW</span>}
        {product.compareAtPrice > product.price && (
          <span className={styles.discountTag}>
            -{Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100)}%
          </span>
        )}

        <button 
          className={`${styles.wishlistBtn} ${isWishlisted ? styles.active : ''}`}
          onClick={() => toggleWishlist(product)}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill={isWishlisted ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
        </button>

        <div className={styles.quickAdd}>
          <button onClick={() => addToCart(product, product.sizes[0])}>QUICK ADD</button>
        </div>
      </div>

      <div className={styles.info}>
        <Link href={`/products/${product.id}`}>
          <h3 className={styles.name}>{product.name}</h3>
        </Link>
        <div className={styles.priceContainer}>
          <span className={styles.price}>${product.price}</span>
          {product.compareAtPrice > product.price && (
            <span className={styles.comparePrice}>${product.compareAtPrice}</span>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;

"use client";

import Link from 'next/link';
import ProductCard from '@/components/ProductCard';
import { useStore } from '@/context/StoreContext';
import styles from './page.module.css';

export default function WishlistPage() {
  const { wishlist } = useStore();

  return (
    <main>
      <div className={`${styles.page} container`}>
        <div className={styles.header}>
          <h1>MY WISHLIST</h1>
          <p>{wishlist.length} {wishlist.length === 1 ? 'item' : 'items'}</p>
        </div>

        {wishlist.length === 0 ? (
          <div className={styles.empty}>
            <div className={styles.emptyIcon}>♡</div>
            <h2>Your wishlist is empty</h2>
            <p>Save items you love for later.</p>
            <Link href="/" className={styles.shopBtn}>EXPLORE PRODUCTS</Link>
          </div>
        ) : (
          <div className={styles.grid}>
            {wishlist.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}

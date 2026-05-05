"use client";

import { useState, useEffect } from 'react';
import { useParams, useSearchParams } from 'next/navigation';
import ProductCard from '@/components/ProductCard';
import { products } from '@/data/products';
import styles from './page.module.css';

const categoryMeta = {
  men: { title: "MEN'S COLLECTION", banner: "https://images.unsplash.com/photo-1523398264427-a1bd83e1c063?auto=format&fit=crop&q=80&w=1920" },
  women: { title: "WOMEN'S COLLECTION", banner: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&q=80&w=1920" },
  sneakers: { title: "SNEAKERS", banner: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=1920" },
};

export default function CollectionPage() {
  const params = useParams();
  const searchParams = useSearchParams();
  const category = params.category;
  const sub = searchParams.get('sub');

  const [sortBy, setSortBy] = useState('default');
  const [filterSize, setFilterSize] = useState('');
  const [visibleCount, setVisibleCount] = useState(8);
  const [isLoading, setIsLoading] = useState(false);

  const meta = categoryMeta[category] || { title: category?.toUpperCase(), banner: "" };

  // Filter products
  let filtered = products.filter(p => p.category === category);
  if (sub) filtered = filtered.filter(p => p.subCategory === sub);
  if (filterSize) filtered = filtered.filter(p => p.sizes.includes(filterSize));

  // Sort
  if (sortBy === 'price-asc') filtered = [...filtered].sort((a, b) => a.price - b.price);
  if (sortBy === 'price-desc') filtered = [...filtered].sort((a, b) => b.price - a.price);
  if (sortBy === 'newest') filtered = [...filtered].filter(p => p.isNew);

  const visible = filtered.slice(0, visibleCount);

  const loadMore = () => {
    setIsLoading(true);
    setTimeout(() => {
      setVisibleCount(prev => prev + 4);
      setIsLoading(false);
    }, 600);
  };

  return (
    <main>
      {/* Banner */}
      <div className={styles.banner} style={{ backgroundImage: `url(${meta.banner})` }}>
        <div className={styles.bannerOverlay}></div>
        <h1>{meta.title}</h1>
      </div>

      <div className="container">
        {/* Filters & Sort */}
        <div className={styles.toolbar}>
          <p className={styles.count}>{filtered.length} products</p>
          <div className={styles.controls}>
            <select value={filterSize} onChange={e => setFilterSize(e.target.value)} className={styles.select}>
              <option value="">All Sizes</option>
              <option value="XS">XS</option>
              <option value="S">S</option>
              <option value="M">M</option>
              <option value="L">L</option>
              <option value="XL">XL</option>
              <option value="XXL">XXL</option>
            </select>
            <select value={sortBy} onChange={e => setSortBy(e.target.value)} className={styles.select}>
              <option value="default">Sort By</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="newest">Newest First</option>
            </select>
          </div>
        </div>

        {/* Product Grid */}
        <div className={styles.grid}>
          {visible.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {filtered.length === 0 && (
          <div className={styles.empty}>
            <p>No products found. Try different filters.</p>
          </div>
        )}

        {/* Load More */}
        {visibleCount < filtered.length && (
          <div className={styles.loadMoreContainer}>
            <button className={styles.loadMoreBtn} onClick={loadMore} disabled={isLoading}>
              {isLoading ? 'LOADING...' : 'LOAD MORE'}
            </button>
          </div>
        )}
      </div>

      <div style={{ height: '8rem' }}></div>
    </main>
  );
}

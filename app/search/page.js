"use client";

import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { products } from '@/data/products';
import ProductCard from '@/components/ProductCard';
import styles from './page.module.css';

function SearchContent() {
  const searchParams = useSearchParams();
  const query = searchParams.get('q')?.toLowerCase() || '';

  const results = products.filter(p => 
    p.name.toLowerCase().includes(query) || 
    p.category.toLowerCase().includes(query) ||
    p.subCategory?.toLowerCase().includes(query) ||
    p.description.toLowerCase().includes(query)
  );

  return (
    <div className={`${styles.page} container`}>
      <div className={styles.header}>
        <h1>SEARCH RESULTS</h1>
        <p>Showing results for &quot;{query}&quot;</p>
      </div>

      {results.length === 0 ? (
        <div className={styles.empty}>
          <div className={styles.emptyIcon}>🔍</div>
          <h2>No results found</h2>
          <p>Try checking your spelling or use more general terms.</p>
        </div>
      ) : (
        <div className={styles.grid}>
          {results.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}

export default function SearchPage() {
  return (
    <main>
      <Suspense fallback={<div className={`${styles.page} container`} style={{ textAlign: 'center' }}>Loading...</div>}>
        <SearchContent />
      </Suspense>
    </main>
  );
}

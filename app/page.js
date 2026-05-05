"use client";

import Hero from "@/components/Hero";
import { CategoryGrid, FeaturesBar } from "@/components/HomeSections";
import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";
import styles from "./page.module.css";

export default function Home() {
  const latestProducts = products.filter(p => p.isNew).slice(0, 8);
  const trendingProducts = products.filter(p => p.trending && !latestProducts.find(lp => lp.id === p.id)).slice(0, 4);

  return (
    <main>
      <Hero />
      <FeaturesBar />
      <CategoryGrid />
      
      <section className="section">
        <div className="container">
          <div className={styles.sectionHeader}>
            <h2>LATEST DROPS</h2>
            <p>The freshest arrivals in streetwear, curated just for you.</p>
          </div>
          
          <div className={styles.productGrid}>
            {latestProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ backgroundColor: 'var(--bg-secondary)' }}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <h2>TRENDING NOW</h2>
            <p>Most loved styles by the Moren Club community.</p>
          </div>
          
          <div className={styles.productGrid}>
            {trendingProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

"use client";

import React from 'react';
import Link from 'next/link';
import styles from './HomeSections.module.css';

export const FeaturesBar = () => {
  const features = [
    { icon: "🚚", title: "FREE SHIPPING", desc: "On all orders over $150" },
    { icon: "🔄", title: "EASY RETURNS", desc: "30-day return policy" },
    { icon: "💰", title: "CASHBACK OFFERS", desc: "Up to 10% on every order" },
    { icon: "🛡️", title: "SECURE PAYMENT", desc: "100% secure payment gateway" }
  ];

  return (
    <div className={styles.featuresBar}>
      <div className={`${styles.featuresContainer} container`}>
        {features.map((f, i) => (
          <div key={i} className={styles.featureItem}>
            <span className={styles.featureIcon}>{f.icon}</span>
            <div className={styles.featureText}>
              <h4>{f.title}</h4>
              <p>{f.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export const CategoryGrid = () => {
  const categories = [
    { name: "T-SHIRTS", img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&q=80&w=800", link: "/collections/men?sub=t-shirts" },
    { name: "SNEAKERS", img: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&q=80&w=800", link: "/collections/sneakers" },
    { name: "JOGGERS", img: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&q=80&w=800", link: "/collections/men?sub=joggers" },
    { name: "JACKETS", img: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&q=80&w=800", link: "/collections/men?sub=jackets" }
  ];

  return (
    <section className="section">
      <div className="container">
        <h2 className={styles.sectionTitle}>SHOP BY CATEGORY</h2>
        <div className={styles.categoryGrid}>
          {categories.map((cat, i) => (
            <Link href={cat.link} key={i} className={styles.categoryCard}>
              <div className={styles.categoryImg} style={{ backgroundImage: `url(${cat.img})` }}></div>
              <div className={styles.categoryOverlay}>
                <h3>{cat.name}</h3>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

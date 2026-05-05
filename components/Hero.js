"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import styles from './Hero.module.css';

const heroImages = [
  "https://images.unsplash.com/photo-1523398264427-a1bd83e1c063?auto=format&fit=crop&q=80&w=1920",
  "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&q=80&w=1920",
  "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&q=80&w=1920",
  "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&q=80&w=1920"
];

const Hero = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className={styles.hero}>
      {heroImages.map((img, index) => (
        <div 
          key={index} 
          className={`${styles.slide} ${index === current ? styles.active : ''}`}
          style={{ backgroundImage: `url(${img})` }}
        >
          <div className={styles.overlay}></div>
        </div>
      ))}

      <div className={`${styles.content} container`}>
        <h1 className="animate-fade-up">REDEFINE YOUR<br />STREET STYLE</h1>
        <p className="animate-fade-up" style={{ animationDelay: '0.2s' }}>
          Explore the new collection of premium streetwear designed for the modern urban lifestyle.
        </p>
        <div className={`${styles.actions} animate-fade-up`} style={{ animationDelay: '0.4s' }}>
          <Link href="/collections/men" className={styles.primaryBtn}>SHOP MEN</Link>
          <Link href="/collections/women" className={styles.secondaryBtn}>SHOP WOMEN</Link>
        </div>
      </div>

      <div className={styles.indicators}>
        {heroImages.map((_, index) => (
          <button 
            key={index} 
            className={`${styles.dot} ${index === current ? styles.dotActive : ''}`}
            onClick={() => setCurrent(index)}
          ></button>
        ))}
      </div>
    </section>
  );
};

export default Hero;

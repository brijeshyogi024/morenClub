"use client";

import { useState } from 'react';
import StaticPage from '@/components/StaticPage';
import styles from './page.module.css';

export default function CareersPage() {
  const [applied, setApplied] = useState(false);

  const handleApply = (e) => {
    e.preventDefault();
    setApplied(true);
    setTimeout(() => setApplied(false), 3000);
  };

  return (
    <StaticPage title="CAREERS AT MOREN">
      <p style={{ textAlign: 'center', marginBottom: '4rem' }}>
        We are always looking for driven, creative individuals to join our growing team. Check out our open positions below.
      </p>

      <div className={styles.jobList}>
        <div className={styles.jobCard}>
          <h3>Senior Menswear Designer</h3>
          <p>Mumbai, India · Full-Time</p>
          <button onClick={() => document.getElementById('applyForm').scrollIntoView({ behavior: 'smooth' })}>Apply</button>
        </div>
        <div className={styles.jobCard}>
          <h3>E-Commerce Manager</h3>
          <p>Remote · Full-Time</p>
          <button onClick={() => document.getElementById('applyForm').scrollIntoView({ behavior: 'smooth' })}>Apply</button>
        </div>
        <div className={styles.jobCard}>
          <h3>Retail Store Manager</h3>
          <p>Pune, India · Full-Time</p>
          <button onClick={() => document.getElementById('applyForm').scrollIntoView({ behavior: 'smooth' })}>Apply</button>
        </div>
      </div>

      <div id="applyForm" className={styles.applySection}>
        <h2>Submit Your Application</h2>
        {applied ? (
          <div className={styles.successMsg}>
            ✓ Application submitted successfully! We will be in touch.
          </div>
        ) : (
          <form className={styles.form} onSubmit={handleApply}>
            <input type="text" placeholder="Full Name" required />
            <input type="email" placeholder="Email Address" required />
            <select required>
              <option value="">Select Position</option>
              <option value="designer">Senior Menswear Designer</option>
              <option value="ecommerce">E-Commerce Manager</option>
              <option value="retail">Retail Store Manager</option>
              <option value="general">General Application</option>
            </select>
            <input type="text" placeholder="Portfolio / LinkedIn URL" required />
            <textarea placeholder="Tell us why you'd be a great fit" rows="4" required></textarea>
            <button type="submit">SUBMIT APPLICATION</button>
          </form>
        )}
      </div>
    </StaticPage>
  );
}

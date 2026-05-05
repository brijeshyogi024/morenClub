"use client";

import { useState } from 'react';
import StaticPage from '@/components/StaticPage';
import styles from './page.module.css';

export default function TrackOrderPage() {
  const [orderId, setOrderId] = useState('');
  const [email, setEmail] = useState('');
  const [isTracking, setIsTracking] = useState(false);
  const [status, setStatus] = useState(null);

  const handleTrack = (e) => {
    e.preventDefault();
    setIsTracking(true);
    setStatus(null);

    // Simulate API call
    setTimeout(() => {
      setIsTracking(false);
      // Randomize status for demo purposes, or default to Shipped
      const statuses = ['processing', 'shipped', 'delivered'];
      const randomStatus = statuses[Math.floor(Math.random() * statuses.length)];
      setStatus(randomStatus);
    }, 1500);
  };

  return (
    <StaticPage title="TRACK ORDER">
      <div className={styles.container}>
        <p className={styles.intro}>
          Enter your Order ID and Email Address below to track the status of your shipment. You can find your Order ID in your confirmation email.
        </p>

        <form className={styles.form} onSubmit={handleTrack}>
          <div className={styles.formRow}>
            <div className={styles.field}>
              <label>Order ID</label>
              <input 
                type="text" 
                required 
                placeholder="e.g. MC-123456789" 
                value={orderId}
                onChange={(e) => setOrderId(e.target.value)}
              />
            </div>
            <div className={styles.field}>
              <label>Email Address</label>
              <input 
                type="email" 
                required 
                placeholder="your@email.com" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>
          <button type="submit" className={styles.btn} disabled={isTracking}>
            {isTracking ? 'LOCATING PACKAGE...' : 'TRACK ORDER'}
          </button>
        </form>

        {status && (
          <div className={styles.resultContainer}>
            <h3>Order Status: {orderId}</h3>
            
            <div className={styles.timeline}>
              <div className={`${styles.step} ${status === 'processing' || status === 'shipped' || status === 'delivered' ? styles.active : ''}`}>
                <div className={styles.icon}>📦</div>
                <div className={styles.text}>Processing</div>
              </div>
              <div className={`${styles.line} ${status === 'shipped' || status === 'delivered' ? styles.activeLine : ''}`}></div>
              
              <div className={`${styles.step} ${status === 'shipped' || status === 'delivered' ? styles.active : ''}`}>
                <div className={styles.icon}>🚚</div>
                <div className={styles.text}>Shipped</div>
              </div>
              <div className={`${styles.line} ${status === 'delivered' ? styles.activeLine : ''}`}></div>
              
              <div className={`${styles.step} ${status === 'delivered' ? styles.active : ''}`}>
                <div className={styles.icon}>🏠</div>
                <div className={styles.text}>Delivered</div>
              </div>
            </div>

            <div className={styles.statusDetail}>
              {status === 'processing' && <p>Your order is currently being prepared at our warehouse. You will receive an email with a tracking link once it ships.</p>}
              {status === 'shipped' && <p>Your order is on the way! It is currently in transit to the destination facility.</p>}
              {status === 'delivered' && <p>Your order was successfully delivered. Enjoy your new gear!</p>}
            </div>
          </div>
        )}
      </div>
    </StaticPage>
  );
}

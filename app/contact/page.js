"use client";

import { useState } from 'react';
import StaticPage from '@/components/StaticPage';
import styles from './page.module.css';

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <StaticPage title="CONTACT US">
      <div className={styles.container}>
        {/* Contact Info */}
        <div className={styles.info}>
          <h2>Get In Touch</h2>
          <p>Have a question about an order, our products, or just want to say hi? Fill out the form or reach us directly below.</p>
          
          <div className={styles.details}>
            <div className={styles.detailItem}>
              <strong>Email:</strong>
              <a href="mailto:support@morenclub.com">support@morenclub.com</a>
            </div>

          </div>

          <div className={styles.socials}>
            <strong>Follow Us:</strong>
            <div className={styles.socialLinks}>
              <a href="#">Instagram</a>
              <a href="#">Twitter</a>
              <a href="#">Facebook</a>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className={styles.formContainer}>
          {submitted ? (
            <div className={styles.successMessage}>
              <div className={styles.checkIcon}>✓</div>
              <h3>Message Sent!</h3>
              <p>Thanks for reaching out. Our support team will get back to you within 24-48 hours.</p>
              <button onClick={() => setSubmitted(false)} className={styles.resetBtn}>SEND ANOTHER MESSAGE</button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className={styles.form}>
              <div className={styles.field}>
                <label>Name</label>
                <input type="text" required placeholder="John Doe" />
              </div>
              <div className={styles.field}>
                <label>Email</label>
                <input type="email" required placeholder="john@example.com" />
              </div>
              <div className={styles.field}>
                <label>Message</label>
                <textarea required rows="6" placeholder="How can we help you?"></textarea>
              </div>
              <button type="submit" className={styles.submitBtn}>SEND MESSAGE</button>
            </form>
          )}
        </div>
      </div>
    </StaticPage>
  );
}

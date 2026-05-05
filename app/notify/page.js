"use client";

import { useState } from 'react';
import StaticPage from '@/components/StaticPage';

export default function NotifyPage() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubscribed(true);
  };

  return (
    <StaticPage title="GET NOTIFIED">
      <div style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto' }}>
        <p style={{ marginBottom: '2rem' }}>
          Don't miss out on our limited edition drops. Sign up for our SMS and Email alerts to get exclusive early access before the public release.
        </p>

        {subscribed ? (
          <div style={{ background: '#e8f5e9', color: '#2e7d32', padding: '1.5rem', borderRadius: '4px', fontWeight: '600' }}>
            ✓ You are on the list. Keep an eye on your inbox.
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '0.5rem', flexDirection: 'column' }}>
            <input 
              type="email" 
              placeholder="Enter your email" 
              required 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={{ padding: '1rem', border: '1px solid var(--border)', background: 'var(--bg-primary)', color: 'var(--text-primary)' }}
            />
            <button 
              type="submit"
              style={{ padding: '1rem', background: 'var(--text-primary)', color: '#fff', border: 'none', fontWeight: '700', cursor: 'pointer' }}
            >
              SUBSCRIBE
            </button>
          </form>
        )}
      </div>
    </StaticPage>
  );
}

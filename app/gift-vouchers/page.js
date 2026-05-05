"use client";

import { useState } from 'react';
import StaticPage from '@/components/StaticPage';
import styles from './page.module.css';
import { useStore } from '@/context/StoreContext';

export default function GiftVouchersPage() {
  const [amount, setAmount] = useState(50);
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [added, setAdded] = useState(false);
  const { addToCart } = useStore();

  const handleAddToCart = (e) => {
    e.preventDefault();
    const voucherProduct = {
      id: `voucher-${amount}`,
      name: `Moren Club Gift Voucher - $${amount}`,
      price: amount,
      compareAtPrice: amount,
      description: `Gift voucher for $${amount}. To: ${email}. Message: ${message}`,
      category: 'accessories',
      sizes: ['One Size'],
      images: ['https://images.unsplash.com/photo-1607083206869-4c7672e72a8a?auto=format&fit=crop&q=80&w=800'],
      isNew: false,
      trending: false
    };
    
    addToCart(voucherProduct, 'One Size');
    setAdded(true);
    setTimeout(() => setAdded(false), 3000);
  };

  return (
    <StaticPage title="GIFT VOUCHERS">
      <p style={{ textAlign: 'center', marginBottom: '3rem' }}>
        Give the gift of choice. Our digital gift vouchers are delivered instantly by email and contain instructions to redeem them at checkout.
      </p>

      <div className={styles.voucherContainer}>
        <div className={styles.preview}>
          <div className={styles.card}>
            <h3>MOREN CLUB</h3>
            <div className={styles.amount}>${amount}</div>
            <p>DIGITAL GIFT CARD</p>
          </div>
        </div>

        <form className={styles.form} onSubmit={handleAddToCart}>
          <div className={styles.amountSelector}>
            {[25, 50, 100, 200, 500].map(val => (
              <button 
                type="button" 
                key={val} 
                className={amount === val ? styles.active : ''}
                onClick={() => setAmount(val)}
              >
                ${val}
              </button>
            ))}
          </div>

          <input 
            type="email" 
            placeholder="Recipient's Email" 
            required 
            value={email}
            onChange={e => setEmail(e.target.value)}
          />
          <textarea 
            placeholder="Personal Message (Optional)" 
            rows="3"
            value={message}
            onChange={e => setMessage(e.target.value)}
          ></textarea>

          <button type="submit" className={styles.submitBtn}>
            {added ? '✓ ADDED TO CART' : `ADD TO CART - $${amount}`}
          </button>
        </form>
      </div>
    </StaticPage>
  );
}

"use client";

import { useState } from 'react';
import Link from 'next/link';
import { useStore } from '@/context/StoreContext';
import styles from './page.module.css';

const COUPONS = { 'MOREN10': 10, 'STREET20': 20, 'NEWDROP': 15 };

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity } = useStore();
  const [coupon, setCoupon] = useState('');
  const [discount, setDiscount] = useState(0);
  const [couponMsg, setCouponMsg] = useState('');

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const shipping = subtotal >= 150 ? 0 : 12;
  const discountAmt = (subtotal * discount) / 100;
  const total = subtotal - discountAmt + shipping;

  const applyCoupon = () => {
    const pct = COUPONS[coupon.toUpperCase()];
    if (pct) {
      setDiscount(pct);
      setCouponMsg(`🎉 ${pct}% discount applied!`);
    } else {
      setDiscount(0);
      setCouponMsg('❌ Invalid coupon code.');
    }
  };

  if (cart.length === 0) {
    return (
      <main>
        <div className={styles.emptyState}>
          <div className={styles.emptyIcon}>🛍️</div>
          <h2>Your cart is empty</h2>
          <p>Looks like you haven&apos;t added anything yet.</p>
          <Link href="/" className={styles.shopBtn}>CONTINUE SHOPPING</Link>
        </div>
      </main>
    );
  }

  return (
    <main>
      <div className="container" style={{ padding: '8rem 2rem' }}>
        <h1 className={styles.title}>YOUR CART</h1>

        <div className={styles.layout}>
          {/* Cart Items */}
          <div className={styles.items}>
            {cart.map((item, i) => (
              <div key={`${item.id}-${item.size}`} className={styles.cartItem}>
                <div className={styles.itemImg}>
                  <img src={item.images[0]} alt={item.name} />
                </div>
                <div className={styles.itemInfo}>
                  <h3>{item.name}</h3>
                  <p className={styles.itemSize}>Size: {item.size}</p>
                  <p className={styles.itemPrice}>${item.price}</p>
                </div>
                <div className={styles.itemQty}>
                  <button onClick={() => updateQuantity(item.id, item.size, item.quantity - 1)} disabled={item.quantity <= 1}>−</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.id, item.size, item.quantity + 1)}>+</button>
                </div>
                <p className={styles.itemTotal}>${(item.price * item.quantity).toFixed(2)}</p>
                <button className={styles.removeBtn} onClick={() => removeFromCart(item.id, item.size)}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="3,6 5,6 21,6"></polyline>
                    <path d="M19,6l-1,14H6L5,6"></path>
                    <path d="M10,11v6"></path><path d="M14,11v6"></path>
                    <path d="M9,6V4h6v2"></path>
                  </svg>
                </button>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className={styles.summary}>
            <h2>ORDER SUMMARY</h2>

            <div className={styles.couponBox}>
              <input
                type="text"
                placeholder="Coupon code"
                value={coupon}
                onChange={e => setCoupon(e.target.value)}
              />
              <button onClick={applyCoupon}>APPLY</button>
            </div>
            {couponMsg && <p className={`${styles.couponMsg} ${discount > 0 ? styles.success : styles.error}`}>{couponMsg}</p>}
            <p className={styles.couponHint}>Try: MOREN10 · STREET20 · NEWDROP</p>

            <div className={styles.breakdown}>
              <div><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
              {discount > 0 && <div className={styles.discountRow}><span>Discount ({discount}%)</span><span>-${discountAmt.toFixed(2)}</span></div>}
              <div><span>Shipping</span><span>{shipping === 0 ? 'FREE' : `$${shipping}`}</span></div>
              <div className={styles.totalRow}><span>TOTAL</span><span>${total.toFixed(2)}</span></div>
            </div>

            <Link href="/checkout" className={styles.checkoutBtn}>
              PROCEED TO CHECKOUT →
            </Link>
            <Link href="/" className={styles.continueLink}>← Continue Shopping</Link>
          </div>
        </div>
      </div>
    </main>
  );
}

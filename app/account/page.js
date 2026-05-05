"use client";

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { auth } from '@/lib/firebase';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import styles from './page.module.css';

const MOCK_ORDERS = [
  { id: 'MC-8A7B9C', date: 'May 02, 2026', total: 120.00, status: 'Shipped' },
  { id: 'MC-2D3F4E', date: 'April 15, 2026', total: 45.00, status: 'Delivered' }
];

export default function AccountPage() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
      } else {
        router.push('/auth');
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, [router]);

  const handleLogout = async () => {
    await signOut(auth);
    router.push('/');
  };

  if (loading) {
    return <div className={styles.loading}>Loading your account...</div>;
  }

  if (!user) return null;

  return (
    <main className={`${styles.page} container`}>
      <div className={styles.header}>
        <h1>MY ACCOUNT</h1>
        <button onClick={handleLogout} className={styles.logoutBtn}>LOG OUT</button>
      </div>

      <div className={styles.dashboard}>
        {/* Sidebar / Profile Info */}
        <div className={styles.profileColumn}>
          <div className={styles.card}>
            <h3>PROFILE INFO</h3>
            <div className={styles.profileAvatar}>
              {user.email.charAt(0).toUpperCase()}
            </div>
            <p className={styles.userEmail}>{user.email}</p>
            <p className={styles.userSince}>Member since 2026</p>
          </div>

          <div className={styles.card}>
            <h3>SAVED ADDRESSES</h3>
            <div className={styles.addressBox}>
              <p><strong>Primary Address</strong></p>
              <p>123 Streetwear Lane</p>
              <p>Bandra West</p>
              <p>Mumbai, MH 400050</p>
              <p>India</p>
              <button className={styles.editBtn}>EDIT</button>
            </div>
            <button className={styles.addAddressBtn}>+ ADD NEW ADDRESS</button>
          </div>
        </div>

        {/* Order History */}
        <div className={styles.mainColumn}>
          <div className={styles.card}>
            <h3>ORDER HISTORY</h3>
            {MOCK_ORDERS.length > 0 ? (
              <table className={styles.orderTable}>
                <thead>
                  <tr>
                    <th>ORDER ID</th>
                    <th>DATE</th>
                    <th>STATUS</th>
                    <th>TOTAL</th>
                  </tr>
                </thead>
                <tbody>
                  {MOCK_ORDERS.map(order => (
                    <tr key={order.id}>
                      <td><a href={`/track-order?id=${order.id}`}>{order.id}</a></td>
                      <td>{order.date}</td>
                      <td><span className={`${styles.statusBadge} ${styles[order.status.toLowerCase()]}`}>{order.status}</span></td>
                      <td>${order.total.toFixed(2)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <div className={styles.emptyOrders}>
                <p>You haven't placed any orders yet.</p>
                <a href="/collections/men" className={styles.shopBtn}>START SHOPPING</a>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}

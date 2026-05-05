import Link from 'next/link';
import StaticPage from '@/components/StaticPage';
import { stores } from '@/data/stores';
import styles from './page.module.css';

export default function StoresDirectoryPage() {
  return (
    <StaticPage title="OUR STORES">
      <p style={{ textAlign: 'center', marginBottom: '4rem' }}>
        Experience Moren Club in person. Find your nearest location below.
      </p>

      <div className={styles.grid}>
        {stores.map(store => (
          <div key={store.id} className={styles.storeCard}>
            <div className={styles.imgContainer}>
              <img src={store.image} alt={store.name} />
            </div>
            <div className={styles.info}>
              <h2>{store.city}</h2>
              <h3>{store.name}</h3>
              <p>{store.address}</p>
              <Link href={`/stores/${store.id}`} className={styles.btn}>
                VIEW DETAILS
              </Link>
            </div>
          </div>
        ))}
      </div>
    </StaticPage>
  );
}

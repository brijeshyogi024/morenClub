import { stores } from '@/data/stores';
import styles from './page.module.css';

export default function StoreDetailPage({ params }) {
  const store = stores.find(s => s.id === params.city);

  if (!store) {
    return (
      <main className="container" style={{ padding: '8rem 0', textAlign: 'center' }}>
        <h1>Store Not Found</h1>
      </main>
    );
  }

  return (
    <main>
      <div className={styles.banner}>
        <img src={store.image} alt={store.name} />
        <div className={styles.overlay}>
          <div className="container">
            <h1 className={styles.title}>{store.name}</h1>
            <p className={styles.city}>{store.city}</p>
          </div>
        </div>
      </div>

      <div className={`container ${styles.content}`}>
        <div className={styles.details}>
          <div className={styles.detailBlock}>
            <h3>Address</h3>
            <p>{store.address}</p>
          </div>
          
          <div className={styles.detailBlock}>
            <h3>Opening Hours</h3>
            <p>{store.hours}</p>
          </div>

          <div className={styles.detailBlock}>
            <h3>Contact</h3>
            <p>{store.phone}</p>
          </div>

          <div className={styles.amenities}>
            <h3>Store Amenities</h3>
            <ul>
              <li>✓ In-store exclusive drops</li>
              <li>✓ Personal styling appointments</li>
              <li>✓ Upcycling drop-off point</li>
              <li>✓ Free WiFi</li>
            </ul>
          </div>
        </div>

        <div className={styles.mapContainer}>
          <iframe 
            src={store.mapUrl} 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen="" 
            loading="lazy"
          ></iframe>
        </div>
      </div>
    </main>
  );
}

export function generateStaticParams() {
  return stores.map((store) => ({
    city: store.id,
  }));
}

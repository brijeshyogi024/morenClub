import styles from './StaticPage.module.css';

export default function StaticPage({ title, children }) {
  return (
    <main className={styles.main}>
      <div className="container">
        <div className={styles.header}>
          <h1>{title}</h1>
        </div>
        <div className={styles.content}>
          {children}
        </div>
      </div>
    </main>
  );
}

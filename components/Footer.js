import Link from 'next/link';
import styles from './Footer.module.css';

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.grid}>
          {/* Company */}
          <div className={styles.column}>
            <h4>COMPANY</h4>
            <ul>
              <li><Link href="/about">About Us</Link></li>
              <li><Link href="/investor-relations">Investor Relations</Link></li>
              <li><Link href="/gift-vouchers">Gift Vouchers</Link></li>
              <li><Link href="/community">Community Initiatives</Link></li>
            </ul>
          </div>

          {/* More Info */}
          <div className={styles.column}>
            <h4>MORE INFO</h4>
            <ul>
              <li><Link href="/terms">Terms & Conditions</Link></li>
              <li><Link href="/privacy">Privacy Policy</Link></li>
              <li><Link href="/sitemap">Sitemap</Link></li>
              <li><Link href="/notify">Get Notified</Link></li>
              <li><Link href="/blog">Blogs</Link></li>
            </ul>
          </div>

          {/* Need Help */}
          <div className={styles.column}>
            <h4>NEED HELP</h4>
            <ul>
              <li><Link href="/contact">Contact Us</Link></li>
              <li><Link href="/track-order">Track Order</Link></li>
              <li><Link href="/returns-refunds">Returns & Refunds</Link></li>
              <li><Link href="/faqs">FAQs</Link></li>
              <li><Link href="/account">My Account</Link></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className={styles.newsletter}>
            <h4>STAY CONNECTED</h4>
            <p>Join the movement and get 15% off your first order.</p>
            <form className={styles.form}>
              <input type="email" placeholder="Enter your email" />
              <button type="submit">JOIN</button>
            </form>
          </div>
        </div>

        <div className={styles.bottom}>
          <div className={styles.logo}>
            <img src="/logo3.jpg" alt="Moren Club Logo" style={{ height: '60px', width: 'auto' }} />
          </div>
          <p>&copy; 2026 MOREN CLUB. ALL RIGHTS RESERVED.</p>
          <div className={styles.socials}>
            <a href="#">IG</a>
            <a href="#">TW</a>
            <a href="#">FB</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

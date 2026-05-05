import Link from 'next/link';
import StaticPage from '@/components/StaticPage';
import styles from './page.module.css';

export default function SitemapPage() {
  return (
    <StaticPage title="SITEMAP">
      <div className={styles.sitemapGrid}>
        <div>
          <h3>Shop</h3>
          <ul>
            <li><Link href="/collections/men">Men's Collection</Link></li>
            <li><Link href="/collections/women">Women's Collection</Link></li>
            <li><Link href="/collections/sneakers">Sneakers</Link></li>
          </ul>
        </div>
        <div>
          <h3>User</h3>
          <ul>
            <li><Link href="/auth">Login / Sign Up</Link></li>
            <li><Link href="/cart">Shopping Cart</Link></li>
            <li><Link href="/wishlist">Wishlist</Link></li>
          </ul>
        </div>
        <div>
          <h3>Company</h3>
          <ul>
            <li><Link href="/about">About Us</Link></li>
            <li><Link href="/investor-relations">Investor Relations</Link></li>
            <li><Link href="/careers">Careers</Link></li>
            <li><Link href="/gift-vouchers">Gift Vouchers</Link></li>
            <li><Link href="/community">Community Initiatives</Link></li>
          </ul>
        </div>
        <div>
          <h3>More Info</h3>
          <ul>
            <li><Link href="/terms">Terms & Conditions</Link></li>
            <li><Link href="/privacy">Privacy Policy</Link></li>
            <li><Link href="/blog">Blog</Link></li>
            <li><Link href="/notify">Get Notified</Link></li>
          </ul>
        </div>
        <div>
          <h3>Stores</h3>
          <ul>
            <li><Link href="/stores/mumbai">Mumbai Flagship</Link></li>
            <li><Link href="/stores/pune">Pune Store</Link></li>
            <li><Link href="/stores/bangalore">Bangalore Store</Link></li>
            <li><Link href="/stores/surat">Surat Store</Link></li>
            <li><Link href="/stores">View All Stores</Link></li>
          </ul>
        </div>
      </div>
    </StaticPage>
  );
}

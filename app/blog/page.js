import Link from 'next/link';
import StaticPage from '@/components/StaticPage';
import styles from './page.module.css';

const posts = [
  {
    id: 1,
    title: "The Evolution of Techwear in Urban Fashion",
    date: "October 12, 2026",
    excerpt: "How functional utility gear transformed into the defining aesthetic of modern streetwear.",
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 2,
    title: "Moren Club x Mumbai Street Artists",
    date: "September 28, 2026",
    excerpt: "A look inside our latest capsule collection designed in collaboration with emerging local talent.",
    image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 3,
    title: "Sustainable Streetwear: A Contradiction?",
    date: "September 15, 2026",
    excerpt: "Exploring how hype culture and limited drops can coexist with environmental responsibility.",
    image: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&q=80&w=800"
  }
];

export default function BlogPage() {
  return (
    <StaticPage title="THE EDITORIAL">
      <div className={styles.blogGrid}>
        {posts.map(post => (
          <article key={post.id} className={styles.postCard}>
            <div className={styles.imgContainer}>
              <img src={post.image} alt={post.title} />
            </div>
            <div className={styles.postContent}>
              <span className={styles.date}>{post.date}</span>
              <h2>{post.title}</h2>
              <p>{post.excerpt}</p>
              <Link href="#" className={styles.readMore}>READ MORE →</Link>
            </div>
          </article>
        ))}
      </div>
    </StaticPage>
  );
}

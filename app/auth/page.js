"use client";

import { useState } from 'react';
import styles from './page.module.css';
import { auth } from '@/lib/firebase';
import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  GoogleAuthProvider, 
  signInWithPopup 
} from 'firebase/auth';
import { useRouter } from 'next/navigation';

export default function AuthPage() {
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();

  const update = (e) => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      if (mode === 'signup') {
        await createUserWithEmailAndPassword(auth, form.email, form.password);
      } else {
        await signInWithEmailAndPassword(auth, form.email, form.password);
      }
      setSubmitted(true);
      setTimeout(() => router.push('/'), 2000);
    } catch (err) {
      setError(err.message.replace('Firebase: ', ''));
    }
  };

  const handleGoogle = async () => {
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
      setSubmitted(true);
      setTimeout(() => router.push('/'), 2000);
    } catch (err) {
      setError(err.message.replace('Firebase: ', ''));
    }
  };

  return (
    <main>
      <div className={styles.page}>
        <div className={styles.card}>
          {/* Logo */}
          <h1 className={styles.logo}>MOREN<span>CLUB</span></h1>
          <p className={styles.tagline}>{mode === 'login' ? 'Welcome back.' : 'Join the movement.'}</p>

          {submitted ? (
            <div className={styles.success}>
              <div className={styles.successIcon}>✓</div>
              <h2>{mode === 'login' ? 'Signed in!' : 'Account created!'}</h2>
              <p>Redirecting you now...</p>
              <a href="/" className={styles.homeLink}>Go to Homepage →</a>
            </div>
          ) : (
            <>
              {/* Toggle */}
              <div className={styles.toggle}>
                <button className={mode === 'login' ? styles.active : ''} onClick={() => setMode('login')}>Sign In</button>
                <button className={mode === 'signup' ? styles.active : ''} onClick={() => setMode('signup')}>Create Account</button>
              </div>

              <form className={styles.form} onSubmit={handleSubmit}>
                {mode === 'signup' && (
                  <div className={styles.field}>
                    <label>Full Name</label>
                    <input name="name" type="text" placeholder="Your name" value={form.name} onChange={update} required />
                  </div>
                )}
                <div className={styles.field}>
                  <label>Email Address</label>
                  <input name="email" type="email" placeholder="you@example.com" value={form.email} onChange={update} required />
                </div>
                <div className={styles.field}>
                  <label>Password</label>
                  <input name="password" type="password" placeholder="••••••••" value={form.password} onChange={update} required />
                </div>

                {mode === 'login' && (
                  <button 
                    type="button" 
                    className={styles.forgotLink} 
                    onClick={() => setError('Password reset link sent to your email (simulated).')}
                  >
                    Forgot password?
                  </button>
                )}

                {error && <p className={styles.errorText}>{error}</p>}

                <button type="submit" className={styles.submitBtn}>
                  {mode === 'login' ? 'SIGN IN' : 'CREATE ACCOUNT'}
                </button>

                <div className={styles.divider}><span>OR</span></div>

                <button type="button" className={styles.googleBtn} onClick={handleGoogle}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                  </svg>
                  Continue with Google
                </button>
              </form>

              <p className={styles.switchMode}>
                {mode === 'login' ? "Don't have an account? " : 'Already have an account? '}
                <button onClick={() => setMode(mode === 'login' ? 'signup' : 'login')}>
                  {mode === 'login' ? 'Sign up' : 'Sign in'}
                </button>
              </p>
            </>
          )}
        </div>

        {/* Decorative Side */}
        <div className={styles.visual} style={{ backgroundImage: "url('https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&q=80&w=1200')" }}>
          <div className={styles.visualOverlay}>
            <blockquote>
              &quot;Style is a way to say who you are without having to speak.&quot;
              <cite>— Rachel Zoe</cite>
            </blockquote>
          </div>
        </div>
      </div>
    </main>
  );
}

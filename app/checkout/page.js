"use client";

import { useState } from 'react';
import Script from 'next/script';
import { useStore } from '@/context/StoreContext';
import styles from './page.module.css';

const steps = ['Shipping', 'Payment', 'Confirmation'];

export default function CheckoutPage() {
  const { cart, clearCart } = useStore();
  const [step, setStep] = useState(0);
  const [paymentMethod, setPaymentMethod] = useState('razorpay');
  const [form, setForm] = useState({
    firstName: '', lastName: '', email: '', phone: '',
    address: '', city: '', state: '', zip: '', country: 'India'
  });
  const [errors, setErrors] = useState({});
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState('');

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const shipping = subtotal >= 150 ? 0 : 12;
  const total = subtotal + shipping;
  const orderId = `MC-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;

  const update = (e) => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const validateShipping = () => {
    const newErrors = {};
    ['firstName', 'lastName', 'email', 'address', 'city', 'zip'].forEach(f => {
      if (!form[f]) newErrors[f] = 'Required';
    });
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleRazorpayPayment = () => {
    setIsProcessing(true);
    
    const options = {
      key: 'rzp_test_dummykey123', // Dummy test key
      amount: total * 100, // Amount in paise
      currency: 'USD',
      name: 'Moren Club',
      description: 'Checkout Payment',
      image: 'https://images.unsplash.com/photo-1555529771-835f59fc5efe?auto=format&fit=crop&w=100&q=80',
      handler: function (response) {
        setIsProcessing(false);
        setOrderPlaced(true);
        clearCart();
        setStep(2);
      },
      prefill: {
        name: `${form.firstName} ${form.lastName}`,
        email: form.email,
        contact: form.phone
      },
      theme: {
        color: '#000000'
      }
    };
    
    if (window.Razorpay) {
      const rzp = new window.Razorpay(options);
      rzp.on('payment.failed', function (response) {
        setIsProcessing(false);
        setError('Payment failed. Please try again.');
      });
      rzp.open();
    } else {
      setIsProcessing(false);
      setError('Payment gateway is loading. Please try again in a moment.');
    }
  };

  const handleNext = async () => {
    if (step === 0 && !validateShipping()) return;
    
    if (step === 1) {
      if (paymentMethod === 'razorpay') {
        handleRazorpayPayment();
        return; // Don't advance step immediately, let handler do it
      } 
      else if (paymentMethod === 'manual_upi' || paymentMethod === 'cod') {
        setIsProcessing(true);
        // Simulate minor processing delay
        await new Promise(resolve => setTimeout(resolve, 1500));
        setIsProcessing(false);
        setOrderPlaced(true);
        clearCart();
        setStep(2);
        return;
      }
    }
    
    setStep(s => Math.min(s + 1, 2));
  };

  if (orderPlaced && step === 2) {
    return (
      <main>
        <div className={styles.confirmation}>
          <div className={styles.checkCircle}>✓</div>
          <h1>ORDER PLACED!</h1>
          <p>Thank you for shopping with Moren Club.</p>
          <div className={styles.orderBox}>
            <p>Order ID: <strong>{orderId}</strong></p>
            <p>A confirmation email will be sent to <strong>{form.email}</strong></p>
            <p>Estimated delivery: <strong>3–5 business days</strong></p>
          </div>
          <div className={styles.trackingSteps}>
            <div className={styles.trackStep}><span className={styles.trackDot + ' ' + styles.done}>✓</span><p>Order Placed</p></div>
            <div className={styles.trackLine}></div>
            <div className={styles.trackStep}><span className={styles.trackDot}>📦</span><p>Processing</p></div>
            <div className={styles.trackLine}></div>
            <div className={styles.trackStep}><span className={styles.trackDot}>🚚</span><p>Shipped</p></div>
            <div className={styles.trackLine}></div>
            <div className={styles.trackStep}><span className={styles.trackDot}>🏠</span><p>Delivered</p></div>
          </div>
          <a href="/" className={styles.homeBtn}>BACK TO HOME</a>
        </div>
      </main>
    );
  }

  return (
    <main>
      <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="lazyOnload" />
      <div className={`${styles.page} container`}>
        <div className={styles.left}>
          <h1 className={styles.title}>CHECKOUT</h1>

          {/* Stepper */}
          <div className={styles.stepper}>
            {steps.map((s, i) => (
              <div key={i} className={styles.stepItem}>
                <div className={`${styles.stepCircle} ${i <= step ? styles.active : ''}`}>{i + 1}</div>
                <span className={`${styles.stepLabel} ${i <= step ? styles.active : ''}`}>{s}</span>
                {i < steps.length - 1 && <div className={`${styles.stepLine} ${i < step ? styles.active : ''}`}></div>}
              </div>
            ))}
          </div>

          {/* Step 0: Shipping */}
          {step === 0 && (
            <div className={styles.formSection}>
              <h2>Shipping Information</h2>
              <div className={styles.formGrid2}>
                <div className={styles.field}>
                  <label>First Name</label>
                  <input name="firstName" value={form.firstName} onChange={update} className={errors.firstName ? styles.inputError : ''} />
                  {errors.firstName && <span className={styles.errorMsg}>{errors.firstName}</span>}
                </div>
                <div className={styles.field}>
                  <label>Last Name</label>
                  <input name="lastName" value={form.lastName} onChange={update} className={errors.lastName ? styles.inputError : ''} />
                </div>
              </div>
              <div className={styles.formGrid2}>
                <div className={styles.field}>
                  <label>Email</label>
                  <input name="email" type="email" value={form.email} onChange={update} className={errors.email ? styles.inputError : ''} />
                  {errors.email && <span className={styles.errorMsg}>{errors.email}</span>}
                </div>
                <div className={styles.field}>
                  <label>Phone</label>
                  <input name="phone" value={form.phone} onChange={update} />
                </div>
              </div>
              <div className={styles.field}>
                <label>Address</label>
                <input name="address" value={form.address} onChange={update} className={errors.address ? styles.inputError : ''} />
                {errors.address && <span className={styles.errorMsg}>{errors.address}</span>}
              </div>
              <div className={styles.formGrid3}>
                <div className={styles.field}>
                  <label>City</label>
                  <input name="city" value={form.city} onChange={update} className={errors.city ? styles.inputError : ''} />
                </div>
                <div className={styles.field}>
                  <label>State</label>
                  <input name="state" value={form.state} onChange={update} />
                </div>
                <div className={styles.field}>
                  <label>ZIP</label>
                  <input name="zip" value={form.zip} onChange={update} className={errors.zip ? styles.inputError : ''} />
                </div>
              </div>
            </div>
          )}

          {/* Step 1: Payment */}
          {step === 1 && (
            <div className={styles.formSection}>
              <h2>Select Payment Method</h2>
              
              <div className={styles.paymentOptions}>
                {/* Razorpay Option */}
                <label className={`${styles.paymentOption} ${paymentMethod === 'razorpay' ? styles.active : ''}`}>
                  <input 
                    type="radio" 
                    name="paymentMethod" 
                    value="razorpay" 
                    checked={paymentMethod === 'razorpay'} 
                    onChange={() => setPaymentMethod('razorpay')}
                  />
                  <div className={styles.paymentDetails}>
                    <strong>Pay via Razorpay</strong>
                    <span>Cards, Netbanking, Wallets & UPI (GPay, PhonePe, Paytm)</span>
                  </div>
                </label>

                {/* Manual UPI Option */}
                <label className={`${styles.paymentOption} ${paymentMethod === 'manual_upi' ? styles.active : ''}`}>
                  <input 
                    type="radio" 
                    name="paymentMethod" 
                    value="manual_upi" 
                    checked={paymentMethod === 'manual_upi'} 
                    onChange={() => setPaymentMethod('manual_upi')}
                  />
                  <div className={styles.paymentDetails}>
                    <strong>Manual UPI Payment</strong>
                    <span>Scan QR Code or pay directly to UPI ID</span>
                  </div>
                </label>

                {/* COD Option */}
                <label className={`${styles.paymentOption} ${paymentMethod === 'cod' ? styles.active : ''}`}>
                  <input 
                    type="radio" 
                    name="paymentMethod" 
                    value="cod" 
                    checked={paymentMethod === 'cod'} 
                    onChange={() => setPaymentMethod('cod')}
                  />
                  <div className={styles.paymentDetails}>
                    <strong>Cash on Delivery (COD)</strong>
                    <span>Pay at the time of delivery</span>
                  </div>
                </label>
              </div>

              {/* Dynamic UI based on selected method */}
              {paymentMethod === 'manual_upi' && (
                <div className={styles.upiContainer}>
                  <p className={styles.upiHelp}>Scan this QR code using PhonePe, Google Pay, or Paytm</p>
                  <div className={styles.qrCode}>
                    <img src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=upi://pay?pa=morenclub@upi&pn=MorenClub&am=0" alt="UPI QR Code" />
                  </div>
                  <div className={styles.upiId}>morenclub@upi</div>
                  <p className={styles.testNote}>Do not auto-verify. This is a manual confirmation UI.</p>
                </div>
              )}

              {paymentMethod === 'cod' && (
                <div className={styles.codContainer}>
                  <p>You have selected Cash on Delivery.</p>
                  <p>Please ensure you have the exact amount ready at the time of delivery.</p>
                </div>
              )}

              {error && <p className={styles.errorMsg} style={{ marginTop: '1rem', textAlign: 'center' }}>{error}</p>}
            </div>
          )}

          <div className={styles.navBtns}>
            {step > 0 && <button className={styles.backBtn} onClick={() => setStep(s => s - 1)} disabled={isProcessing}>← BACK</button>}
            <button className={styles.nextBtn} onClick={handleNext} disabled={isProcessing}>
              {isProcessing ? 'PROCESSING...' : step === 1 ? (paymentMethod === 'manual_upi' ? 'I HAVE PAID' : `PAY $${total.toFixed(2)}`) : 'CONTINUE →'}
            </button>
          </div>
        </div>

        {/* Order Summary */}
        <div className={styles.summary}>
          <h2>ORDER SUMMARY</h2>
          <div className={styles.summaryItems}>
            {cart.map(item => (
              <div key={`${item.id}-${item.size}`} className={styles.summaryItem}>
                <div className={styles.summaryImg}>
                  <img src={item.images[0]} alt={item.name} />
                  <span className={styles.qty}>{item.quantity}</span>
                </div>
                <div className={styles.summaryInfo}>
                  <p>{item.name}</p>
                  <p className={styles.summarySize}>{item.size}</p>
                </div>
                <p className={styles.summaryPrice}>${(item.price * item.quantity).toFixed(2)}</p>
              </div>
            ))}
          </div>
          <div className={styles.summaryBreakdown}>
            <div><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
            <div><span>Shipping</span><span>{shipping === 0 ? 'FREE' : `$${shipping}`}</span></div>
            <div className={styles.summaryTotal}><span>TOTAL</span><span>${total.toFixed(2)}</span></div>
          </div>
        </div>
      </div>
    </main>
  );
}

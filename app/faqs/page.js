"use client";

import { useState } from 'react';
import StaticPage from '@/components/StaticPage';
import styles from './page.module.css';

const faqs = [
  {
    question: "How long does shipping take?",
    answer: "Standard shipping typically takes 3-5 business days depending on your location. For metro cities like Mumbai, Delhi, and Bangalore, delivery is often completed within 2 business days. Express shipping options are available at checkout."
  },
  {
    question: "What payment methods do you accept?",
    answer: "We accept all major credit and debit cards (Visa, MasterCard, Amex), UPI (Google Pay, PhonePe, Paytm), Net Banking, and select digital wallets. We currently do not offer Cash on Delivery (COD) for limited edition drops."
  },
  {
    question: "What is your return policy?",
    answer: "We offer a 7-10 day return window from the date of delivery. Items must be unused, unwashed, and have all original tags attached. Please visit our Returns & Refunds page for step-by-step instructions on initiating a return."
  },
  {
    question: "How can I track my order?",
    answer: "Once your order has shipped, you will receive a tracking link via email and SMS. You can also track your order directly on our website by visiting the 'Track Order' page and entering your Order ID and Email Address."
  },
  {
    question: "Do you ship internationally?",
    answer: "Currently, Moren Club ships exclusively within India. We are working on expanding our logistics to serve international customers in the near future."
  }
];

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  return (
    <StaticPage title="FREQUENTLY ASKED QUESTIONS">
      <div className={styles.faqContainer}>
        {faqs.map((faq, index) => (
          <div 
            key={index} 
            className={`${styles.accordionItem} ${openIndex === index ? styles.active : ''}`}
          >
            <button 
              className={styles.accordionHeader} 
              onClick={() => toggleAccordion(index)}
              aria-expanded={openIndex === index}
            >
              <h3>{faq.question}</h3>
              <span className={styles.icon}>{openIndex === index ? '−' : '+'}</span>
            </button>
            <div 
              className={styles.accordionContent}
              style={{ maxHeight: openIndex === index ? '200px' : '0' }}
            >
              <p>{faq.answer}</p>
            </div>
          </div>
        ))}
      </div>
      
      <div className={styles.helpBox}>
        <h3>Still need help?</h3>
        <p>If you couldn't find the answer to your question, our support team is ready to assist you.</p>
        <a href="/contact" className={styles.contactBtn}>CONTACT US</a>
      </div>
    </StaticPage>
  );
}

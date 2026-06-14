"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import styles from "./Footer.module.css";
import { Button } from "@/components/ui/Button";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className={styles.footer}>
      <div className={styles.topSection}>
        <div className={styles.container}>
          <div className={styles.brandRow}>
            <div className={styles.brandInfo}>
              <h2 className={styles.logo}>Aura<span className={styles.dot}>.</span></h2>
              <p className={styles.tagline}>
                The ultimate expression of <br/>
                <span className="subheading" style={{ color: "var(--color-dark-accent)", fontSize: "1.2em" }}>feminine precision.</span>
              </p>
            </div>
            
            <div className={styles.newsletter}>
              <h3 className={styles.navTitle}>Exclusive Access</h3>
              <p className={styles.newsletterText}>Join the inner circle for product drops and styling secrets.</p>
              <div className={styles.inputGroup}>
                <input type="email" placeholder="Enter your email" className={styles.input} />
                <button className={styles.submitBtn}>
                  <ArrowUpRight size={18} />
                </button>
              </div>
            </div>
          </div>

          <div className={styles.navGrid}>
            <div className={styles.navColumn}>
              <h3 className={styles.navTitle}>Product</h3>
              <Link href="#features">The Experience</Link>
              <Link href="#technology">Technology</Link>
              <Link href="#accessories">Accessories</Link>
              <Link href="#warranty">2-Year Warranty</Link>
            </div>
            
            <div className={styles.navColumn}>
              <h3 className={styles.navTitle}>Support</h3>
              <Link href="#faq">FAQ</Link>
              <Link href="#shipping">Shipping & Returns</Link>
              <Link href="#contact">Contact Us</Link>
              <Link href="#manual">User Manual</Link>
            </div>

            <div className={styles.navColumn}>
              <h3 className={styles.navTitle}>Company</h3>
              <Link href="#story">Our Story</Link>
              <Link href="#journal">The Journal</Link>
              <Link href="#press">Press</Link>
              <Link href="#careers">Careers</Link>
            </div>

            <div className={styles.navColumn}>
              <h3 className={styles.navTitle}>Social</h3>
              <div className={styles.socialLinks}>
                <a href="#" aria-label="Instagram">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                  </svg>
                </a>
                <a href="#" aria-label="TikTok">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"/>
                  </svg>
                </a>
                <a href="#" aria-label="Twitter">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path>
                  </svg>
                </a>
                <a href="#" aria-label="Facebook">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                  </svg>
                </a>
              </div>
              <Button 
                variant="ghost" 
                onClick={scrollToTop} 
                className={styles.backToTop}
              >
                Back to Top <ArrowUpRight size={16} />
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.bottomSection}>
        <div className={styles.container}>
          <div className={styles.bottomRow}>
            <p className={styles.copyright}>© {new Date().getFullYear()} Aura Beauty Inc. All rights reserved.</p>
            <div className={styles.legalLinks}>
              <Link href="#privacy">Privacy Policy</Link>
              <Link href="#terms">Terms of Service</Link>
              <Link href="#accessibility">Accessibility</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

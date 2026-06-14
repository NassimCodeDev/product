"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { Menu, X, ArrowRight } from "lucide-react";
import styles from "./Navbar.module.css";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    if (latest > 50) {
      setIsScrolled(true);
    } else {
      setIsScrolled(false);
    }
  });

  const toggleMenu = () => setMobileMenuOpen(!mobileMenuOpen);

  return (
    <>
      <motion.header 
        className={`${styles.header} ${isScrolled ? styles.scrolled : ""}`}
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className={styles.container}>
          <Link href="/" className={styles.logo}>
            Aura<span className={styles.dot}>.</span>
          </Link>

          <nav className={styles.desktopNav}>
            <Link href="#experience" className={styles.navLink}>Experience</Link>
            <Link href="#technology" className={styles.navLink}>Technology</Link>
            <Link href="#buy" className={styles.navLink}>Purchase</Link>
          </nav>

          <div className={styles.actions}>
            <Button size="sm" className={styles.buyBtn} magnetic>
              Buy Aura <ArrowRight size={14} className={styles.btnIcon} />
            </Button>
            <button className={styles.mobileMenuBtn} onClick={toggleMenu} aria-label="Toggle menu">
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <motion.div 
          className={styles.mobileMenu}
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
        >
          <nav className={styles.mobileNavLinks}>
            <Link href="#experience" onClick={toggleMenu}>Experience</Link>
            <Link href="#technology" onClick={toggleMenu}>Technology</Link>
            <Link href="#buy" onClick={toggleMenu}>Purchase</Link>
          </nav>
        </motion.div>
      )}
    </>
  );
}

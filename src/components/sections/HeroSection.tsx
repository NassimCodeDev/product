"use client";

import React from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { Button } from "@/components/ui/Button";
import styles from "./HeroSection.module.css";
import { ArrowRight } from "lucide-react";

export function HeroSection() {
  const { scrollY } = useScroll();
  const imageY = useTransform(scrollY, [0, 1000], [0, 120]);
  const textY = useTransform(scrollY, [0, 1000], [0, -80]);
  const fadeOut = useTransform(scrollY, [0, 600], [1, 0]);

  return (
    <section className={styles.hero}>
      <div className={styles.ambientGlow} />
      
      <div className={styles.container}>
        <motion.div 
          className={styles.content}
          style={{ y: textY, opacity: fadeOut }}
        >
          <div className={styles.staggerGroup}>
            <motion.p 
              className="eyebrow"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              Velvet Air Precision
            </motion.p>
            
            <motion.h1 
              className="super-heading"
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              The Science of<br />
              <span className="subheading subheading-accent" style={{ fontSize: '1.2em' }}>Satin Perfection.</span>
            </motion.h1>
            
            <motion.p 
              className="body-large"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
              style={{ maxWidth: "520px", marginTop: "1.5rem", color: "var(--color-text-secondary)" }}
            >
              Experience the pinnacle of styling elegance. 
              Intelligent heat control meets ultra-high-speed airflow 
              for a flawless, luminous finish—without the damage.
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className={styles.trustMarks}
            >
              <span className={styles.trustItem}>✓ 110k RPM Velocity</span>
              <span className={styles.trustItem}>✓ Thermal Armor</span>
            </motion.div>
            
            <motion.div 
              className={styles.actions}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              <Button magnetic size="lg" className={styles.buyBtn}>
                Unlock Aura <ArrowRight size={18} strokeWidth={1.5} className={styles.btnIcon} />
              </Button>
              <Button variant="ghost" size="lg" className={styles.watchBtn}>
                Watch the Film
              </Button>
            </motion.div>
          </div>
        </motion.div>

        <motion.div 
          className={styles.imageWrapper}
          style={{ y: imageY }}
          initial={{ opacity: 0, scale: 1.05, filter: "blur(10px)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          transition={{ duration: 1.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className={styles.imageShadow} />
          <Image 
            src="/product/hero_dryer_1775906789195.png" 
            alt="Aura Premium Hair Dryer"
            fill
            priority
            quality={100}
            className={styles.productImage}
          />
        </motion.div>
      </div>
    </section>
  );
}

"use client";

import React from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { SectionReveal } from "@/components/ui/SectionReveal";
import styles from "./SignatureStatement.module.css";

export function SignatureStatementSection() {
  const { scrollYProgress } = useScroll();
  const y1 = useTransform(scrollYProgress, [0, 1], [-100, 100]);
  const y2 = useTransform(scrollYProgress, [0, 1], [100, -100]);

  return (
    <section id="experience" className={styles.section}>
      <motion.div className={styles.ambientGlow1} style={{ y: y1 }} />
      <motion.div className={styles.ambientGlow2} style={{ y: y2 }} />
      <div className={styles.container}>
        <SectionReveal>
          <p className="eyebrow" style={{ color: "var(--color-dark-accent)", marginBottom: "2rem" }}>
            The Philosophy
          </p>
          <h2 className="section-heading" style={{ color: "var(--color-dark-text)" }}>
            Not just a dryer.<br />
            A <span className="subheading" style={{ color: "var(--color-dark-accent)" }}>styling revelation.</span>
          </h2>
        </SectionReveal>
        
        <SectionReveal delay={0.2} className={styles.textWrap}>
          <p className="body-large" style={{ color: "rgba(253, 252, 251, 0.8)", fontSize: "1.35rem" }}>
            We completely reimagined what your morning routine should feel like. 
            By marrying high-velocity, precision-tuned airflow with 
            relentless thermal control, Aura protects your hair's natural 
            integrity while cutting drying time in half.
          </p>
          <p className="body-large" style={{ color: "rgba(253, 252, 251, 0.6)", marginTop: "2rem" }}>
            It’s no longer about mere speed. It’s about <em>visibly healthier, luminous hair</em> 
            and the quiet undeniable confidence of knowing you look your absolute best.
          </p>
        </SectionReveal>
      </div>
    </section>
  );
}

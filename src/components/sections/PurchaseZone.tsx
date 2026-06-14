"use client";

import React from "react";
import Image from "next/image";
import { SectionReveal, StaggerReveal } from "@/components/ui/SectionReveal";
import { Button } from "@/components/ui/Button";
import { Check, ShieldOff, Sparkles, Feather } from "lucide-react";
import styles from "./PurchaseZone.module.css";

export function PurchaseZone() {
  return (
    <section id="buy" className={styles.section}>
      <div className={styles.container}>
        <SectionReveal className={styles.imageCol}>
          <div className={styles.imageInner}>
            <Image 
              src="/product/details_dryer_1775906819179.png" 
              alt="Aura Hair Dryer up close macro shot showing elegant materials" 
              fill
              className={styles.image}
            />
          </div>
        </SectionReveal>
        
        <div className={styles.contentCol}>
          <SectionReveal delay={0.1}>
            <p className="eyebrow" style={{ color: "var(--color-dark-accent)" }}>
              The Supreme Standard
            </p>
            <h2 className={styles.title}>
              Own the <span className="subheading" style={{ color: "var(--color-dark-accent)" }}>Aura.</span>
            </h2>
            <p className={styles.price}>$349.00 <span className={styles.finance}>or starting at $29/mo</span></p>
            
            <ul className={styles.features}>
              <li><div className={styles.iconBox}><Check size={14} className={styles.icon} /></div> Aura Premium Beauty-Tech Dryer</li>
              <li><div className={styles.iconBox}><Sparkles size={14} className={styles.icon} /></div> Smoothing Air Nozzle</li>
              <li><div className={styles.iconBox}><Feather size={14} className={styles.icon} /></div> Gentle Definition Diffuser</li>
              <li><div className={styles.iconBox}><ShieldOff size={14} className={styles.icon} /></div> 2-Year VIP Warranty</li>
              <li><div className={styles.iconBox}><Check size={14} className={styles.icon} /></div> Complimentary Leather Storage Case</li>
            </ul>
            
            <div className={styles.action}>
              <Button magnetic size="lg" className={styles.buyBtn}>
                Add to Cart — $349
              </Button>
              <div className={styles.assurance}>
                <p>✓ Free 2-day priority shipping & 30-day elegant returns.</p>
                <p>★ Loved by 10,000+ women globally.</p>
              </div>
            </div>
          </SectionReveal>
        </div>
      </div>
    </section>
  );
}

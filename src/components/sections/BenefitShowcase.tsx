"use client";

import React from "react";
import Image from "next/image";
import { SectionReveal, StaggerReveal } from "@/components/ui/SectionReveal";
import { Wind, Droplets, VolumeX, ShieldCheck } from "lucide-react";
import styles from "./BenefitShowcase.module.css";

const benefits = [
  {
    icon: <Wind size={28} strokeWidth={1} />,
    title: "Velocity Engineered",
    description: "A 110,000 RPM motor moves air at extraordinary speeds to dry hair in record time without extreme heat."
  },
  {
    icon: <Droplets size={28} strokeWidth={1} />,
    title: "Satin Moister Lock",
    description: "Releases 200 million negative ions to neutralize static, reduce frizz, and amplify natural shine."
  },
  {
    icon: <VolumeX size={28} strokeWidth={1} />,
    title: "Acoustic Harmony",
    description: "Tuned to operate whisper-calm. Enjoy a peaceful styling ritual without the deafening roar of ordinary dryers."
  },
  {
    icon: <ShieldCheck size={28} strokeWidth={1} />,
    title: "Thermal Armor",
    description: "A built-in microprocessor monitors air temperature limits 100 times per second to prevent heat damage absolutely."
  }
];

export function BenefitShowcase() {
  return (
    <section id="technology" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.content}>
          <SectionReveal>
            <p className="eyebrow">The Aura Difference</p>
            <h2 className="section-heading" style={{ marginBottom: "3rem" }}>
              Engineered for <br />
              <span className="subheading subheading-accent">perfection.</span>
            </h2>
          </SectionReveal>
          
          <StaggerReveal className={styles.grid}>
            {benefits.map((benefit, i) => (
              <div key={i} className={styles.card}>
                <div className={styles.iconWrapper}>{benefit.icon}</div>
                <h3 className={styles.cardTitle}>{benefit.title}</h3>
                <p className={styles.cardDesc}>{benefit.description}</p>
              </div>
            ))}
          </StaggerReveal>
        </div>
        
        <SectionReveal className={styles.imageCol} delay={0.3}>
          <div className={styles.imageFrame}>
            <Image 
              src="/product/lifestyle_dryer_1775906803470.png" 
              alt="Aura styling in an elegant vanity setting" 
              fill
              className={styles.image}
            />
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}

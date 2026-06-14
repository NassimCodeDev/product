"use client";

import React, { useRef, useState } from "react";
import styles from "./Button.module.css";
import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "icon";
  size?: "sm" | "md" | "lg" | "icon";
  children: React.ReactNode;
  magnetic?: boolean;
}

export function Button({ 
  variant = "primary", 
  size = "md", 
  children, 
  magnetic = false,
  className,
  ...props 
}: ButtonProps) {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!magnetic || !buttonRef.current) return;
    const { clientX, clientY } = e;
    const { top, left, width, height } = buttonRef.current.getBoundingClientRect();
    const x = (clientX - (left + width / 2)) * 0.2;
    const y = (clientY - (top + height / 2)) * 0.2;
    setPosition({ x, y });
  };

  const handleMouseLeave = () => {
    if (!magnetic) return;
    setPosition({ x: 0, y: 0 });
  };

  return (
    <button
      ref={buttonRef}
      className={cn(styles.button, styles[variant], styles[size], className)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: magnetic ? `translate3d(${position.x}px, ${position.y}px, 0)` : "none",
        transition: position.x !== 0 ? "none" : "transform 0.5s cubic-bezier(0.25, 1, 0.5, 1)",
      }}
      {...props}
    >
      <span className={styles.inner}>{children}</span>
    </button>
  );
}

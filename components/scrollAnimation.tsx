"use client";

import { ReactNode } from "react";
import { useInView } from "@/lib/useInView";

interface ScrollAnimationProps {
  children: ReactNode;
  className?: string;
  animation?: "fade-up" | "fade-left" | "fade-right" | "scale";
  delay?: number;
  threshold?: number;
}

const animationClasses: Record<string, string> = {
  "fade-up": "animate-on-scroll",
  "fade-left": "animate-on-scroll-left",
  "fade-right": "animate-on-scroll-right",
  "scale": "animate-on-scroll-scale",
};

export function ScrollAnimation({
  children,
  className = "",
  animation = "fade-up",
  delay = 0,
  threshold = 0.1,
}: ScrollAnimationProps) {
  const { ref, isVisible } = useInView({ threshold, delay });

  return (
    <div
      ref={ref}
      className={`${animationClasses[animation]} ${isVisible ? "is-visible" : ""} ${className}`}
    >
      {children}
    </div>
  );
}

interface StaggerContainerProps {
  children: ReactNode;
  className?: string;
  threshold?: number;
}

export function StaggerContainer({
  children,
  className = "",
  threshold = 0.1,
}: StaggerContainerProps) {
  const { ref, isVisible } = useInView({ threshold });

  return (
    <div
      ref={ref}
      className={`stagger-children ${isVisible ? "is-visible" : ""} ${className}`}
    >
      {children}
    </div>
  );
}
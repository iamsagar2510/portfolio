"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SectionWrapperProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
  delay?: number;
}

export function SectionWrapper({ children, className, id, delay = 0 }: SectionWrapperProps) {
  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
      className={cn("section-padding", className)}
    >
      {children}
    </motion.section>
  );
}

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  highlight?: string;
}

export function SectionHeader({ title, subtitle, highlight }: SectionHeaderProps) {
  const parts = highlight ? title.split(highlight) : [title];

  return (
    <div className="text-center mb-16 space-y-3">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <span className="text-sm font-semibold tracking-widest uppercase text-primary/70 mb-2 block">
          {subtitle}
        </span>
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight">
          {parts.length > 1 ? (
            <>
              {parts[0]}
              <span className="gradient-text">{highlight}</span>
              {parts[1]}
            </>
          ) : (
            title
          )}
        </h2>
      </motion.div>
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="h-1 w-16 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full mx-auto"
      />
    </div>
  );
}

"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import {
  ArrowDown,
  Download,
  Mail,
  Github,
  Linkedin,
  ExternalLink,
  MapPin,
  Sparkles,
} from "lucide-react";
import { useTypingEffect } from "@/hooks/useTypingEffect";
import { TYPING_ROLES, SOCIAL_LINKS } from "@/lib/data";
import { scrollToSection } from "@/lib/scroll";

export function Hero() {
  const typedText = useTypingEffect(TYPING_ROLES, 80, 40, 2200);
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const rafRef = useRef<number | null>(null);

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (rafRef.current) return;
    rafRef.current = requestAnimationFrame(() => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        setMousePos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
      }
      rafRef.current = null;
    });
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    el?.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => {
      el?.removeEventListener("mousemove", handleMouseMove);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [handleMouseMove]);


  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] } },
  };

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Mouse-follow glow */}
      <div
        className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-300"
        style={{
          background: `radial-gradient(600px circle at ${mousePos.x}px ${mousePos.y}px, rgba(99,102,241,0.08), transparent 70%)`,
        }}
      />

      {/* Background grid */}
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,#8882_1px,transparent_1px),linear-gradient(to_bottom,#8882_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_110%)]" />

      {/* Gradient blobs */}
      <div className="absolute top-20 left-1/4 w-72 h-72 bg-indigo-500/20 dark:bg-indigo-600/10 rounded-full blur-3xl -z-10 animate-float" />
      <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-purple-500/20 dark:bg-purple-600/10 rounded-full blur-3xl -z-10 animate-float [animation-delay:3s]" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 pt-24 pb-12 w-full">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-16">
          {/* Text content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="flex-1 text-center lg:text-left"
          >
            {/* Badge */}
            <motion.div variants={itemVariants} className="inline-flex items-center gap-2 mb-6">
              <span className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-full bg-primary/10 text-primary border border-primary/20">
                <Sparkles className="w-3.5 h-3.5" />
                Open to full-time opportunities
              </span>
            </motion.div>

            {/* Name */}
            <motion.h1 variants={itemVariants} className="text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight mb-4">
              Hi, I&apos;m{" "}
              <span className="gradient-text">Sagar Das</span>
            </motion.h1>

            {/* Typing effect */}
            <motion.div variants={itemVariants} className="mb-6 h-10 flex items-center justify-center lg:justify-start">
              <span className="text-xl md:text-2xl font-semibold text-muted-foreground">
                {typedText}
                <span className="inline-block w-0.5 h-6 bg-primary ml-0.5 align-middle animate-typing-cursor" />
              </span>
            </motion.div>

            {/* Bio */}
            <motion.p variants={itemVariants} className="text-base md:text-lg text-muted-foreground max-w-xl mx-auto lg:mx-0 leading-relaxed mb-4">
              B.Tech CSE Graduate from{" "}
              <strong className="text-foreground">NIT Agartala</strong> · Ex-SWE Intern @{" "}
              <strong className="text-foreground">Amdocs</strong>. Building AI-powered platforms,
              Spring Boot microservices, and scalable full-stack systems.
            </motion.p>

            <motion.div variants={itemVariants} className="flex items-center gap-1.5 justify-center lg:justify-start text-sm text-muted-foreground mb-8">
              <MapPin className="w-4 h-4 text-primary" />
              <span>Pune, India</span>
            </motion.div>

            {/* CTAs */}
            <motion.div variants={itemVariants} className="flex flex-wrap gap-3 justify-center lg:justify-start mb-8">
              <motion.button
                onClick={() => scrollToSection("projects")}
                whileHover={{ scale: 1.03, boxShadow: "0 0 30px rgba(99,102,241,0.4)" }}
                whileTap={{ scale: 0.97 }}
                className="px-6 py-3 bg-primary text-primary-foreground rounded-xl font-semibold text-sm transition-all shadow-lg shadow-primary/25"
              >
                View Projects
              </motion.button>
              <motion.a
                href="/resume.pdf"
                download
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="flex items-center gap-2 px-6 py-3 bg-secondary text-foreground rounded-xl font-semibold text-sm border border-border hover:bg-accent transition-all"
              >
                <Download className="w-4 h-4" />
                Download Resume
              </motion.a>
              <motion.button
                onClick={() => scrollToSection("contact")}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm border border-primary/40 text-primary hover:bg-primary/10 transition-all"
              >
                <Mail className="w-4 h-4" />
                Contact Me
              </motion.button>
            </motion.div>

            {/* Social links */}
            <motion.div variants={itemVariants} className="flex items-center gap-3 justify-center lg:justify-start">
              {[
                { href: SOCIAL_LINKS.github, icon: <Github className="w-5 h-5" />, label: "GitHub" },
                { href: SOCIAL_LINKS.linkedin, icon: <Linkedin className="w-5 h-5" />, label: "LinkedIn" },
                { href: SOCIAL_LINKS.leetcode, icon: <ExternalLink className="w-5 h-5" />, label: "LeetCode" },
                { href: `mailto:${SOCIAL_LINKS.email}`, icon: <Mail className="w-5 h-5" />, label: "Email" },
              ].map((link) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith("mailto") ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  aria-label={link.label}
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 border border-border transition-colors"
                >
                  {link.icon}
                </motion.a>
              ))}
            </motion.div>
          </motion.div>

          {/* Avatar placeholder */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3, ease: "backOut" }}
            className="flex-shrink-0"
          >
            <div className="relative w-64 h-64 md:w-80 md:h-80">
              {/* Outer ring */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 p-1 animate-spin-slow">
                <div className="w-full h-full rounded-full bg-background" />
              </div>
              {/* Avatar */}
              <div className="absolute inset-2 rounded-full overflow-hidden border border-primary/20">
                <Image
                  src="/avatar.png"
                  alt="Sagar Das"
                  fill
                  className="object-cover object-top"
                  priority
                  sizes="(max-width: 768px) 256px, 320px"
                />
              </div>

              {/* Status badge below avatar */}
              <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 flex gap-2 whitespace-nowrap">
                <span className="px-2.5 py-1 text-[10px] font-semibold rounded-full bg-background border border-border shadow-md text-primary">
                  NIT Agartala — Class of &apos;26
                </span>
              </div>

              {/* Floating icons */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-4 -right-4 w-12 h-12 rounded-2xl bg-indigo-500 shadow-lg shadow-indigo-500/50 flex items-center justify-center text-white font-bold text-sm"
              >
                JS
              </motion.div>
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                className="absolute -bottom-4 -left-4 w-12 h-12 rounded-2xl bg-green-500 shadow-lg shadow-green-500/50 flex items-center justify-center text-white font-bold text-xs"
              >
                Java
              </motion.div>
              <motion.div
                animate={{ x: [0, 6, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute top-1/2 -right-8 w-11 h-11 rounded-2xl bg-blue-500 shadow-lg shadow-blue-500/50 flex items-center justify-center text-white font-bold text-xs"
              >
                K8s
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground"
        >
          <span className="text-xs tracking-widest uppercase">Scroll</span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <ArrowDown className="w-4 h-4" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

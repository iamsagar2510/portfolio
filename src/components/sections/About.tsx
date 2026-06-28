"use client";

import { motion } from "framer-motion";
import { MapPin, Mail, Phone, Code2, Server, Brain, Award } from "lucide-react";
import { SectionWrapper, SectionHeader } from "@/components/shared/SectionWrapper";
import { SOCIAL_LINKS } from "@/lib/data";

const stats = [
  { icon: <Code2 className="w-5 h-5" />, label: "Years Coding", value: "3+", color: "text-blue-500" },
  { icon: <Server className="w-5 h-5" />, label: "Projects Built", value: "10+", color: "text-green-500" },
  { icon: <Brain className="w-5 h-5" />, label: "LeetCode Solved", value: "200+", color: "text-purple-500" },
  { icon: <Award className="w-5 h-5" />, label: "CGPA", value: "8.44", color: "text-amber-500" },
];

const highlights = [
  { label: "Full Stack", desc: "React, Next.js, Spring Boot, FastAPI" },
  { label: "AI & RAG", desc: "LangGraph, LangChain, LLM Agents, pgvector" },
  { label: "Cloud & DevOps", desc: "K8s, Helm, AWS EKS, Docker, CI/CD" },
  { label: "Ex-Intern", desc: "SWE Intern @ Amdocs, Pune (Jan–Jun 2026)" },
];

export function About() {
  return (
    <SectionWrapper id="about" className="bg-secondary/30">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          title="About Me"
          subtitle="Who I am"
          highlight="Me"
        />

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Bio */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p className="text-foreground text-lg font-medium">
                A passionate software engineer who loves building things that matter.
              </p>
              <p>
              I&apos;m a Computer Science graduate from{" "}
              <span className="text-primary font-semibold">NIT Agartala</span> (Class of 2026) with hands-on experience
              in full-stack development, Spring Boot microservices, FastAPI backends, and AI-powered systems.
              Previously a{" "}
              <span className="text-primary font-semibold">Software Engineering Intern at Amdocs</span>, Pune.
              </p>
              <p>
              At Amdocs, I built RAG pipelines for AI-driven certification platforms, orchestrated
              LangGraph agents on AWS EKS, resolved 50+ high-severity vulnerabilities, and increased test
              coverage from 20% to 80%+. I thrive at the intersection of backend engineering,
              cloud infrastructure, and applied AI.
              </p>
              <p>
                When I&apos;m not coding, I&apos;m grinding LeetCode (200+ problems solved, top 16.14% globally),
                exploring new AI research, or experimenting with side projects.
              </p>
            </div>

            {/* Contact info */}
            <div className="flex flex-col gap-2 pt-2">
              {[
                { icon: <MapPin className="w-4 h-4 text-primary" />, text: "Pune, India" },
                { icon: <Mail className="w-4 h-4 text-primary" />, text: SOCIAL_LINKS.email, href: `mailto:${SOCIAL_LINKS.email}` },
                { icon: <Phone className="w-4 h-4 text-primary" />, text: SOCIAL_LINKS.phone, href: `tel:${SOCIAL_LINKS.phone.replace(/[^+\d]/g, "")}` },
              ].map((item) => (
                <div key={item.text} className="flex items-center gap-2 text-sm text-muted-foreground">
                  {item.icon}
                  {item.href ? (
                    <a href={item.href} className="hover:text-primary transition-colors">{item.text}</a>
                  ) : (
                    <span>{item.text}</span>
                  )}
                </div>
              ))}
            </div>
          </motion.div>

          {/* Stats & Highlights */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-6"
          >
            {/* Stats grid */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  className="p-5 rounded-2xl bg-card border border-border hover:border-primary/30 transition-all hover:shadow-lg hover:shadow-primary/5 group"
                >
                  <div className={`${stat.color} mb-2 group-hover:scale-110 transition-transform`}>
                    {stat.icon}
                  </div>
                  <div className="text-2xl font-bold mb-0.5">{stat.value}</div>
                  <div className="text-xs text-muted-foreground">{stat.label}</div>
                </motion.div>
              ))}
            </div>

            {/* Highlight tags */}
            <div className="space-y-3">
              {highlights.map((h, i) => (
                <motion.div
                  key={h.label}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.3 + i * 0.1 }}
                  className="flex items-center gap-3 p-3 rounded-xl bg-card border border-border hover:border-primary/30 transition-colors"
                >
                  <div className="w-2 h-2 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 flex-shrink-0" />
                  <span className="text-sm font-semibold text-foreground w-28 flex-shrink-0">{h.label}</span>
                  <span className="text-sm text-muted-foreground">{h.desc}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </SectionWrapper>
  );
}

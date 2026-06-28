"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Code, Trophy, GraduationCap, Shield } from "lucide-react";
import { SectionWrapper, SectionHeader } from "@/components/shared/SectionWrapper";
import { ACHIEVEMENTS } from "@/lib/data";

const ICON_MAP: Record<string, React.ReactNode> = {
  Code: <Code className="w-6 h-6" />,
  Trophy: <Trophy className="w-6 h-6" />,
  GraduationCap: <GraduationCap className="w-6 h-6" />,
  Shield: <Shield className="w-6 h-6" />,
};

const COLORS = [
  "from-blue-500 to-cyan-500",
  "from-amber-500 to-orange-500",
  "from-purple-500 to-pink-500",
  "from-green-500 to-emerald-500",
];

function AnimatedCounter({ value }: { value: string; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [display, setDisplay] = useState("0");
  const numericValue = parseFloat(value);
  const isDecimal = value.includes(".");

  useEffect(() => {
    if (!inView) return;
    const start = 0;
    const end = numericValue;
    const duration = 2000;
    const startTime = performance.now();

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = start + (end - start) * eased;
      setDisplay(isDecimal ? current.toFixed(2) : Math.floor(current).toString());
      if (progress < 1) requestAnimationFrame(animate);
    };

    requestAnimationFrame(animate);
  }, [inView, numericValue, isDecimal]);

  return <span ref={ref}>{display}</span>;
}

export function Achievements() {
  return (
    <SectionWrapper id="achievements" className="bg-secondary/30">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          title="Achievements"
          subtitle="My milestones"
          highlight="Achievements"
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {ACHIEVEMENTS.map((achievement, i) => (
            <motion.div
              key={achievement.label}
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -6, scale: 1.02 }}
              className="group relative p-6 rounded-2xl bg-card border border-border hover:border-primary/30 transition-all hover:shadow-xl hover:shadow-primary/5 text-center overflow-hidden"
            >
              {/* Background gradient */}
              <div className={`absolute inset-0 bg-gradient-to-br ${COLORS[i]} opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />

              {/* Icon */}
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${COLORS[i]} flex items-center justify-center text-white mx-auto mb-4 shadow-lg group-hover:scale-110 transition-transform`}>
                {ICON_MAP[achievement.icon]}
              </div>

              {/* Counter */}
              <div className="text-3xl font-extrabold mb-1 tabular-nums">
                <AnimatedCounter value={achievement.value} suffix={achievement.suffix} />
                <span className="text-primary">{achievement.suffix}</span>
              </div>

              <h3 className="font-bold text-sm mb-2">{achievement.label}</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">{achievement.description}</p>
            </motion.div>
          ))}
        </div>

        {/* LeetCode link */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-10 text-center"
        >
          <a
            href="https://leetcode.com/u/iamsagar2510/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-border bg-card text-sm font-semibold hover:border-primary/40 hover:bg-primary/5 transition-all"
          >
            <Trophy className="w-4 h-4 text-amber-500" />
            View LeetCode Profile
          </a>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}

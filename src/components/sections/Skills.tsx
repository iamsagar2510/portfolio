"use client";

import { motion } from "framer-motion";
import {
  Code2,
  Layout,
  Server,
  Database,
  Cloud,
  Brain,
  TestTube,
  Cpu,
} from "lucide-react";
import { SectionWrapper, SectionHeader } from "@/components/shared/SectionWrapper";
import { SKILLS } from "@/lib/data";

const ICON_MAP: Record<string, React.ReactNode> = {
  Code2: <Code2 className="w-5 h-5" />,
  Layout: <Layout className="w-5 h-5" />,
  Server: <Server className="w-5 h-5" />,
  Database: <Database className="w-5 h-5" />,
  Cloud: <Cloud className="w-5 h-5" />,
  Brain: <Brain className="w-5 h-5" />,
  TestTube: <TestTube className="w-5 h-5" />,
  Cpu: <Cpu className="w-5 h-5" />,
};

export function Skills() {
  return (
    <SectionWrapper id="skills" className="bg-secondary/30">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          title="Technical Skills"
          subtitle="What I work with"
          highlight="Skills"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {SKILLS.map((skill, i) => (
            <motion.div
              key={skill.category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              whileHover={{ y: -4, scale: 1.02 }}
              className="group p-5 rounded-2xl bg-card border border-border hover:border-primary/30 transition-all hover:shadow-xl hover:shadow-primary/5 cursor-default"
            >
              {/* Icon & title */}
              <div className="flex items-center gap-3 mb-4">
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${skill.color} flex items-center justify-center text-white shadow-md group-hover:scale-110 transition-transform`}>
                  {ICON_MAP[skill.icon]}
                </div>
                <h3 className="font-bold text-sm">{skill.category}</h3>
              </div>

              {/* Skills */}
              <div className="flex flex-wrap gap-1.5">
                {skill.items.map((item, j) => (
                  <motion.span
                    key={item}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05 + j * 0.03 + 0.2 }}
                    className="px-2.5 py-1 text-xs rounded-lg bg-secondary text-foreground border border-border font-medium hover:border-primary/40 hover:bg-primary/5 transition-colors"
                  >
                    {item}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}

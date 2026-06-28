"use client";

import { motion } from "framer-motion";
import { GraduationCap, MapPin, Calendar, Award } from "lucide-react";
import { SectionWrapper, SectionHeader } from "@/components/shared/SectionWrapper";
import { EDUCATION } from "@/lib/data";

export function Education() {
  return (
    <SectionWrapper id="education">
      <div className="max-w-3xl mx-auto">
        <SectionHeader
          title="Education"
          subtitle="Academic background"
          highlight="Education"
        />

        <div className="space-y-6">
          {EDUCATION.map((edu, i) => (
            <motion.div
              key={edu.institution}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="group relative p-6 rounded-2xl bg-card border border-border hover:border-primary/30 transition-all hover:shadow-xl hover:shadow-primary/5"
            >
              <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                {/* Icon */}
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center flex-shrink-0 shadow-lg shadow-indigo-500/30 group-hover:scale-110 transition-transform">
                  <GraduationCap className="w-6 h-6 text-white" />
                </div>

                <div className="flex-1">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3">
                    <div>
                      <h3 className="font-bold text-base">{edu.institution}</h3>
                      <p className="text-primary font-semibold text-sm">{edu.degree}</p>
                    </div>
                    <div className="flex flex-col gap-1 text-xs text-muted-foreground sm:text-right">
                      <span className="flex items-center gap-1 sm:justify-end">
                        <Calendar className="w-3 h-3" />
                        {edu.period}
                      </span>
                      {edu.location && (
                        <span className="flex items-center gap-1 sm:justify-end">
                          <MapPin className="w-3 h-3" />
                          {edu.location}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Grade */}
                  <div className="flex items-center gap-2">
                    <Award className="w-4 h-4 text-amber-500" />
                    <span className="text-sm text-muted-foreground">{edu.gradeLabel}:</span>
                    <span className="text-sm font-bold text-amber-500">{edu.grade}</span>
                  </div>
                </div>
              </div>

              {/* Decorative gradient */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-indigo-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}

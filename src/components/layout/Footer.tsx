"use client";

import { motion } from "framer-motion";
import { Github, Linkedin, Mail, ExternalLink, Heart, Terminal } from "lucide-react";
import { SOCIAL_LINKS } from "@/lib/data";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-background/80 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-2"
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
              <Terminal className="w-4 h-4 text-white" />
            </div>
            <div>
              <p className="font-bold text-sm">Sagar Das</p>
              <p className="text-xs text-muted-foreground">Software Engineer</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="flex items-center gap-4"
          >
            {[
              { href: SOCIAL_LINKS.github, icon: <Github className="w-4 h-4" />, label: "GitHub" },
              { href: SOCIAL_LINKS.linkedin, icon: <Linkedin className="w-4 h-4" />, label: "LinkedIn" },
              { href: SOCIAL_LINKS.leetcode, icon: <ExternalLink className="w-4 h-4" />, label: "LeetCode" },
              { href: `mailto:${SOCIAL_LINKS.email}`, icon: <Mail className="w-4 h-4" />, label: "Email" },
            ].map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.href.startsWith("mailto") ? undefined : "_blank"}
                rel="noopener noreferrer"
                aria-label={link.label}
                className="w-9 h-9 rounded-full bg-secondary flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors border border-border"
              >
                {link.icon}
              </a>
            ))}
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-sm text-muted-foreground flex items-center gap-1"
          >
            Built with <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500" /> © {year} Sagar Das
          </motion.p>
        </div>
      </div>
    </footer>
  );
}

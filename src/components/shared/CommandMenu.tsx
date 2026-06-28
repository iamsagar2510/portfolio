"use client";

import { useEffect, useState } from "react";
import { Command } from "cmdk";
import { motion, AnimatePresence } from "framer-motion";
import {
  Home,
  User,
  Briefcase,
  Code2,
  FolderGit2,
  Trophy,
  GraduationCap,
  Mail,
  Github,
  Linkedin,
  ExternalLink,
  Download,
  X,
} from "lucide-react";
import { SOCIAL_LINKS } from "@/lib/data";
import { scrollToSection } from "@/lib/scroll";

interface CommandItem {
  label: string;
  icon: React.ReactNode;
  action: () => void;
  group: string;
}

export function CommandMenu() {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((o) => !o);
      }
      if (e.key === "Escape") setOpen(false);
    };

    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);

  const go = (id: string) => { scrollToSection(id); setOpen(false); };
  const open_ = (url: string) => { window.open(url, "_blank"); setOpen(false); };

  const navItems: CommandItem[] = [
    { label: "Home", icon: <Home className="w-4 h-4" />, action: () => go("hero"), group: "Navigate" },
    { label: "About", icon: <User className="w-4 h-4" />, action: () => go("about"), group: "Navigate" },
    { label: "Experience", icon: <Briefcase className="w-4 h-4" />, action: () => go("experience"), group: "Navigate" },
    { label: "Skills", icon: <Code2 className="w-4 h-4" />, action: () => go("skills"), group: "Navigate" },
    { label: "Projects", icon: <FolderGit2 className="w-4 h-4" />, action: () => go("projects"), group: "Navigate" },
    { label: "Achievements", icon: <Trophy className="w-4 h-4" />, action: () => go("achievements"), group: "Navigate" },
    { label: "Education", icon: <GraduationCap className="w-4 h-4" />, action: () => go("education"), group: "Navigate" },
    { label: "Contact", icon: <Mail className="w-4 h-4" />, action: () => go("contact"), group: "Navigate" },
  ];

  const socialItems: CommandItem[] = [
    { label: "GitHub", icon: <Github className="w-4 h-4" />, action: () => open_(SOCIAL_LINKS.github), group: "Social" },
    { label: "LinkedIn", icon: <Linkedin className="w-4 h-4" />, action: () => open_(SOCIAL_LINKS.linkedin), group: "Social" },
    { label: "LeetCode", icon: <ExternalLink className="w-4 h-4" />, action: () => open_(SOCIAL_LINKS.leetcode), group: "Social" },
    { label: "Download Resume", icon: <Download className="w-4 h-4" />, action: () => open_("/resume.pdf"), group: "Social" },
  ];

  const allItems = [...navItems, ...socialItems];
  const groups = ["Navigate", "Social"];

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] flex items-start justify-center pt-[20vh] px-4"
          >
            <motion.div
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setOpen(false)}
            />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Command menu"
              initial={{ opacity: 0, scale: 0.95, y: -20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -20 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="relative w-full max-w-lg z-10"
            >
              <Command
                className="rounded-2xl border border-border bg-card shadow-2xl overflow-hidden"
                shouldFilter={false}
              >
                <div className="flex items-center gap-3 px-4 py-3 border-b border-border">
                  <Code2 className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                  <Command.Input
                    value={search}
                    onValueChange={setSearch}
                    placeholder="Search commands..."
                    className="flex-1 bg-transparent outline-none text-sm placeholder:text-muted-foreground"
                  />
                  <button onClick={() => setOpen(false)} className="text-muted-foreground hover:text-foreground transition-colors" aria-label="Close command menu">
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <Command.List className="max-h-72 overflow-y-auto p-2">
                  <Command.Empty className="py-8 text-center text-sm text-muted-foreground">
                    No results found.
                  </Command.Empty>
                  {groups.map((group) => {
                    const items = allItems.filter(
                      (item) =>
                        item.group === group &&
                        item.label.toLowerCase().includes(search.toLowerCase())
                    );
                    if (!items.length) return null;
                    return (
                      <Command.Group key={group} heading={group} className="[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-semibold [&_[cmdk-group-heading]]:text-muted-foreground">
                        {items.map((item) => (
                          <Command.Item
                            key={item.label}
                            onSelect={item.action}
                            className="flex items-center gap-3 px-3 py-2.5 rounded-lg cursor-pointer hover:bg-accent transition-colors text-sm aria-selected:bg-accent"
                          >
                            <span className="text-primary">{item.icon}</span>
                            <span>{item.label}</span>
                          </Command.Item>
                        ))}
                      </Command.Group>
                    );
                  })}
                </Command.List>
                <div className="px-4 py-2 border-t border-border flex items-center gap-4 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <kbd className="px-1.5 py-0.5 rounded bg-muted text-[10px] font-mono">↑↓</kbd> navigate
                  </span>
                  <span className="flex items-center gap-1">
                    <kbd className="px-1.5 py-0.5 rounded bg-muted text-[10px] font-mono">↵</kbd> select
                  </span>
                  <span className="flex items-center gap-1">
                    <kbd className="px-1.5 py-0.5 rounded bg-muted text-[10px] font-mono">Esc</kbd> close
                  </span>
                </div>
              </Command>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

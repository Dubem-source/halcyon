"use client";
import { motion } from "motion/react";
import { EASE } from "@/lib/motion";

// Re-mounts on every navigation, so each page fades and slides in.
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

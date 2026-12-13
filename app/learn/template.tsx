"use client";
import { motion, MotionConfig } from "framer-motion";

/** Every student screen eases in like a native app screen. Calmer for people who turn motion off. */
export default function LearnTemplate({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.32, ease: [0.2, 0.8, 0.2, 1] }}>
        {children}
      </motion.div>
    </MotionConfig>
  );
}

"use client"

import { motion } from "framer-motion"
import { EASE, SplitWords } from "@/components/motion"

export function SectionHeader({
  eyebrow,
  title,
  lead,
  isInView,
  align = "center",
}: {
  eyebrow: string
  title: string
  lead?: string
  isInView: boolean
  align?: "center" | "left"
}) {
  const centered = align === "center"

  return (
    <div className={centered ? "text-center mb-12" : "mb-12"}>
      <motion.span
        initial={{ opacity: 0, y: 12, scale: 0.9 }}
        animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
        transition={{ duration: 0.6, ease: EASE }}
        className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium uppercase tracking-wider mb-4"
      >
        {eyebrow}
      </motion.span>

      <h2 className="text-3xl md:text-4xl font-bold mb-3">
        <SplitWords
          key={title}
          text={title}
          show={isInView}
          delay={0.1}
          stagger={0.08}
          className="gradient-text-words"
        />
      </h2>

      <motion.div
        aria-hidden
        initial={{ scaleX: 0, opacity: 0 }}
        animate={isInView ? { scaleX: 1, opacity: 1 } : {}}
        transition={{ duration: 0.9, delay: 0.35, ease: EASE }}
        className={`h-0.5 w-16 rounded-full bg-linear-to-r from-primary to-violet-400 mb-5 ${
          centered ? "mx-auto origin-center" : "origin-left"
        }`}
      />

      {lead && (
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.3, ease: EASE }}
          className={`text-muted-foreground text-lg ${centered ? "max-w-2xl mx-auto" : "max-w-2xl"}`}
        >
          {lead}
        </motion.p>
      )}
    </div>
  )
}

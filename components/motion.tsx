"use client"

import { motion, useReducedMotion, useScroll, useSpring, type Variants } from "framer-motion"
import { useRef, type ReactNode } from "react"

/** Ease-out-expo — the curve every reveal on the page shares. */
export const EASE = [0.22, 1, 0.36, 1] as const

/** Thin gradient bar under the navbar that tracks how far down the page you are. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 })

  return (
    <motion.div
      aria-hidden
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-0.5 origin-left z-60 bg-linear-to-r from-primary via-cyan-400 to-violet-400"
    />
  )
}

const wordsParent: Variants = {
  hidden: { opacity: 0 },
  shown: ({ stagger, delay }: { stagger: number; delay: number }) => ({
    opacity: 1,
    transition: { duration: 0.2, delay, staggerChildren: stagger, delayChildren: delay },
  }),
}

const word: Variants = {
  hidden: { opacity: 0, y: "0.5em", filter: "blur(8px)" },
  shown: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.7, ease: EASE } },
}

/**
 * Splits text into words that rise out of a blur one after another.
 * The wrapper itself animates opacity too, so the reveal failsafe in layout.tsx —
 * which reads the computed opacity of the h1 and its ancestors — still sees it.
 */
export function SplitWords({
  text,
  as = "span",
  className,
  show,
  stagger = 0.06,
  delay = 0,
}: {
  text: string
  as?: "span" | "h1" | "h2"
  className?: string
  show: boolean
  stagger?: number
  delay?: number
}) {
  const Tag = motion[as]
  const words = text.split(" ")
  return (
    <Tag
      className={className}
      variants={wordsParent}
      custom={{ stagger, delay }}
      initial="hidden"
      animate={show ? "shown" : "hidden"}
      aria-label={text}
    >
      {words.map((w, i) => (
        <motion.span
          key={`${w}-${i}`}
          variants={word}
          className="inline-block whitespace-pre will-change-transform"
          aria-hidden
        >
          {w}
          {i < words.length - 1 ? " " : ""}
        </motion.span>
      ))}
    </Tag>
  )
}

/**
 * Card surface that leans toward the pointer and carries a soft spotlight under it.
 * Pointer position is written straight to CSS variables, so moving the mouse never
 * re-renders React. Touch devices and reduced-motion users get a flat card.
 */
export function TiltSurface({
  children,
  className = "",
  max = 6,
}: {
  children: ReactNode
  className?: string
  max?: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return
    const el = ref.current
    if (!el) return
    const r = el.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width
    const y = (e.clientY - r.top) / r.height
    el.style.setProperty("--mx", `${x * 100}%`)
    el.style.setProperty("--my", `${y * 100}%`)
    if (!reduce) {
      el.style.setProperty("--ry", `${(x - 0.5) * max * 2}deg`)
      el.style.setProperty("--rx", `${(0.5 - y) * max * 2}deg`)
    }
  }

  const onLeave = () => {
    const el = ref.current
    if (!el) return
    el.style.setProperty("--rx", "0deg")
    el.style.setProperty("--ry", "0deg")
  }

  return (
    <div ref={ref} onPointerMove={onMove} onPointerLeave={onLeave} className={`tilt-surface ${className}`}>
      {children}
    </div>
  )
}

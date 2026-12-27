"use client"

import { motion, useScroll, useTransform, type Variants } from "framer-motion"
import Image from "next/image"
import { ArrowDown, Download } from "lucide-react"
import { Button } from "@/components/ui/button"
import { CV_URL } from "@/lib/content"
import { useI18n } from "@/lib/i18n/context"
import { EASE, SplitWords } from "@/components/motion"

const column: Variants = {
  hidden: { opacity: 0 },
  shown: { opacity: 1, transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
}

const rise: Variants = {
  hidden: { opacity: 0, y: 24, filter: "blur(6px)" },
  shown: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.8, ease: EASE } },
}

export function HeroSection() {
  const { t, locale } = useI18n()
  // Gentle parallax: the portrait drifts up and fades as the hero scrolls away.
  const { scrollY } = useScroll()
  const portraitY = useTransform(scrollY, [0, 600], [0, -80])
  const portraitOpacity = useTransform(scrollY, [0, 500], [1, 0.3])

  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center relative pt-28 pb-20 px-4 md:px-8"
    >
      <div className="max-w-6xl mx-auto w-full">
        <div className="grid md:grid-cols-[1.25fr_1fr] gap-12 items-center">
          <motion.div
            variants={column}
            initial="hidden"
            animate="shown"
            className="order-2 md:order-1"
          >
            <motion.p variants={rise} className="text-primary font-mono text-sm mb-4">
              {t.hero.role}
            </motion.p>

            <SplitWords
              key={t.hero.headline}
              as="h1"
              text={t.hero.headline}
              show
              delay={0.25}
              className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] mb-6 text-balance"
            />

            <motion.p
              variants={rise}
              className="text-muted-foreground leading-relaxed mb-8 max-w-xl text-lg"
            >
              {t.hero.intro}
            </motion.p>

            <motion.div variants={rise} className="flex flex-wrap gap-3 mb-8">
              <Button
                asChild
                className="sheen bg-primary text-primary-foreground hover:bg-primary/90 glow transition-transform hover:-translate-y-0.5"
              >
                <a href="#work">{t.hero.ctaWork}</a>
              </Button>
              <Button variant="outline" asChild className="border-primary/50 hover:bg-primary/10">
                <a href="#contact">{t.hero.ctaContact}</a>
              </Button>
              <Button variant="ghost" asChild className="text-muted-foreground hover:text-foreground">
                <a href={CV_URL[locale]} download>
                  <Download className="w-4 h-4 mr-2" />
                  {t.hero.ctaCv}
                </a>
              </Button>
            </motion.div>

            <motion.p variants={rise} className="inline-flex items-center gap-2 text-sm text-muted-foreground">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
              </span>
              {t.hero.availability}
            </motion.p>
          </motion.div>

          <motion.div
            style={{ y: portraitY, opacity: portraitOpacity }}
            className="order-1 md:order-2 flex justify-center"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.85, rotate: -6 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 1, delay: 0.2, ease: EASE }}
              className="relative"
            >
              <div className="absolute inset-0 bg-primary/25 blur-3xl rounded-full scale-75" />
              <div className="portrait-ring absolute -inset-1.5 rounded-full opacity-80" aria-hidden />
              <div className="relative w-56 h-56 md:w-72 md:h-72 rounded-full overflow-hidden border-4 border-background glow">
                <Image
                  src="/images/profile.png"
                  alt={t.hero.imageAlt}
                  fill
                  sizes="(max-width: 768px) 224px, 288px"
                  className="object-cover"
                  priority
                />
              </div>
            </motion.div>
          </motion.div>
        </div>

        <motion.a
          href="#focus"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="hidden md:flex absolute bottom-8 left-1/2 -translate-x-1/2 flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
        >
          <span className="text-xs font-mono">{t.hero.scroll}</span>
          <ArrowDown className="w-4 h-4 animate-bounce" />
        </motion.a>
      </div>
    </section>
  )
}

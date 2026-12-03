"use client"

import { AnimatePresence, motion, useInView, type Variants } from "framer-motion"
import { useRef, useState } from "react"
import { ArrowUpRight, ChevronDown, ChevronUp, ExternalLink, Github, Sparkles } from "lucide-react"
import Image from "next/image"
import { Badge } from "@/components/ui/badge"
import { projects } from "@/lib/content"
import { useI18n } from "@/lib/i18n/context"
import { SectionHeader } from "@/components/section-header"
import { EASE, TiltSurface } from "@/components/motion"

const INITIAL_OTHERS = 6

const featuredCard: Variants = {
  hidden: (index: number) => ({ opacity: 0, y: 48, x: index % 2 === 1 ? 24 : -24 }),
  shown: { opacity: 1, y: 0, x: 0, transition: { duration: 0.9, ease: EASE } },
}

/**
 * Screenshot that wipes in from the left, triggered by the link box around it
 * (never by the clipped layer itself). Don't put this inside a
 * transform-style: preserve-3d parent: IntersectionObserver then stops firing
 * for it in Chrome and the screenshot stays invisible.
 */
function FeaturedImage({
  href,
  label,
  image,
  flip,
}: {
  href: string
  label: string
  image: string | null
  flip: boolean
}) {
  const ref = useRef<HTMLAnchorElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.2 })

  return (
    <a
      ref={ref}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`relative h-56 md:h-auto md:min-h-76 overflow-hidden bg-secondary/40 ${
        flip ? "md:order-2" : ""
      }`}
      aria-label={label}
    >
      <motion.div
        className="absolute inset-0"
        initial={{ opacity: 0, clipPath: "inset(0 100% 0 0)" }}
        animate={inView ? { opacity: 1, clipPath: "inset(0 0% 0 0)" } : {}}
        transition={{ duration: 1.1, delay: 0.15, ease: EASE }}
      >
        {image ? (
          <Image
            src={image}
            alt=""
            fill
            sizes="(max-width: 768px) 100vw, 45vw"
            className="object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.06]"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center bg-linear-to-br from-primary/20 via-secondary/40 to-transparent">
            <span className="font-mono text-3xl md:text-4xl font-bold text-primary/40 px-6 text-center">
              {label.split("—")[0].trim()}
            </span>
          </div>
        )}
      </motion.div>
      <div className="absolute inset-0 bg-linear-to-br from-primary/10 to-transparent" />
    </a>
  )
}

export function ProjectsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.05 })
  const { t } = useI18n()
  const [showAll, setShowAll] = useState(false)

  const featured = projects.filter((p) => p.featured)
  const others = projects.filter((p) => !p.featured)
  const visibleOthers = showAll ? others : others.slice(0, INITIAL_OTHERS)

  return (
    <section id="work" className="py-24 px-4 md:px-8 relative">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <SectionHeader
          eyebrow={t.projects.eyebrow}
          title={t.projects.title}
          lead={t.projects.lead}
          isInView={isInView}
        />

        <div className="space-y-6 mb-16">
          {featured.map((project, index) => {
            const copy = t.projects.items[project.id]
            const primaryLink = project.liveUrl ?? project.repos[0]?.url ?? "#"

            return (
              <motion.article
                key={project.id}
                custom={index}
                variants={featuredCard}
                initial="hidden"
                whileInView="shown"
                viewport={{ once: true, amount: 0.2 }}
              >
              <TiltSurface
                max={2.5}
                className="glass rounded-2xl overflow-hidden grid md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] group"
              >
                <FeaturedImage
                  href={primaryLink}
                  label={copy.title}
                  image={project.image}
                  flip={index % 2 === 1}
                />

                <div className="p-7 md:p-9 flex flex-col justify-center">
                  <p className="font-mono text-xs text-muted-foreground mb-3">{project.year}</p>

                  <h3 className="text-2xl font-bold mb-3 leading-snug">
                    <a
                      href={primaryLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-primary transition-colors inline-flex items-start gap-1.5"
                    >
                      {copy.title}
                      <ArrowUpRight className="w-4 h-4 mt-1.5 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </a>
                  </h3>

                  <p className="text-muted-foreground leading-relaxed mb-5">{copy.description}</p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.map((tag) => (
                      <Badge
                        key={tag}
                        variant="secondary"
                        className="bg-primary/10 text-primary border-primary/20 font-normal"
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-5">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-primary hover:text-primary/80 transition-colors text-sm font-medium"
                      >
                        <ExternalLink className="w-4 h-4" />
                        {t.projects.live}
                      </a>
                    )}
                    {project.repos.map((repo) => (
                      <a
                        key={repo.url}
                        href={repo.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors text-sm font-medium"
                      >
                        <Github className="w-4 h-4" />
                        {project.repos.length > 1 ? `${t.projects.code} · ${repo.label}` : t.projects.code}
                      </a>
                    ))}
                  </div>
                </div>
              </TiltSurface>
              </motion.article>
            )
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.7, ease: EASE }}
          className="text-center mb-8"
        >
          <h3 className="text-lg font-semibold mb-1">{t.projects.otherTitle}</h3>
          <p className="text-sm text-muted-foreground">{t.projects.otherLead}</p>
        </motion.div>

        <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <AnimatePresence initial={false} mode="popLayout">
          {visibleOthers.map((project, index) => {
            const copy = t.projects.items[project.id]
            const primaryLink = project.liveUrl ?? project.repos[0]?.url ?? null
            const Card = primaryLink ? motion.a : motion.div

            return (
              <Card
                key={project.id}
                {...(primaryLink
                  ? { href: primaryLink, target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                layout
                initial={{ opacity: 0, y: 32, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94, transition: { duration: 0.25 } }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.7, delay: (index % 3) * 0.08, ease: EASE }}
                className="block h-full"
              >
              <TiltSurface
                className={`glass rounded-xl overflow-hidden group flex flex-col h-full ${
                  primaryLink ? "hover:border-primary/40" : ""
                }`}
              >
                <div className="relative aspect-16/10 bg-secondary/40 overflow-hidden">
                  {project.isNew && (
                    <span className="absolute top-3 left-3 z-10 inline-flex items-center gap-1 rounded-full bg-primary px-2.5 py-1 text-[11px] font-semibold text-primary-foreground shadow-lg shadow-primary/30">
                      <Sparkles className="w-3 h-3" />
                      {t.projects.newBadge}
                    </span>
                  )}
                  {project.image ? (
                    <Image
                      src={project.image}
                      alt=""
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.07]"
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center bg-linear-to-br from-primary/15 to-transparent">
                      <span className="font-mono text-sm text-primary/40 px-4 text-center">
                        {copy.title}
                      </span>
                    </div>
                  )}
                </div>

                <div className="p-5 flex flex-col flex-1">
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <h4 className="font-semibold text-sm group-hover:text-primary transition-colors">
                      {copy.title}
                    </h4>
                    {primaryLink && (
                      <ArrowUpRight className="w-4 h-4 text-muted-foreground shrink-0 group-hover:text-primary transition-colors" />
                    )}
                  </div>

                  <p className="text-xs text-muted-foreground leading-relaxed mb-4 flex-1">
                    {copy.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="text-xs text-primary/70 font-mono bg-primary/5 px-2 py-0.5 rounded"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </TiltSurface>
              </Card>
            )
          })}
          </AnimatePresence>
        </motion.div>

        {others.length > INITIAL_OTHERS && (
          <div className="text-center mt-10">
            <button
              type="button"
              onClick={() => setShowAll(!showAll)}
              className="sheen inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary/10 text-primary hover:bg-primary/20 transition-all hover:-translate-y-0.5 font-medium text-sm"
            >
              {showAll ? (
                <>
                  {t.projects.showLess}
                  <ChevronUp className="w-4 h-4" />
                </>
              ) : (
                <>
                  {t.projects.showAll} ({others.length})
                  <ChevronDown className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </section>
  )
}

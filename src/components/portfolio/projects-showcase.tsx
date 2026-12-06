'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import * as DialogPrimitive from '@radix-ui/react-dialog'
import { ChevronLeft, ChevronRight, ExternalLink, FlaskConical, Github, Globe, Sparkles, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import type { PortfolioView } from '@/lib/portfolio-db'

type Project = PortfolioView['projects'][number]
type Variant = 'innovation' | 'professional'

const copy = {
  ar: {
    innovationEyebrow: 'مشاريع ابتكارية',
    innovationTitle: 'المشاريع الابتكارية',
    innovationLead:
      'ابتكارات في التقنية الصحية والأنظمة الذكية ساهمت في تحويلها إلى واقع: نماذج أولية ومنصات وتجارب ثلاثية الأبعاد ومواد عرض.',
    professionalEyebrow: 'أعمال احترافية',
    professionalTitle: 'المشاريع الاحترافية',
    professionalLead:
      'منصات ومواقع حيّة صمّمتها وبنيتها، منها عملي مستشاراً تقنياً وقائداً للبرمجيات في دقيقة طيران.',
    innovationTag: 'مشروع ابتكاري',
    professionalTag: 'مشروع احترافي',
    concept: 'نموذج أولي / مفهوم',
    about: 'عن المشروع',
    links: 'الروابط',
    close: 'إغلاق',
    previous: 'السابق',
    next: 'التالي',
    github: 'GitHub',
    extraLink: 'رابط إضافي',
    open: 'فتح تفاصيل المشروع',
    projects: 'مشروعاً',
  },
  en: {
    innovationEyebrow: 'Innovation projects',
    innovationTitle: 'Innovation Projects',
    innovationLead:
      'Health-tech and smart-system innovations I helped bring to life: prototypes, platforms, 3D experiences and pitch materials.',
    professionalEyebrow: 'Professional work',
    professionalTitle: 'Professional Projects',
    professionalLead:
      'Live platforms and websites I designed and built, including my work as technical consultant and software lead at Aviationsminute.',
    innovationTag: 'Innovation project',
    professionalTag: 'Professional project',
    concept: 'Prototype / concept',
    about: 'About the project',
    links: 'Links',
    close: 'Close',
    previous: 'Previous',
    next: 'Next',
    github: 'GitHub',
    extraLink: 'Additional link',
    open: 'Open project details',
    projects: 'projects',
  },
} as const

type Copy = (typeof copy)['ar'] | (typeof copy)['en']

function hostLabel(url: string) {
  try {
    const parsed = new URL(url)
    const path = parsed.pathname === '/' ? '' : parsed.pathname.replace(/\/$/, '')
    return `${parsed.host.replace(/^www\./, '')}${path}`
  } catch {
    return url
  }
}

function projectLinks(project: Project, t: Copy, liveDemo: string) {
  const urls: { label: string; url: string }[] = []
  if (project.demoUrl) urls.push({ label: '', url: project.demoUrl })
  for (const link of project.links ?? []) {
    if (!urls.some((item) => item.url === link.url)) urls.push(link)
  }
  return urls.map((link, index) => {
    const isGithub = /(^|\.)github\.com$/i.test(hostLabel(link.url).split('/')[0])
    return {
      url: link.url,
      host: hostLabel(link.url),
      isGithub,
      label: link.label || (isGithub ? t.github : index === 0 ? liveDemo : t.extraLink),
    }
  })
}

function useCarousel() {
  const ref = useRef<HTMLDivElement>(null)
  const [edges, setEdges] = useState({ start: true, end: false })

  const update = useCallback(() => {
    const el = ref.current
    if (!el) return
    const max = el.scrollWidth - el.clientWidth
    const pos = Math.abs(el.scrollLeft)
    setEdges({ start: pos < 4, end: pos >= max - 4 })
  }, [])

  useEffect(() => {
    const el = ref.current
    if (!el) return
    update()
    el.addEventListener('scroll', update, { passive: true })
    const observer = new ResizeObserver(update)
    observer.observe(el)
    return () => {
      el.removeEventListener('scroll', update)
      observer.disconnect()
    }
  }, [update])

  const scrollByPage = useCallback((direction: 1 | -1) => {
    const el = ref.current
    if (!el) return
    const rtl = getComputedStyle(el).direction === 'rtl'
    el.scrollBy({ left: direction * (rtl ? -1 : 1) * el.clientWidth * 0.85, behavior: 'smooth' })
  }, [])

  return { ref, edges, scrollByPage }
}

function ProjectImage({
  src,
  alt,
  sizes,
  priority,
  className,
}: {
  src: string
  alt: string
  sizes: string
  priority?: boolean
  className?: string
}) {
  const [portrait, setPortrait] = useState(false)
  const imgRef = useRef<HTMLImageElement>(null)

  useEffect(() => {
    const img = imgRef.current
    if (img?.complete && img.naturalHeight > img.naturalWidth) setPortrait(true)
  }, [src])

  return (
    <>
      {portrait ? (
        <Image
          src={src}
          alt=""
          aria-hidden
          fill
          sizes="160px"
          className="scale-125 object-cover opacity-50 blur-2xl"
        />
      ) : null}
      <Image
        ref={imgRef}
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        onLoad={(event) => {
          const img = event.currentTarget
          setPortrait(img.naturalHeight > img.naturalWidth)
        }}
        className={cn(
          'transition-transform duration-500 group-hover:scale-[1.04]',
          portrait ? 'relative object-contain p-2' : 'object-cover',
          className
        )}
      />
    </>
  )
}

function Placeholder({ name }: { name: string }) {
  return (
    <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-indigo-500/20 via-purple-500/15 to-pink-500/20">
      <Sparkles className="h-8 w-8 text-primary/70" aria-hidden />
      <span className="sr-only">{name}</span>
    </div>
  )
}

function ProjectCard({
  project,
  variant,
  t,
  onOpen,
  eager,
}: {
  project: Project
  variant: Variant
  t: Copy
  onOpen: (project: Project, trigger: HTMLElement) => void
  eager?: boolean
}) {
  const sizes = '(min-width: 1280px) 25vw, (min-width: 1024px) 30vw, (min-width: 640px) 45vw, 80vw'

  if (variant === 'innovation') {
    return (
      <div
        className="snap-start shrink-0 basis-[82%] sm:basis-[46%] lg:basis-[31%] xl:basis-[calc((100%-3.75rem)/4)]"
        role="listitem"
      >
        <button
          type="button"
          onClick={(event) => onOpen(project, event.currentTarget)}
          aria-label={`${t.open}: ${project.name}`}
          aria-haspopup="dialog"
          className="group block w-full rounded-2xl bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 p-[1px] text-start shadow-lg shadow-indigo-500/10 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_36px_-6px_rgba(139,92,246,0.65)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          <span className="relative block aspect-[5/6] overflow-hidden rounded-[15px] bg-neutral-950">
            {project.imageUrl ? (
              <ProjectImage src={project.imageUrl} alt="" sizes={sizes} priority={eager} />
            ) : (
              <Placeholder name={project.name} />
            )}
            <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent" />
            <span className="absolute inset-x-0 bottom-0 block p-4 sm:p-5">
              <span dir="auto" className="block break-words text-lg font-bold leading-snug text-white sm:text-xl">
                {project.name}
              </span>
              <span className="mt-2 block h-0.5 w-10 rounded-full bg-gradient-to-r from-indigo-400 to-pink-400 transition-all duration-300 group-hover:w-20" />
            </span>
          </span>
        </button>
      </div>
    )
  }

  return (
    <div
      className="snap-start shrink-0 basis-[82%] sm:basis-[46%] lg:basis-[31%] xl:basis-[calc((100%-3.75rem)/4)]"
      role="listitem"
    >
      <button
        type="button"
        onClick={(event) => onOpen(project, event.currentTarget)}
        aria-label={`${t.open}: ${project.name}`}
        aria-haspopup="dialog"
        className="group block w-full overflow-hidden rounded-2xl border bg-card text-start transition-all duration-300 hover:-translate-y-1 hover:border-primary/60 hover:shadow-lg hover:shadow-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
      >
        <span className="relative block aspect-[16/10] overflow-hidden bg-muted">
          {project.imageUrl ? (
            <ProjectImage src={project.imageUrl} alt="" sizes={sizes} priority={eager} />
          ) : (
            <Placeholder name={project.name} />
          )}
        </span>
        <span dir="auto" className="block break-words px-4 py-3.5 text-base font-semibold leading-snug">
          {project.name}
        </span>
      </button>
    </div>
  )
}

function ProjectRow({
  projects,
  variant,
  title,
  eyebrow,
  lead,
  count,
  t,
  onOpen,
}: {
  projects: Project[]
  variant: Variant
  title: string
  eyebrow: string
  lead: string
  count: string
  t: Copy
  onOpen: (project: Project, trigger: HTMLElement) => void
}) {
  const { ref, edges, scrollByPage } = useCarousel()
  const innovation = variant === 'innovation'

  const onKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.target !== event.currentTarget) return
    const rtl = getComputedStyle(event.currentTarget).direction === 'rtl'
    if (event.key === 'ArrowRight') scrollByPage(rtl ? -1 : 1)
    else if (event.key === 'ArrowLeft') scrollByPage(rtl ? 1 : -1)
  }

  const arrowClass =
    'hidden h-10 w-10 shrink-0 items-center justify-center rounded-full border bg-background/80 backdrop-blur transition-all hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-35 md:flex'

  return (
    <div
      className={cn(
        'relative',
        innovation &&
          'overflow-hidden rounded-3xl border border-primary/25 bg-gradient-to-br from-indigo-500/10 via-purple-500/5 to-pink-500/10 p-4 sm:p-6 lg:p-8'
      )}
    >
      {innovation ? (
        <>
          <div className="pointer-events-none absolute -top-24 start-1/4 h-64 w-64 rounded-full bg-indigo-500/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 end-1/4 h-64 w-64 rounded-full bg-pink-500/15 blur-3xl" />
        </>
      ) : null}

      <div className="relative mb-6 flex items-end justify-between gap-4">
        <div className="min-w-0">
          <p className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-primary">
            {innovation ? <Sparkles className="h-3.5 w-3.5" aria-hidden /> : null}
            {eyebrow}
            <span className="font-normal normal-case tracking-normal text-muted-foreground">
              · {projects.length} {count}
            </span>
          </p>
          <h3 className={cn('font-bold tracking-tight', innovation ? 'gradient-text text-3xl sm:text-4xl' : 'text-2xl sm:text-3xl')}>
            {title}
          </h3>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">{lead}</p>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            className={arrowClass}
            onClick={() => scrollByPage(-1)}
            disabled={edges.start}
            aria-label={t.previous}
          >
            <ChevronLeft className="h-5 w-5 rtl:rotate-180" aria-hidden />
          </button>
          <button
            type="button"
            className={arrowClass}
            onClick={() => scrollByPage(1)}
            disabled={edges.end}
            aria-label={t.next}
          >
            <ChevronRight className="h-5 w-5 rtl:rotate-180" aria-hidden />
          </button>
        </div>
      </div>

      <div
        ref={ref}
        role="list"
        tabIndex={0}
        aria-label={title}
        onKeyDown={onKeyDown}
        className="relative -my-3 flex snap-x snap-mandatory gap-[1.25rem] overflow-x-auto overscroll-x-contain scroll-smooth py-3 [-ms-overflow-style:none] [scrollbar-width:none] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [&::-webkit-scrollbar]:hidden"
      >
        {projects.map((project, index) => (
          <ProjectCard
            key={`${project.name}-${index}`}
            project={project}
            variant={variant}
            t={t}
            onOpen={onOpen}
            eager={index < 2 && innovation}
          />
        ))}
      </div>
    </div>
  )
}

function ProjectDialog({
  project,
  t,
  liveDemo,
  onClose,
  returnFocusTo,
}: {
  project: Project | null
  t: Copy
  liveDemo: string
  onClose: () => void
  returnFocusTo: React.MutableRefObject<HTMLElement | null>
}) {
  const lastProject = useRef<Project | null>(null)
  if (project) lastProject.current = project
  const shown = project ?? lastProject.current
  const innovation = shown?.category === 'innovation'
  const links = shown ? projectLinks(shown, t, liveDemo) : []

  return (
    <DialogPrimitive.Root open={Boolean(project)} onOpenChange={(open) => (!open ? onClose() : undefined)}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-[60] bg-black/80 backdrop-blur-sm data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />
        <DialogPrimitive.Content
          onCloseAutoFocus={(event) => {
            event.preventDefault()
            returnFocusTo.current?.focus()
          }}
          className="fixed left-1/2 top-1/2 z-[61] max-h-[calc(100dvh-1.5rem)] w-[calc(100vw-1.5rem)] max-w-5xl -translate-x-1/2 -translate-y-1/2 overflow-y-auto overscroll-contain rounded-2xl border bg-background shadow-2xl focus-visible:outline-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95"
        >
          {shown ? (
            <div className="grid md:grid-cols-[1.2fr_1fr]">
              <div className="relative flex items-center justify-center bg-gradient-to-br from-indigo-500/15 via-purple-500/10 to-pink-500/10 p-3 sm:p-5">
                {shown.imageUrl ? (
                  <Image
                    src={shown.imageUrl}
                    alt={shown.name}
                    width={1400}
                    height={900}
                    sizes="(min-width: 768px) 55vw, 95vw"
                    className="h-auto max-h-[46dvh] w-full rounded-xl object-contain shadow-lg md:max-h-[70dvh]"
                  />
                ) : (
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl">
                    <Placeholder name={shown.name} />
                  </div>
                )}
              </div>

              <div className="flex flex-col gap-5 p-5 sm:p-7">
                <div>
                  <span
                    className={cn(
                      'mb-3 inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold',
                      innovation
                        ? 'border-primary/30 bg-primary/10 text-primary'
                        : 'border-border bg-muted text-muted-foreground'
                    )}
                  >
                    {innovation ? <Sparkles className="h-3.5 w-3.5" aria-hidden /> : null}
                    {innovation ? t.innovationTag : t.professionalTag}
                  </span>
                  <DialogPrimitive.Title dir="auto" className="break-words text-2xl font-bold leading-tight tracking-tight sm:text-3xl">
                    {shown.name}
                  </DialogPrimitive.Title>
                </div>

                <div>
                  <p className="mb-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-primary">{t.about}</p>
                  <DialogPrimitive.Description className="break-words text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {shown.desc}
                  </DialogPrimitive.Description>
                </div>

                {shown.tags.length ? (
                  <div className="flex flex-wrap gap-2">
                    {shown.tags.map((tag) => (
                      <span key={tag} className="rounded-md border border-primary/40 px-2.5 py-1 text-xs text-primary">
                        {tag}
                      </span>
                    ))}
                  </div>
                ) : null}

                {links.length ? (
                  <div>
                    <p className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-primary">{t.links}</p>
                    <div className="flex flex-col gap-2.5">
                      {links.map((link, index) => (
                        <Button
                          key={link.url}
                          asChild
                          variant={index === 0 ? 'gradient' : 'outline'}
                          className="h-auto min-h-11 justify-between gap-3 whitespace-normal px-4 py-2.5"
                        >
                          <a href={link.url} target="_blank" rel="noopener noreferrer">
                            <span className="flex min-w-0 items-center gap-2.5 text-start">
                              {link.isGithub ? (
                                <Github className="h-4 w-4 shrink-0" aria-hidden />
                              ) : (
                                <Globe className="h-4 w-4 shrink-0" aria-hidden />
                              )}
                              <span className="min-w-0">
                                <span className="block font-semibold">{link.label}</span>
                                <span dir="ltr" className="block truncate text-xs font-normal opacity-80 text-start">
                                  {link.host}
                                </span>
                              </span>
                            </span>
                            <ExternalLink className="h-4 w-4 shrink-0 opacity-80" aria-hidden />
                          </a>
                        </Button>
                      ))}
                    </div>
                  </div>
                ) : innovation ? (
                  <div>
                    <span className="inline-flex items-center gap-2 rounded-full border border-dashed px-3.5 py-1.5 text-xs text-muted-foreground">
                      <FlaskConical className="h-3.5 w-3.5" aria-hidden />
                      {t.concept}
                    </span>
                  </div>
                ) : null}
              </div>
            </div>
          ) : null}

          <DialogPrimitive.Close
            className="absolute end-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full border bg-background/85 backdrop-blur transition-colors hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            aria-label={t.close}
          >
            <X className="h-4 w-4" aria-hidden />
          </DialogPrimitive.Close>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  )
}

export function ProjectsShowcase({
  projects,
  language,
  liveDemo,
}: {
  projects: Project[]
  language: 'ar' | 'en'
  liveDemo: string
}) {
  const t = copy[language]
  const [active, setActive] = useState<Project | null>(null)
  const returnFocusTo = useRef<HTMLElement | null>(null)

  // Stable partition: innovation first, projects without any link last.
  const hasLink = (project: Project) => Boolean(project.demoUrl || project.links?.length)
  const innovation = projects
    .filter((project) => project.category === 'innovation')
    .sort((a, b) => Number(hasLink(b)) - Number(hasLink(a)))
  const professional = projects.filter((project) => project.category !== 'innovation')

  const open = useCallback((project: Project, trigger: HTMLElement) => {
    returnFocusTo.current = trigger
    setActive(project)
  }, [])

  return (
    <div className="space-y-12 sm:space-y-16">
      {innovation.length ? (
        <ProjectRow
          projects={innovation}
          variant="innovation"
          eyebrow={t.innovationEyebrow}
          title={t.innovationTitle}
          lead={t.innovationLead}
          count={t.projects}
          t={t}
          onOpen={open}
        />
      ) : null}
      {professional.length ? (
        <ProjectRow
          projects={professional}
          variant="professional"
          eyebrow={t.professionalEyebrow}
          title={t.professionalTitle}
          lead={t.professionalLead}
          count={t.projects}
          t={t}
          onOpen={open}
        />
      ) : null}
      <ProjectDialog
        project={active}
        t={t}
        liveDemo={liveDemo}
        onClose={() => setActive(null)}
        returnFocusTo={returnFocusTo}
      />
    </div>
  )
}

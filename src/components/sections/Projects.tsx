'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useSectionReveal } from '@/hooks/useSectionReveal'
import { gsap, ScrollTrigger, useGSAP, MOTION_OK, REDUCED, navOffset } from '@/lib/gsap'
import { useRef, useState, useEffect } from 'react'
import { projects, Project } from '@/lib/data'
import {
  FiExternalLink,
  FiEye,
  FiMonitor,
  FiTablet,
  FiSmartphone,
  FiRefreshCw,
  FiMaximize2,
  FiLock,
  FiShield,
  FiGrid,
  FiChevronLeft,
  FiChevronRight
} from 'react-icons/fi'
import ProjectPreviewModal from '@/components/ui/ProjectPreviewModal'
import ProjectThumbnail from '@/components/ui/ProjectThumbnail'
import RollText from '@/components/ui/RollText'

const MAX_TECH = 3

const categories = ['Featured', 'All', 'SaaS', 'ERP', 'Healthcare', 'Tools', 'E-commerce', 'Education', 'Logistics']

const previewLabel = (p: Project) => (p.screens ? 'Screenshots' : p.hasLiveDemo ? 'Live preview' : 'View architecture')

export default function Projects() {
  const ref = useRef<HTMLElement>(null)
  const galleryRef = useRef<HTMLDivElement>(null)
  const viewportRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const lastCategory = useRef('Featured')
  // true when vertical scroll drives the gallery sideways (vs. native swipe)
  const [galleryPinned, setGalleryPinned] = useState(true)
  useSectionReveal(ref)

  // State
  const [viewMode, setViewMode] = useState<'showcase' | 'grid'>('grid')
  const [activeCategory, setActiveCategory] = useState('Featured')
  const [selectedProject, setSelectedProject] = useState<Project>(
    projects.find((p) => p.hasLiveDemo) || projects[0]
  )
  const [modalProject, setModalProject] = useState<Project | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  // Showcase controls
  const [showcaseDevice, setShowcaseDevice] = useState<'desktop' | 'tablet' | 'mobile'>('desktop')
  const [showcaseLoading, setShowcaseLoading] = useState(false)
  const [showcaseKey, setShowcaseKey] = useState(0)
  const [showcaseLinkIdx, setShowcaseLinkIdx] = useState(0)
  const showcaseUrl = selectedProject.links?.[showcaseLinkIdx]?.url ?? selectedProject.link
  const tabsContainerRef = useRef<HTMLDivElement>(null)

  const handleScrollTabs = (direction: 'left' | 'right') => {
    if (tabsContainerRef.current) {
      tabsContainerRef.current.scrollBy({
        left: direction === 'left' ? -260 : 260,
        behavior: 'smooth',
      })
    }
  }

  // Auto-dismiss loading indicator after 1.2s max so it never gets stuck
  useEffect(() => {
    setShowcaseLoading(true)
    const timer = setTimeout(() => {
      setShowcaseLoading(false)
    }, 1200)
    return () => clearTimeout(timer)
  }, [selectedProject.id, showcaseKey, showcaseUrl])

  const inCategory = (cat: string) =>
    cat === 'All' ? projects : cat === 'Featured' ? projects.filter((p) => p.featured) : projects.filter((p) => p.category === cat)
  const filtered = inCategory(activeCategory)
  const moreProjects = projects.filter((p) => !p.featured)

  const handleSelectShowcaseProject = (project: Project) => {
    setSelectedProject(project)
    setShowcaseLinkIdx(0)
    setShowcaseLoading(true)
    setShowcaseKey((prev) => prev + 1)
  }

  const handleOpenModal = (project: Project) => {
    setModalProject(project)
    setIsModalOpen(true)
  }

  // ------------------------------------------------------------------
  // Horizontal gallery
  //  • Desktop: section pins and vertical scroll drives the cards sideways
  //  • Mobile / reduced motion: native horizontal swipe with snap
  // ------------------------------------------------------------------
  useGSAP(
    () => {
      if (viewMode !== 'grid' || !galleryRef.current || !viewportRef.current || !trackRef.current) {
        ScrollTrigger.refresh()
        return
      }
      const gallery = galleryRef.current
      const viewport = viewportRef.current
      const track = trackRef.current
      const cards = gsap.utils.toArray<HTMLElement>('[data-project-card]', track)
      const bar = gallery.querySelector<HTMLElement>('[data-gallery-progress]')
      const counter = gallery.querySelector<HTMLElement>('[data-gallery-counter]')

      const setProgress = (p: number) => {
        if (bar) gsap.set(bar, { scaleX: Math.max(0.04, p) })
        if (counter) {
          // the "more projects" end card isn't a project, so it doesn't count
          const total = cards.filter((c) => !c.hasAttribute('data-more-card')).length
          const idx = Math.min(total, Math.round(p * (total - 1)) + 1)
          counter.textContent = String(idx).padStart(2, '0')
        }
      }
      setProgress(0)

      // Cards re-enter with a stagger whenever the category filter changes
      if (lastCategory.current !== activeCategory) {
        lastCategory.current = activeCategory
        if (window.matchMedia(MOTION_OK).matches) {
          // animate the inner card so it doesn't fight the scrubbed wrapper tween below
          gsap.from(
            cards.map((c) => c.firstElementChild),
            {
              autoAlpha: 0,
              y: 40,
              rotate: 2,
              transition: 'none',
              stagger: 0.06,
              duration: 0.6,
              ease: 'power3.out',
              clearProps: 'transform,opacity,visibility,transition',
            }
          )
        }
      }

      const nativeSwipe = () => {
        setGalleryPinned(false)
        const onScroll = () => {
          const max = viewport.scrollWidth - viewport.clientWidth
          setProgress(max > 0 ? viewport.scrollLeft / max : 1)
        }
        viewport.addEventListener('scroll', onScroll, { passive: true })
        return () => viewport.removeEventListener('scroll', onScroll)
      }

      const mm = gsap.matchMedia()
      mm.add(
        {
          motion: MOTION_OK,
          reduced: REDUCED,
          // re-evaluate when crossing these widths (card sizes change)
          mobile: '(max-width: 639px)',
          tablet: '(min-width: 640px) and (max-width: 1023px)',
          desktop: '(min-width: 1024px)',
        },
        (ctx) => {
          if (ctx.conditions?.reduced) return nativeSwipe()

          // + left padding: on phones the track runs edge-to-edge (-mx-6 px-6), so the
          // last card should stop with the same 24px gutter it started with
          const distance = () =>
            Math.max(0, track.scrollWidth - viewport.clientWidth + parseFloat(getComputedStyle(viewport).paddingLeft))
          // Pin on any screen size — as long as the whole gallery fits below the navbar.
          // Otherwise (very short screens / landscape phones) fall back to native swipe.
          const fits = gallery.offsetHeight + navOffset() + 8 <= window.innerHeight
          if (distance() <= 0 || !fits) return nativeSwipe()

          {
            setGalleryPinned(true)
            gsap.set(viewport, { overflowX: 'hidden', scrollSnapType: 'none' })
            const tween = gsap.to(track, {
              x: () => -distance(),
              ease: 'none',
              scrollTrigger: {
                trigger: gallery,
                start: () => `top ${Math.max(navOffset(), (window.innerHeight - gallery.offsetHeight) / 2)}`,
                end: () => '+=' + distance(),
                pin: true,
                scrub: 0.8,
                anticipatePin: 1,
                invalidateOnRefresh: true,
                onUpdate: (self) => setProgress(self.progress),
              },
            })

            // Keyboard: tabbing to an off-screen card scrolls the page to it. Left alone, the browser
            // would scroll the clipped viewport itself and knock the track out of sync.
            const onFocus = (e: FocusEvent) => {
              const target = e.target as HTMLElement
              const card = target.closest<HTMLElement>('[data-project-card]')
              const st = tween.scrollTrigger
              if (!card || !st || !target.matches(':focus-visible')) return
              viewport.scrollLeft = 0
              const p = Math.min(1, card.offsetLeft / distance())
              window.scrollTo({ top: st.start + p * (st.end - st.start) })
            }
            track.addEventListener('focusin', onFocus)

            // Each card scales / straightens as it slides into view
            cards.forEach((card) => {
              gsap.fromTo(
                card,
                { scale: 0.94, opacity: 0.5 },
                {
                  scale: 1,
                  opacity: 1,
                  ease: 'power2.out',
                  scrollTrigger: {
                    trigger: card,
                    containerAnimation: tween,
                    start: 'left 100%',
                    end: 'left 65%',
                    scrub: true,
                  },
                }
              )
            })

            return () => track.removeEventListener('focusin', onFocus)
          }
        }
      )

      // this pin is created after triggers further down the page — re-order them by position first
      ScrollTrigger.sort()
      ScrollTrigger.refresh()
      return () => mm.revert()
    },
    { dependencies: [viewMode, activeCategory], revertOnUpdate: true, scope: ref }
  )

  const showcaseDeviceWidth = {
    desktop: 'w-full',
    tablet: 'w-full max-w-[768px]',
    mobile: 'w-full max-w-[380px]',
  }[showcaseDevice]

  return (
    <section id="projects" ref={ref} className="relative py-20 px-6 z-10 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span data-reveal="left" className="font-mono text-accent-blue text-sm tracking-widest font-semibold">04.</span>
              <h2 data-reveal-title className="font-display font-bold text-3xl sm:text-4xl text-text-primary">Featured Projects</h2>
            </div>
            <p data-reveal className="text-text-secondary font-body text-sm max-w-xl">
              Full-stack SaaS platforms, ERP systems, and tools built with Angular, React, Node.js and ASP.NET Core. Preview the live ones inside interactive browser frames.
            </p>
          </div>

          {/* View Mode Toggle (Showcase vs Grid) */}
          <div
            data-reveal="right"
            className="flex items-center p-1 rounded-xl bg-bg-card border border-fg/10 shadow-card self-start md:self-auto"
          >
            <button
              onClick={() => setViewMode('showcase')}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-mono font-medium transition-all duration-200 ${
                viewMode === 'showcase'
                  ? 'bg-accent-solid text-on-accent shadow-glow-sm'
                  : 'text-text-muted hover:text-text-primary'
              }`}
            >
              <FiMonitor size={14} />
              <span>
                Live Showcase<span className="hidden sm:inline"> (iframe)</span>
              </span>
            </button>
            <button
              onClick={() => setViewMode('grid')}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-mono font-medium transition-all duration-200 ${
                viewMode === 'grid'
                  ? 'bg-accent-solid text-on-accent shadow-glow-sm'
                  : 'text-text-muted hover:text-text-primary'
              }`}
            >
              <FiGrid size={14} />
              <span>Gallery</span>
            </button>
          </div>
        </div>

        {/* ========================================================
            VIEW MODE 1: INTERACTIVE LIVE SHOWCASE (MAC BROWSER FRAME)
           ======================================================== */}
        {viewMode === 'showcase' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            <div data-reveal="scale" className="space-y-6">
            {/* Project Picker Tabs with Sleek Navigation */}
            <div className="relative flex items-center gap-2">
              {/* Left Arrow Button */}
              <button
                onClick={() => handleScrollTabs('left')}
                className="hidden sm:flex items-center justify-center w-8 h-8 rounded-xl bg-bg-card border border-fg/10 text-text-muted hover:text-accent-blue hover:border-fg/25 shadow-sm transition-all flex-shrink-0 z-10"
                title="Scroll projects left"
                aria-label="Scroll projects left"
              >
                <FiChevronLeft size={16} />
              </button>

              {/* Scrollable Tabs Container */}
              <div
                ref={tabsContainerRef}
                className="flex items-center gap-2 overflow-x-auto py-1 scrollbar-none no-scrollbar scroll-smooth flex-1"
              >
                {projects.map((proj) => {
                  const isSelected = selectedProject.id === proj.id
                  return (
                    <button
                      key={proj.id}
                      onClick={() => handleSelectShowcaseProject(proj)}
                      className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-mono whitespace-nowrap transition-all duration-200 border flex-shrink-0 ${
                        isSelected
                          ? 'bg-accent-solid text-on-accent border-accent-blue shadow-glow-sm font-semibold'
                          : 'bg-bg-card border-fg/10 text-text-muted hover:text-text-primary hover:border-fg/25'
                      }`}
                    >
                      {proj.hasLiveDemo ? (
                        <span className={`w-2 h-2 rounded-full animate-pulse ${isSelected ? 'bg-on-accent' : 'bg-emerald-500'}`} />
                      ) : (
                        <FiShield size={12} className={isSelected ? 'text-on-accent' : 'text-text-muted'} />
                      )}
                      <span>{proj.name}</span>
                      <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${isSelected ? 'bg-on-accent/15 text-on-accent' : 'bg-fg/5 text-text-muted'}`}>
                        {proj.category}
                      </span>
                    </button>
                  )
                })}
              </div>

              {/* Right Arrow Button */}
              <button
                onClick={() => handleScrollTabs('right')}
                className="hidden sm:flex items-center justify-center w-8 h-8 rounded-xl bg-bg-card border border-fg/10 text-text-muted hover:text-accent-blue hover:border-fg/25 shadow-sm transition-all flex-shrink-0 z-10"
                title="Scroll projects right"
                aria-label="Scroll projects right"
              >
                <FiChevronRight size={16} />
              </button>
            </div>

            {/* Embedded Live Browser Mockup Container */}
            <div className="rounded-2xl border border-fg/15 bg-bg-card shadow-2xl overflow-hidden transition-all duration-300">
              {/* Browser Mockup Top Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 bg-bg-secondary/90 border-b border-fg/10 select-none">
                {/* Window Dots & Info */}
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded-full bg-red-500/80" />
                    <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <span className="w-3 h-3 rounded-full bg-green-500/80" />
                  </div>
                  <div className="h-4 w-px bg-fg/10 hidden sm:block" />
                  <div className="hidden sm:flex items-center gap-2">
                    <span className="font-display font-semibold text-text-primary text-sm">
                      {selectedProject.name}
                    </span>
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-accent-blue/10 text-accent-blue border border-accent-blue/20">
                      {selectedProject.category}
                    </span>
                  </div>
                </div>

                {/* Center: Live URL Bar */}
                <div className="flex-1 max-w-md mx-auto min-w-[200px]">
                  <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-bg-primary/90 border border-fg/10 text-xs font-mono text-text-muted">
                    <FiLock size={12} className={selectedProject.hasLiveDemo ? 'text-emerald-700 dark:text-emerald-400' : 'text-text-secondary'} />
                    <span className="flex-1 truncate text-text-secondary">
                      {selectedProject.hasLiveDemo ? showcaseUrl : `internal://${selectedProject.id}.local/dashboard`}
                    </span>
                    {selectedProject.hasLiveDemo && (
                      <span className="text-[10px] text-emerald-700 dark:text-emerald-400 font-sans font-medium px-1.5 py-0.2 rounded bg-emerald-500/10">
                        LIVE
                      </span>
                    )}
                  </div>
                </div>

                {/* Right: Device Switcher & Controls */}
                <div className="flex items-center gap-2">
                  {selectedProject.links && selectedProject.links.length > 1 && (
                    <div className="flex items-center bg-bg-primary/80 border border-fg/10 rounded-lg p-0.5">
                      {selectedProject.links.map((l, i) => (
                        <button
                          key={l.url}
                          onClick={() => setShowcaseLinkIdx(i)}
                          className={`px-2 py-1 rounded-md text-[11px] font-mono whitespace-nowrap transition-colors ${
                            showcaseLinkIdx === i
                              ? 'bg-accent-solid text-on-accent shadow-sm'
                              : 'text-text-muted hover:text-text-primary'
                          }`}
                          title={l.url}
                        >
                          {l.label}
                        </button>
                      ))}
                    </div>
                  )}

                  {selectedProject.hasLiveDemo && (
                    <div className="flex items-center bg-bg-primary/80 border border-fg/10 rounded-lg p-0.5">
                      <button
                        onClick={() => setShowcaseDevice('desktop')}
                        className={`p-1.5 rounded-md text-xs transition-colors ${
                          showcaseDevice === 'desktop'
                            ? 'bg-accent-solid text-on-accent shadow-sm'
                            : 'text-text-muted hover:text-text-primary'
                        }`}
                        title="Desktop View"
                        aria-label="Desktop View"
                      >
                        <FiMonitor size={14} />
                      </button>
                      <button
                        onClick={() => setShowcaseDevice('tablet')}
                        className={`p-1.5 rounded-md text-xs transition-colors ${
                          showcaseDevice === 'tablet'
                            ? 'bg-accent-solid text-on-accent shadow-sm'
                            : 'text-text-muted hover:text-text-primary'
                        }`}
                        title="Tablet View"
                        aria-label="Tablet View"
                      >
                        <FiTablet size={14} />
                      </button>
                      <button
                        onClick={() => setShowcaseDevice('mobile')}
                        className={`p-1.5 rounded-md text-xs transition-colors ${
                          showcaseDevice === 'mobile'
                            ? 'bg-accent-solid text-on-accent shadow-sm'
                            : 'text-text-muted hover:text-text-primary'
                        }`}
                        title="Mobile View"
                        aria-label="Mobile View"
                      >
                        <FiSmartphone size={14} />
                      </button>
                    </div>
                  )}

                  {selectedProject.hasLiveDemo && (
                    <button
                      onClick={() => {
                        setShowcaseLoading(true)
                        setShowcaseKey((prev) => prev + 1)
                      }}
                      className="p-1.5 rounded-lg border border-fg/10 hover:border-fg/25 text-text-muted hover:text-accent-blue bg-bg-card transition-colors"
                      title="Reload iframe"
                      aria-label="Reload iframe"
                    >
                      <FiRefreshCw size={13} className={showcaseLoading ? 'animate-spin text-accent-blue' : ''} />
                    </button>
                  )}

                  {selectedProject.hasLiveDemo && (
                    <a
                      href={showcaseUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-1.5 rounded-lg border border-fg/10 hover:border-fg/25 text-text-muted hover:text-accent-blue bg-bg-card transition-colors"
                      title="Open in new tab"
                    >
                      <FiExternalLink size={13} />
                    </a>
                  )}

                  {/* Expand to Fullscreen Modal */}
                  <button
                    onClick={() => handleOpenModal(selectedProject)}
                    className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-accent-solid/10 border border-accent-blue/20 text-accent-blue hover:bg-accent-solid hover:text-on-accent transition-all text-xs font-mono font-medium"
                    title="Open Fullscreen Preview Modal"
                  >
                    <FiMaximize2 size={12} />
                    <span className="hidden sm:inline">Fullscreen</span>
                  </button>
                </div>
              </div>

              {/* Iframe Viewport Area */}
              <div className="relative h-[550px] sm:h-[620px] bg-bg-secondary flex items-center justify-center p-2 sm:p-4 overflow-hidden">
                {/* Slim Top Loading Bar */}
                {selectedProject.hasLiveDemo && showcaseLoading && (
                  <div className="absolute top-0 left-0 right-0 h-1 z-30 overflow-hidden bg-accent-blue/20 pointer-events-none">
                    <div className="h-full bg-gradient-to-r from-accent-blue via-accent-cyan to-accent-blue animate-pulse w-full" />
                  </div>
                )}

                {/* Non-blocking Subtle Floating Badge */}
                <AnimatePresence>
                  {selectedProject.hasLiveDemo && showcaseLoading && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                      className="absolute bottom-4 right-4 z-20 pointer-events-none flex items-center gap-2 px-3 py-1.5 rounded-full bg-bg-card/90 backdrop-blur-md border border-fg/10 shadow-lg text-xs font-mono text-text-secondary"
                    >
                      <span className="w-2 h-2 rounded-full bg-accent-blue animate-ping" />
                      <span>Loading preview...</span>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Actual Live Iframe */}
                {selectedProject.hasLiveDemo ? (
                  <div
                    className={`relative h-full transition-all duration-300 bg-white rounded-xl overflow-hidden shadow-2xl border border-fg/10 flex flex-col mx-auto ${showcaseDeviceWidth}`}
                  >
                    <iframe
                      key={showcaseKey}
                      src={showcaseUrl}
                      title={selectedProject.name}
                      onLoad={() => setShowcaseLoading(false)}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-modals"
                      className="w-full h-full flex-1 border-0"
                    />
                  </div>
                ) : (
                  /* Protected Enterprise Placeholder */
                  <div className="max-w-md w-full p-6 rounded-2xl bg-bg-card border border-fg/10 text-center shadow-xl">
                    <div className="w-12 h-12 rounded-xl bg-fg/5 border border-fg/15 text-text-secondary flex items-center justify-center mx-auto mb-4">
                      <FiShield size={24} />
                    </div>
                    <h3 className="font-display font-bold text-lg text-text-primary mb-2">
                      {selectedProject.name}
                    </h3>
                    <p className="font-body text-xs text-text-secondary leading-relaxed mb-4">
                      {selectedProject.description}
                    </p>
                    <div className="p-3 rounded-lg bg-bg-secondary/70 border border-fg/5 text-left mb-4">
                      <p className="font-mono text-[11px] text-accent-blue font-semibold uppercase mb-2">
                        Key Features & Security
                      </p>
                      <ul className="text-xs text-text-secondary space-y-1.5 font-body">
                        {selectedProject.highlights?.map((h, i) => (
                          <li key={i} className="flex items-center gap-2">
                            <span className="text-accent-blue">✓</span>
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-fg/5 border border-fg/15 text-text-secondary font-mono text-xs">
                      <FiLock size={12} /> Protected Internal Dashboard
                    </span>
                  </div>
                )}
              </div>

              {/* Bottom Details Footer */}
              <div className="px-6 py-4 bg-bg-card border-t border-fg/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <div className="flex-1">
                  <p className="text-text-secondary font-body text-sm leading-relaxed mb-2">
                    {selectedProject.description}
                  </p>
                  <div className="flex flex-wrap items-center gap-1.5">
                    {selectedProject.tech.map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-0.5 rounded-full bg-accent-blue/8 border border-accent-blue/15 text-accent-blue font-mono text-xs"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() => handleOpenModal(selectedProject)}
                    className="btn-shine flex items-center gap-2 px-4 py-2 rounded-xl bg-accent-solid text-on-accent font-body text-xs font-medium shadow-glow-sm "
                  >
                    <FiEye size={14} className="nudge-pop" />
                    <RollText>Open in Live Modal</RollText>
                  </button>
                  {selectedProject.hasLiveDemo && (
                    <a
                      href={showcaseUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2 rounded-xl border border-fg/10 hover:border-fg/25 text-text-secondary hover:text-text-primary font-body text-xs transition-colors"
                    >
                      <FiExternalLink size={14} />
                      <span>Visit Live Site</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
            </div>
          </motion.div>
        )}

        {/* ========================================================
            VIEW MODE 2: HORIZONTAL SCROLL GALLERY
           ======================================================== */}
        {viewMode === 'grid' && (
          // Wrapper React owns: GSAP's pin moves the inner element into a pin-spacer,
          // so React must unmount this stable parent instead (avoids removeChild errors).
          <div>
          <div ref={galleryRef} className="space-y-6 py-4">
            {/* Filter tabs — one swipeable row on mobile, wrapped on larger screens */}
            <div
              role="group"
              aria-label="Filter projects by category"
              className="flex gap-2 overflow-x-auto no-scrollbar -mx-6 px-6 sm:mx-0 sm:px-0 sm:flex-wrap sm:overflow-visible"
            >
              {categories.map((cat) => {
                const count = inCategory(cat).length
                return (
                  <button
                    key={cat}
                    type="button"
                    aria-pressed={activeCategory === cat}
                    onClick={() => setActiveCategory(cat)}
                    className="filter-pill"
                  >
                    <span>{cat}</span>
                    <span className="opacity-75">{count}</span>
                  </button>
                )
              })}
            </div>

            {/* Horizontal track */}
            <div ref={viewportRef} className="overflow-x-auto snap-x snap-mandatory no-scrollbar py-3 -mx-6 px-6 sm:mx-0 sm:px-0">
              <div ref={trackRef} className="flex w-max gap-4 sm:gap-6 pr-6 lg:pr-0">
              {filtered.map((project) => (
                <div
                  key={project.id}
                  data-project-card
                  className="snap-center sm:snap-start shrink-0 w-[82vw] max-w-[340px] sm:max-w-none sm:w-[360px] lg:w-[380px]"
                >
                <article className="surface-card flex h-full flex-col overflow-hidden rounded-2xl">
                  <ProjectThumbnail project={project} />

                  <div className="flex flex-1 flex-col p-5">
                    <div className="mb-2 flex items-center justify-between gap-3 font-mono text-xs text-text-muted">
                      <span className="truncate">
                        {project.category} · {project.period}
                      </span>
                      {project.hasLiveDemo ? (
                        <span className="flex shrink-0 items-center gap-1.5 text-emerald-700 dark:text-emerald-400">
                          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-current" />
                          Live
                        </span>
                      ) : (
                        <span className="flex shrink-0 items-center gap-1.5">
                          <FiLock size={11} aria-hidden="true" />
                          Internal
                        </span>
                      )}
                    </div>

                    <h3 className="mb-2 line-clamp-2 font-display text-lg font-bold leading-tight text-text-primary">
                      {project.name}
                    </h3>

                    <p className="mb-4 line-clamp-2 font-body text-sm leading-relaxed text-text-secondary">
                      {project.summary}
                    </p>

                    {/* Key tech only — the full stack is listed in the preview */}
                    <p className="mb-5 truncate font-mono text-xs text-text-muted">
                      {project.tech.slice(0, MAX_TECH).join(' · ')}
                      {project.tech.length > MAX_TECH && ` +${project.tech.length - MAX_TECH}`}
                    </p>

                    {/* One primary action; external links stay secondary */}
                    <div className="mt-auto flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => handleOpenModal(project)}
                        aria-label={`${previewLabel(project)}: ${project.name}`}
                        className={`mr-auto flex items-center gap-2 whitespace-nowrap rounded-lg border px-3.5 py-2 font-body text-[13px] font-medium transition-colors duration-200 ${
                          project.hasLiveDemo
                            ? 'border-accent-solid bg-accent-solid text-on-accent'
                            : 'border-fg/20 text-text-primary hover:border-fg/40'
                        }`}
                      >
                        <FiEye size={14} aria-hidden="true" />
                        <RollText>{previewLabel(project)}</RollText>
                      </button>

                      {project.hasLiveDemo &&
                        (project.links ?? [{ label: 'Visit site', url: project.link }]).map((l) => (
                          <a
                            key={l.url}
                            href={l.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${l.label}: ${project.name} (opens in a new tab)`}
                            className="flex items-center gap-1 whitespace-nowrap rounded-lg px-2 py-2 font-body text-[13px] text-text-secondary transition-colors duration-200 hover:text-text-primary"
                          >
                            {l.label}
                            <FiExternalLink size={12} aria-hidden="true" />
                          </a>
                        ))}
                    </div>
                  </div>
                </article>
                </div>
              ))}

              {activeCategory === 'Featured' && (
                <div data-project-card data-more-card className="snap-center sm:snap-start shrink-0 w-[72vw] max-w-[300px] sm:w-[300px]">
                  <div className="flex h-full flex-col rounded-2xl border border-dashed border-fg/20 p-6">
                    <h3 className="mb-4 font-display text-lg font-bold text-text-primary">More projects</h3>
                    <ul className="mb-6 space-y-2.5 font-body text-sm text-text-secondary">
                      {moreProjects.map((p) => (
                        <li key={p.id} className="truncate">{p.name}</li>
                      ))}
                    </ul>
                    <button
                      type="button"
                      onClick={() => setActiveCategory('All')}
                      className="mt-auto flex items-center justify-center gap-2 rounded-lg border border-fg/20 px-3.5 py-2 font-body text-[13px] font-medium text-text-primary transition-colors duration-200 hover:border-fg/40"
                    >
                      <FiGrid size={14} aria-hidden="true" />
                      View all {projects.length} projects
                    </button>
                  </div>
                </div>
              )}
              </div>
            </div>

            {/* Progress + hint */}
            <div className="flex items-center gap-4 font-mono text-xs text-text-muted">
              <span>
                <span data-gallery-counter className="text-accent-blue font-semibold">01</span>
                {' / '}
                {String(filtered.length).padStart(2, '0')}
              </span>
              <div className="relative h-px flex-1 bg-fg/10 overflow-hidden">
                <div
                  data-gallery-progress
                  className="absolute inset-0 origin-left bg-accent-blue"
                />
              </div>
              <span>{galleryPinned ? 'Scroll to explore ↓' : 'Swipe →'}</span>
            </div>
          </div>
          </div>
        )}
      </div>

      {/* Global Interactive Project Preview Modal */}
      <ProjectPreviewModal
        project={modalProject}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </section>
  )
}

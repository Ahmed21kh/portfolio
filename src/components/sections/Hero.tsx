'use client'

import { useRef } from 'react'
import Image from 'next/image'
import { personalInfo, experiences } from '@/lib/data'
import { gsap, ScrollTrigger, SplitText, useGSAP, MOTION_OK, REDUCED } from '@/lib/gsap'
import Magnetic from '@/components/ui/Magnetic'
import RollText from '@/components/ui/RollText'
import InteractiveGrid from '@/components/ui/InteractiveGrid'
import { FiGithub, FiLinkedin, FiArrowRight, FiDownload } from 'react-icons/fi'

const currentCompany = experiences.find((e) => e.current)?.company ?? experiences[0].company

const stats = [
  { value: 4, suffix: '+', label: 'Years of experience' },
  { value: 12, suffix: '+', label: 'Production apps' },
  { value: experiences.length, suffix: '', label: 'Tech companies' },
]

export default function Hero() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add(REDUCED, () => {
        gsap.set('[data-hero]', { autoAlpha: 1 })
      })

      mm.add(MOTION_OK, () => {
        // ---------- Intro timeline ----------
        const summary = SplitText.create('[data-hero-summary]', { type: 'words' })

        // Must run before the .from() tweens below: they read the current visibility as their
        // end state, and the CSS default is hidden — elements would stay invisible forever.
        gsap.set('[data-hero]', { autoAlpha: 1 })

        const tl = gsap.timeline({ defaults: { ease: 'expo.out', duration: 1.1 }, delay: 0.15 })
        tl.from('[data-hero-badge]', { y: 16, autoAlpha: 0 })
          .from('[data-hero-name]', { yPercent: 110, duration: 1.2 }, '-=0.9')
          .from('[data-hero-portrait]', { y: 32, autoAlpha: 0, duration: 1.2 }, '<')
          .from('[data-hero-photo]', { scale: 1.08, duration: 1.6 }, '<')
          .from('[data-hero-title] > *', { y: 20, autoAlpha: 0, stagger: 0.08 }, '<0.25')
          .from(summary.words, { y: 10, autoAlpha: 0, stagger: 0.012, duration: 0.6 }, '<0.15')
          .from('[data-hero-cta]', { y: 20, autoAlpha: 0, stagger: 0.07 }, '<0.2')
          .from('[data-hero-stats]', { y: 20, autoAlpha: 0 }, '<0.15')

        // Stats count up while the strip slides in
        const counters = gsap.utils.toArray<HTMLElement>('[data-hero-count]')
        counters.forEach((el) => {
          const target = parseFloat(el.dataset.heroCount || '0')
          const suffix = el.dataset.suffix ?? ''
          const c = { v: 0 }
          el.textContent = '0' + suffix
          tl.to(
            c,
            {
              v: target,
              duration: 1.6,
              ease: 'power2.out',
              onUpdate: () => {
                el.textContent = Math.round(c.v) + suffix
              },
            },
            '<'
          )
        })

        // ---------- Scroll: gentle parallax drift (no fading — content stays crisp) ----------
        gsap.to('[data-hero-content]', {
          yPercent: -6,
          ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
        })

        return () => {
          counters.forEach((el) => (el.textContent = el.dataset.heroCount + (el.dataset.suffix ?? '')))
        }
      })

      ScrollTrigger.refresh()
      return () => mm.revert()
    },
    { scope: root }
  )

  return (
    <section
      ref={root}
      className="relative z-10 flex min-h-[100svh] flex-col justify-center overflow-hidden px-6 pb-12 pt-24"
    >
      {/* Interactive dot grid — reacts to the cursor, ripples on click */}
      <InteractiveGrid />

      <div
        data-hero-content
        className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-12 md:grid-cols-[minmax(0,1fr)_15rem] md:gap-10 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-16"
      >
        {/* ---------- Intro ---------- */}
        <div>
          <p data-hero data-hero-badge className="mb-4 flex items-center gap-2.5 font-body text-sm text-text-secondary">
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-emerald-600 dark:bg-emerald-400" />
            Available for full stack roles
          </p>

          {/* Name — one line at every width, rises out of a mask */}
          <h1
            data-hero
            className="mb-4 overflow-hidden whitespace-nowrap pb-1 font-display text-[clamp(2rem,10.7vw,4.5rem)] font-bold leading-none tracking-tight text-text-primary md:text-[3.25rem] lg:text-[4.375rem] xl:text-[5.5rem]"
          >
            <span data-hero-name className="inline-block">
              {personalInfo.name}
            </span>
          </h1>

          <div data-hero data-hero-title className="mb-5 flex flex-wrap items-baseline gap-x-4 gap-y-1">
            <p className="font-display text-xl font-semibold text-text-primary sm:text-2xl">{personalInfo.title}</p>
            <p className="font-mono text-sm text-accent-blue">{personalInfo.subtitle}</p>
          </div>

          <p
            data-hero
            data-hero-summary
            className="mb-8 max-w-xl font-body text-base leading-relaxed text-text-secondary sm:text-lg"
          >
            {personalInfo.tagline}
          </p>

          <div data-hero className="mb-9 flex flex-wrap items-center gap-3">
            <Magnetic strength={0.15}>
              <a
                data-hero-cta
                href="#projects"
                className="btn-shine flex items-center gap-2 rounded-full border border-accent-solid bg-accent-solid px-5 py-3 sm:px-6 font-body text-sm font-medium text-on-accent"
              >
                <RollText>View Projects</RollText>
                <FiArrowRight size={15} className="nudge-x" aria-hidden="true" />
              </a>
            </Magnetic>

            <Magnetic strength={0.15}>
              <a
                data-hero-cta
                href="/Ahmed_Khaled_CV.pdf"
                download="Ahmed_Khaled_CV.pdf"
                className="flex items-center gap-2 rounded-full border border-fg/20 bg-bg-card px-5 py-3 sm:px-6 font-body text-sm font-medium text-text-primary transition-colors duration-200 hover:border-fg/40"
              >
                <FiDownload size={15} aria-hidden="true" />
                <RollText>Download CV</RollText>
              </a>
            </Magnetic>

            <div data-hero-cta className="flex items-center gap-1">
              {[
                { href: personalInfo.github, icon: FiGithub, label: 'GitHub' },
                { href: personalInfo.linkedin, icon: FiLinkedin, label: 'LinkedIn' },
              ].map(({ href, icon: Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full p-3 text-text-secondary transition-colors duration-200 hover:text-text-primary"
                  aria-label={label}
                >
                  <Icon size={19} />
                </a>
              ))}
            </div>
          </div>

          {/* Compact stats strip */}
          <dl
            data-hero
            data-hero-stats
            className="grid max-w-xl grid-cols-3 divide-x divide-fg/10 border-t border-fg/10 pt-5"
          >
            {stats.map(({ value, suffix, label }) => (
              <div key={label} data-hero-stat className="flex flex-col-reverse justify-end px-4 first:pl-0 last:pr-0 sm:px-6">
                <dt className="font-body text-xs leading-snug text-text-muted sm:text-sm">{label}</dt>
                <dd className="font-display text-2xl font-bold text-text-primary">
                  <span data-hero-count={value} data-suffix={suffix}>
                    {`${value}${suffix}`}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* ---------- Portrait ---------- */}
        <figure data-hero data-hero-portrait className="w-full max-w-[20rem] md:max-w-none">
          <div className="rounded-xl border border-fg/15 bg-bg-card p-2">
            <div className="relative aspect-[4/5] overflow-hidden rounded-md bg-bg-secondary">
              <Image
                data-hero-photo
                src="/profile.jpg"
                alt={`Portrait of ${personalInfo.name}`}
                fill
                priority
                sizes="(max-width: 767px) 304px, (max-width: 1023px) 224px, 304px"
                className="object-cover object-[48%_top]"
              />
            </div>
          </div>
          <figcaption className="mt-3 flex flex-wrap justify-between gap-x-4 gap-y-0.5 px-1 font-body text-sm text-text-muted">
            <span>
              Now at <span className="text-text-primary">{currentCompany}</span>
            </span>
            <span>{personalInfo.location}</span>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}

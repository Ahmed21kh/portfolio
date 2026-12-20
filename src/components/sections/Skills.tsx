'use client'

import { useRef, useState } from 'react'
import { skills } from '@/lib/data'
import { gsap, ScrollTrigger, useGSAP, MOTION_OK } from '@/lib/gsap'
import { useSectionReveal } from '@/hooks/useSectionReveal'
import { FiSearch, FiX } from 'react-icons/fi'

export default function Skills() {
  const ref = useRef<HTMLElement>(null)
  const gridRef = useRef<HTMLDivElement>(null)
  const lastFilter = useRef('All|')
  useSectionReveal(ref)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')

  // Filter skills by search query and category
  const filteredSkills = skills
    .filter((cat) => (selectedCategory === 'All' ? true : cat.category === selectedCategory))
    .map((cat) => {
      if (!searchTerm.trim()) return cat
      const matchingItems = cat.items.filter((item) =>
        item.toLowerCase().includes(searchTerm.toLowerCase())
      )
      return { ...cat, items: matchingItems }
    })
    .filter((cat) => cat.items.length > 0)

  // Re-stagger the cards whenever the filter/search changes (skip initial mount — scroll reveal handles that)
  useGSAP(
    () => {
      const key = `${selectedCategory}|${searchTerm}`
      if (lastFilter.current === key) return
      lastFilter.current = key
      // The grid height changed, so pinned sections further down need re-measuring
      ScrollTrigger.refresh()
      if (!window.matchMedia(MOTION_OK).matches || !gridRef.current) return
      gsap.fromTo(
        gridRef.current.children,
        { autoAlpha: 0, y: 12, transition: 'none' },
        { autoAlpha: 1, y: 0, duration: 0.4, stagger: 0.03, ease: 'power3.out', clearProps: 'transform,transition' }
      )
    },
    { dependencies: [selectedCategory, searchTerm], scope: gridRef }
  )

  return (
    <section id="skills" ref={ref} className="relative py-20 px-6 z-10 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span data-reveal="left" className="font-mono text-accent-blue text-sm tracking-widest font-semibold">02.</span>
              <h2 data-reveal-title className="font-display font-bold text-3xl sm:text-4xl text-text-primary">Technical Expertise</h2>
            </div>
            <p data-reveal className="text-text-secondary font-body text-sm max-w-xl">
              The tools I work with, from modern frontends to APIs, databases and deployment.
            </p>
          </div>

          {/* Quick Search Input */}
          <div data-reveal="right" className="relative w-full md:w-64">
            <FiSearch aria-hidden="true" className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-muted" size={14} />
            <input
              type="text"
              aria-label="Search skills"
              placeholder="Search skills"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="field py-2.5 pl-9 pr-9 font-body text-sm"
            />
            {searchTerm && (
              <button
                type="button"
                onClick={() => setSearchTerm('')}
                aria-label="Clear search"
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded-md p-1.5 text-text-muted transition-colors hover:text-text-primary"
              >
                <FiX size={14} />
              </button>
            )}
          </div>
        </div>

        {/* Category filter — one swipeable row on phones, wrapped on larger screens */}
        <div
          data-reveal
          role="group"
          aria-label="Filter skills by category"
          className="no-scrollbar -mx-6 mb-8 flex gap-2 overflow-x-auto px-6 py-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0"
        >
          {['All', ...skills.map((c) => c.category)].map((category) => (
            <button
              key={category}
              type="button"
              aria-pressed={selectedCategory === category}
              onClick={(e) => {
                setSelectedCategory(category)
                const row = e.currentTarget.parentElement
                // keep the chosen pill centred in the swipeable row (no-op when wrapped)
                row?.scrollTo({ left: e.currentTarget.offsetLeft - (row.clientWidth - e.currentTarget.offsetWidth) / 2 })
              }}
              className="filter-pill"
            >
              {category}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <div ref={gridRef} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredSkills.map((skill) => (
            <div key={skill.category} data-reveal className="surface-card rounded-2xl p-5">
              <h3 className="mb-3.5 font-display text-base font-bold text-text-primary">{skill.category}</h3>
              <ul className="flex flex-wrap gap-1.5">
                {skill.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-md border border-fg/10 bg-bg-secondary px-2.5 py-1 font-body text-[13px] text-text-secondary"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p role="status" className={filteredSkills.length ? 'sr-only' : 'py-8 text-center font-body text-sm text-text-secondary'}>
          {filteredSkills.length
            ? `${filteredSkills.length} skill groups shown`
            : `No skills match “${searchTerm}”${selectedCategory === 'All' ? '' : ` in ${selectedCategory}`}.`}
        </p>
      </div>
    </section>
  )
}

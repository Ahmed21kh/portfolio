'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi'

interface Props {
  screens: { src: string; caption: string }[]
  projectName: string
}

/** One large screenshot with a caption, plus thumbnails. Arrow keys work while it is open. */
export default function ScreenshotViewer({ screens, projectName }: Props) {
  const [index, setIndex] = useState(0)
  const step = (d: number) => setIndex((i) => (i + d + screens.length) % screens.length)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const d = e.key === 'ArrowLeft' ? -1 : e.key === 'ArrowRight' ? 1 : 0
      if (d) setIndex((i) => (i + d + screens.length) % screens.length)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [screens.length])

  const current = screens[index]
  const navButton =
    'flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-fg/15 bg-bg-card text-text-secondary transition-colors duration-200 hover:border-fg/30 hover:text-text-primary'

  return (
    <div className="flex h-full w-full flex-col gap-3">
      <div className="relative min-h-0 flex-1">
        <Image
          key={current.src}
          src={current.src}
          alt={`${projectName}: ${current.caption}`}
          fill
          sizes="(max-width: 1152px) 100vw, 1152px"
          className="object-contain"
        />
      </div>

      <div className="flex items-center justify-between gap-3">
        <button type="button" onClick={() => step(-1)} aria-label="Previous screenshot" className={navButton}>
          <FiChevronLeft size={16} aria-hidden="true" />
        </button>
        <p aria-live="polite" className="text-center font-body text-sm text-text-secondary">
          {current.caption} <span className="whitespace-nowrap font-mono text-xs text-text-muted">{index + 1} / {screens.length}</span>
        </p>
        <button type="button" onClick={() => step(1)} aria-label="Next screenshot" className={navButton}>
          <FiChevronRight size={16} aria-hidden="true" />
        </button>
      </div>

      <div className="hidden justify-center gap-2 sm:flex">
        {screens.map((s, i) => (
          <button
            key={s.src}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`Show screenshot ${i + 1}: ${s.caption}`}
            aria-current={i === index}
            className={`relative h-14 w-24 overflow-hidden rounded-lg border transition-opacity duration-200 ${
              i === index ? 'border-accent-blue' : 'border-fg/15 opacity-60 hover:opacity-100'
            }`}
          >
            <Image src={s.src} alt="" fill sizes="96px" className="object-cover object-top" />
          </button>
        ))}
      </div>
    </div>
  )
}

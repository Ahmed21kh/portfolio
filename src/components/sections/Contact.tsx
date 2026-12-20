'use client'

import { useEffect, useRef, useState } from 'react'
import { personalInfo } from '@/lib/data'
import { useSectionReveal } from '@/hooks/useSectionReveal'
import Magnetic from '@/components/ui/Magnetic'
import RollText from '@/components/ui/RollText'
import {
  FiMail,
  FiPhone,
  FiGithub,
  FiLinkedin,
  FiSend,
  FiCopy,
  FiCheck,
  FiAlertCircle
} from 'react-icons/fi'
import { SiWhatsapp } from 'react-icons/si'

export default function Contact() {
  const ref = useRef<HTMLElement>(null)
  useSectionReveal(ref)
  const [formState, setFormState] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)
  const [copy, setCopy] = useState<{ id: string; ok: boolean } | null>(null)
  const copyTimer = useRef<ReturnType<typeof setTimeout>>()
  useEffect(() => () => clearTimeout(copyTimer.current), [])

  const handleCopy = async (text: string, id: string) => {
    let ok = true
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      ok = false // blocked by the browser, or the page is not served over HTTPS
    }
    setCopy({ id, ok })
    clearTimeout(copyTimer.current)
    copyTimer.current = setTimeout(() => setCopy(null), 2500)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const subject = encodeURIComponent(`Portfolio Contact from ${formState.name}`)
    const body = encodeURIComponent(`${formState.message}\n\nSender Email: ${formState.email}`)
    const mailtoLink = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`
    window.open(mailtoLink)
    setSent(true)
    setTimeout(() => setSent(false), 4000)
  }

  const cleanPhone = personalInfo.phone1.replace(/\D/g, '')

  const channels = [
    { id: 'email', label: 'Email', value: personalInfo.email, href: `mailto:${personalInfo.email}`, icon: FiMail },
    { id: 'phone', label: 'Phone', value: personalInfo.phone1, href: `tel:${personalInfo.phone1}`, icon: FiPhone },
  ]
  const copiedLabel = channels.find((c) => c.id === copy?.id)?.label

  return (
    <section id="contact" ref={ref} className="relative py-20 px-6 z-10 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        {/* Section Heading */}
        <div className="flex items-center gap-3 mb-12">
          <span data-reveal="left" className="font-mono text-accent-blue text-sm tracking-widest font-semibold">05.</span>
          <h2 data-reveal-title className="font-display font-bold text-3xl sm:text-4xl text-text-primary">Get In Touch</h2>
          <div data-reveal-line className="flex-1 h-px bg-gradient-to-r from-accent-blue/30 to-transparent ml-4" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left Column — Contact Information & Quick Actions */}
          <div>
            <h3 data-reveal="left" className="font-display font-bold text-2xl sm:text-3xl text-text-primary mb-4">
              Let&apos;s build scalable, high-performance web applications together.
            </h3>
            <p data-reveal="left" className="text-text-secondary font-body text-base leading-relaxed mb-8">
              I am open to full-stack and senior frontend engineering opportunities, SaaS and ERP projects, and architectural consultations.
            </p>

            {/* Primary contact channels: click to open, or copy */}
            <ul data-reveal="left" className="mb-4 divide-y divide-fg/10 rounded-2xl border border-fg/10 bg-bg-card shadow-card">
              {channels.map(({ id, label, value, href, icon: Icon }) => {
                const state = copy?.id === id ? copy : null
                return (
                  <li key={id} className="flex items-center gap-3 p-4">
                    <a href={href} className="group flex min-w-0 flex-1 items-center gap-3.5">
                      <Icon size={18} aria-hidden="true" className="hidden shrink-0 text-text-muted sm:block" />
                      <span className="min-w-0">
                        <span className="block font-body text-xs text-text-muted">{label}</span>
                        <span className="block font-body text-[15px] [overflow-wrap:anywhere] font-medium text-text-primary decoration-fg/40 underline-offset-4 group-hover:underline">
                          {value}
                        </span>
                      </span>
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopy(value, id)}
                      aria-label={`Copy ${label.toLowerCase()}`}
                      className={`flex w-[5.75rem] shrink-0 sm:w-[6.25rem] items-center justify-center gap-1.5 rounded-lg border py-2 font-body text-[13px] font-medium transition-colors duration-200 ${
                        !state
                          ? 'border-fg/15 text-text-secondary hover:border-fg/30 hover:text-text-primary'
                          : state.ok
                            ? 'border-emerald-600/40 bg-emerald-600/10 text-emerald-700 dark:text-emerald-400'
                            : 'border-amber-600/40 bg-amber-600/10 text-amber-800 dark:text-amber-400'
                      }`}
                    >
                      {!state ? <FiCopy size={14} /> : state.ok ? <FiCheck size={14} /> : <FiAlertCircle size={14} />}
                      {!state ? 'Copy' : state.ok ? 'Copied' : 'Not copied'}
                    </button>
                  </li>
                )
              })}
            </ul>
            <p role="status" className="sr-only">
              {copy && (copy.ok ? `${copiedLabel} copied to clipboard` : `Could not copy ${copiedLabel?.toLowerCase()}. Select the text to copy it.`)}
            </p>

            <p data-reveal="left" className="mb-8 font-body text-sm leading-relaxed text-text-muted">
              {personalInfo.location}, available worldwide (remote or hybrid). Alternate phone:{' '}
              <a
                href={`tel:${personalInfo.phone2}`}
                className="whitespace-nowrap text-text-secondary underline decoration-fg/25 underline-offset-4 transition-colors hover:text-text-primary"
              >
                {personalInfo.phone2}
              </a>
            </p>

            {/* Direct WhatsApp & Social Bar */}
            <div data-reveal className="flex flex-wrap items-center gap-3">
              <a
                href={`https://wa.me/${cleanPhone}?text=Hi%20Ahmed,%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20connect!`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-body text-sm font-medium transition-colors duration-200"
              >
                <SiWhatsapp size={15} className="nudge-pop" />
                <RollText>Chat on WhatsApp</RollText>
              </a>

              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl bg-bg-card border border-fg/10 hover:border-fg/25 text-text-secondary hover:text-text-primary transition-colors"
                aria-label="LinkedIn profile"
              >
                <FiLinkedin size={18} />
              </a>

              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl bg-bg-card border border-fg/10 hover:border-fg/25 text-text-secondary hover:text-text-primary transition-colors"
                aria-label="GitHub profile"
              >
                <FiGithub size={18} />
              </a>
            </div>
          </div>

          {/* Right Column — Message Form */}
          <div
            data-reveal="right"
            className="p-6 sm:p-8 rounded-2xl bg-bg-card border border-fg/10 shadow-card"
          >
            <h3 className="mb-6 font-display text-lg font-bold text-text-primary">Send a Direct Message</h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="contact-name" className="mb-2 block font-body text-sm text-text-secondary">
                  Your Name
                </label>
                <input
                  id="contact-name"
                  autoComplete="name"
                  type="text"
                  required
                  placeholder="e.g. Sarah Miller"
                  value={formState.name}
                  onChange={(e) => setFormState((prev) => ({ ...prev, name: e.target.value }))}
                  className="field px-4 py-3 font-body text-sm"
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="mb-2 block font-body text-sm text-text-secondary">
                  Email Address
                </label>
                <input
                  id="contact-email"
                  autoComplete="email"
                  type="email"
                  required
                  placeholder="name@company.com"
                  value={formState.email}
                  onChange={(e) => setFormState((prev) => ({ ...prev, email: e.target.value }))}
                  className="field px-4 py-3 font-body text-sm"
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="mb-2 block font-body text-sm text-text-secondary">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={4}
                  placeholder="Tell me about your project, team, or opportunity..."
                  value={formState.message}
                  onChange={(e) => setFormState((prev) => ({ ...prev, message: e.target.value }))}
                  className="field px-4 py-3 font-body text-sm resize-none"
                />
              </div>

              <Magnetic strength={0.12} className="w-full">
              <button
                type="submit"
                className="btn-shine w-full py-3.5 rounded-xl bg-accent-solid text-on-accent font-body font-semibold text-sm flex items-center justify-center gap-2"
              >
                {sent ? (
                  <span className="flex items-center gap-2">
                    <FiCheck size={16} /> Opening Email Client...
                  </span>
                ) : (
                  <>
                    <FiSend size={15} className="nudge-fly" />
                    <RollText>Send Message</RollText>
                  </>
                )}
              </button>
              </Magnetic>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

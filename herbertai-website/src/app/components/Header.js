'use client'
import Link from 'next/link'
import { useState, useEffect } from 'react'
import { usePathname } from 'next/navigation'

// Pages that carry their own audit action on the first screen (the homepage's
// hero button, /pilot's form), so the header shows no second one. Every page is
// on the paper ground since the hands-off pass of 22 Nov 2026 moved the last
// May-register pages onto the charter.
// The thanks page is here too: the person has just booked.
export const PAPER = ['/', '/pilot', '/pilot/thanks']
import { motion, AnimatePresence } from 'framer-motion'

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const pathname = usePathname()
  // Paid landing pages carry no site navigation: one goal per page, and the
  // site's own nav is the first thing a visitor from an ad would click away on.
  if (pathname?.startsWith('/preview') || pathname?.startsWith('/lp/') || pathname?.startsWith('/demo/') || pathname?.startsWith('/lab')) return null

  return (
    // The homepage hero moved to the paper ground of the "Runs itself" rebuild
    // (6 Oct 2026); the header follows it there until the nav gets its own round.
    // The hero fills the screen under this header from xl, so the header's height
    // is fixed at 76px from md and written into Hero.js; change both together.
    // The audit button is left off the homepage (design pass detail 8, option 3,
    // 10 Oct 2026): the hero fills the first screen with its own audit button and
    // this header does not follow on scroll, so a second one only ever sat beside
    // it. The fixed height keeps the header the same with or without the button.
    <header className="bg-[#FAFAF8]">
      <div className="max-w-[1280px] mx-auto flex items-center px-6 lg:px-12 py-5 md:py-0 md:h-[76px]">
        <Link href="/" className="flex items-center gap-2.5 group">
          <svg
            aria-hidden
            viewBox="0 0 32 32"
            className="w-6 h-6 shrink-0"
            style={{ filter: 'drop-shadow(0 0 6px var(--green-glow))' }}
          >
            <rect width="32" height="32" rx="7" fill="#0A0A0A" />
            <text
              x="50%"
              y="24"
              fontFamily="-apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif"
              fontWeight="700"
              fontSize="22"
              letterSpacing="-1"
              fill="#F5F0E5"
              textAnchor="middle"
            >
              h
            </text>
            <circle cx="24.5" cy="8.5" r="2.4" fill="#00FF88" />
          </svg>
          <span className="text-[17px] font-semibold tracking-[-0.02em] text-ink">Herbert AI</span>
        </Link>

        <nav className="hidden md:flex items-center gap-8 ml-11 text-[14px] font-medium text-ink">
          {/* Three links since the 22 Nov 2026 cut (Will: "Yes, cut as listed"):
              what gets built and industries went with their pages. They sit
              just after the logo on every page (Will, 4 Dec 2026: "do beside
              the logo"), so they stay in one place whether or not the page has
              the audit button; spread across the bar, they sat in the middle on
              most pages and slid to the right where the button is left off. */}
          <NavLink href="/pilot">How It Works</NavLink>
          <NavLink href="/pricing">Pricing</NavLink>
          <NavLink href="/about">About</NavLink>
        </nav>

        {!PAPER.includes(pathname) && (
          <div className="hidden md:block ml-auto">
            <Link
              href="/pilot#book"
              className="bg-[#111] text-white px-4 py-2 rounded-[8px] text-[13px] font-medium inline-flex items-center gap-1.5 hover:bg-[#2a2a2a] transition-colors"
            >
              Free AI Audit <span aria-hidden>→</span>
            </Link>
          </div>
        )}

        <button
          className="md:hidden ml-auto text-ink"
          onClick={() => setMobileMenuOpen(true)}
          aria-label="Open menu"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 7h16M4 17h16" />
          </svg>
        </button>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <MobileOverlay onClose={() => setMobileMenuOpen(false)} />
        )}
      </AnimatePresence>
    </header>
  )
}

/* ─── desktop nav link with animated underline-fill on hover ──── */
function NavLink({ href, children }) {
  return (
    <Link href={href} className="relative group inline-block py-1">
      <span className="text-ink">{children}</span>
      <span
        aria-hidden
        className="absolute left-0 right-0 -bottom-0.5 h-px bg-ink origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
      />
    </Link>
  )
}

/* ─── mobile fullscreen overlay with big-type nav ─────────────── */
function MobileOverlay({ onClose }) {
  const links = [
    ['/pilot', 'How It Works'],
    ['/pricing', 'Pricing'],
    ['/about', 'About'],
  ]

  // body scroll lock + ESC to close
  useEffect(() => {
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    function handleKey(e) {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', handleKey)
    }
  }, [onClose])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="fixed inset-0 z-50 bg-[#FAFAF8] md:hidden"
    >
      <div className="flex items-center justify-between px-6 py-5">
        <Link href="/" onClick={onClose} className="flex items-center gap-2.5">
          <svg
            aria-hidden
            viewBox="0 0 32 32"
            className="w-6 h-6 shrink-0"
            style={{ filter: 'drop-shadow(0 0 6px var(--green-glow))' }}
          >
            <rect width="32" height="32" rx="7" fill="#0A0A0A" />
            <text
              x="50%"
              y="24"
              fontFamily="-apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif"
              fontWeight="700"
              fontSize="22"
              letterSpacing="-1"
              fill="#F5F0E5"
              textAnchor="middle"
            >
              h
            </text>
            <circle cx="24.5" cy="8.5" r="2.4" fill="#00FF88" />
          </svg>
          <span className="text-[17px] font-semibold tracking-[-0.02em] text-ink">Herbert AI</span>
        </Link>
        <button onClick={onClose} className="text-ink" aria-label="Close menu">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <nav className="px-6 pt-6 flex flex-col gap-3">
        {links.map(([href, label], i) => (
          <motion.div
            key={href}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.05 + i * 0.05, ease: [0.22, 1, 0.36, 1] }}
          >
            <Link
              href={href}
              onClick={onClose}
              className="block font-bold text-[44px] sm:text-[56px] leading-[1] tracking-[-0.045em] text-[#111]"
            >
              {label}
            </Link>
          </motion.div>
        ))}
      </nav>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="px-6 mt-10"
      >
        <Link
          href="/pilot#book"
          onClick={onClose}
          className="bg-[#111] text-white px-6 py-3.5 rounded-[10px] font-medium text-[16px] inline-flex items-center gap-2"
        >
          Free AI Audit <span aria-hidden>→</span>
        </Link>
      </motion.div>
    </motion.div>
  )
}

'use client'
import { useState } from 'react'
import Ticks from './Ticks'

// A price that can follow the first two, as a small card that opens to show
// what it includes (Will, 4 Dec 2026: "the what can follow things are like
// little cards that you can follow, that you can hover over, and then they
// expand", then "Ticks, promises, calculator"). Hovering opens it on a laptop;
// a tap or Enter opens it and keeps it open, since a phone has no hover. The
// ticks are in the page either way, so a search engine and a screen reader read
// them.
//
// Opening is gradual (Will, 4 Dec 2026: "instead of them just opening
// instantly, like have them gradually open an animation"): the card grows over
// half a second on an ease-in-out curve, and the ticks fade up one after another
// once it has started. Closing is quicker, the ticks fading first. With
// prefers-reduced-motion it opens at once (CHARTER.md, "Motion").
const EASE = 'ease-[cubic-bezier(0.65,0,0.35,1)]'
const GROW = 'grid-rows-[1fr] duration-500'
const SHRINK = 'grid-rows-[0fr] duration-[380ms]'
const SHOW = 'opacity-100 translate-y-0 duration-[420ms] delay-[calc(140ms_+_var(--i)_*_60ms)]'
const HIDE = 'opacity-0 translate-y-1.5 duration-150 delay-0'

export default function FollowCard({ title, price, line, ticks }) {
  const [open, setOpen] = useState(false)
  const rows = open ? GROW : `${SHRINK} group-hover:grid-rows-[1fr] group-hover:duration-500`
  const lines = open
    ? SHOW
    : `${HIDE} group-hover:opacity-100 group-hover:translate-y-0 group-hover:duration-[420ms] group-hover:delay-[calc(140ms_+_var(--i)_*_60ms)]`
  return (
    <button
      type="button"
      onClick={() => setOpen((o) => !o)}
      aria-expanded={open}
      className="group w-full text-left bg-white border border-[#111]/10 rounded-xl px-5 py-4 hover:border-[#111]/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111] transition-colors cursor-pointer"
    >
      <span className="flex items-start justify-between gap-4">
        <span className="min-w-0">
          <span className="block text-[18px] font-semibold tracking-[-0.015em] leading-[1.25]">{title}</span>
          <span className="block mt-0.5 text-[16px] font-medium text-[#555]">{price}</span>
          {line && <span className="block mt-2 text-[15px] leading-[1.45] text-[#555] text-pretty">{line}</span>}
        </span>
        <span
          aria-hidden
          className={`shrink-0 mt-0.5 w-6 h-6 rounded-full border border-[#111]/20 flex items-center justify-center text-[15px] leading-none text-[#777] transition-transform duration-500 ${EASE} motion-reduce:transition-none group-hover:rotate-45 ${open ? 'rotate-45' : ''}`}
        >
          +
        </span>
      </span>
      <span
        className={`grid transition-[grid-template-rows] ${EASE} motion-reduce:transition-none ${rows}`}
      >
        <span className="overflow-hidden">
          <span className="block pt-4">
            <Ticks items={ticks} size="small" itemClassName={`transition-[opacity,translate] ease-out motion-reduce:transition-none ${lines}`} />
          </span>
        </span>
      </span>
    </button>
  )
}

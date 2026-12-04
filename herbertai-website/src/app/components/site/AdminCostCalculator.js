'use client'
import { useState } from 'react'
import { linkClass } from './kit'

// What the repeat office jobs cost a year, in the owner's own numbers (Will,
// 4 Dec 2026, from the pricing scout: "Ticks, promises, calculator"; the idiom
// of Fin's cost estimate). Two sliders in, a yearly figure out, set beside the
// first AI employee's $3,500 as weeks of that same time. It is arithmetic on the
// visitor's inputs and nothing else: no saving is claimed, since which hours an
// AI employee can take is what the audit works out (CHARTER.md, "The wording",
// rule 7). The starting positions are only where the sliders sit, not a figure
// about anyone's business.

const WEEKS = 48
const PILOT = 3500
const aud = (n) => '$' + Math.round(n).toLocaleString('en-AU')

function Slider({ id, label, hint, value, min, max, step, onChange, shown }) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={id} className="text-[16px] font-medium">{label}</label>
        <span className="text-[18px] font-semibold tabular-nums">{shown}</span>
      </div>
      <p className="mt-0.5 text-[14px] text-[#777]">{hint}</p>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-3 w-full accent-[#111] cursor-pointer"
      />
    </div>
  )
}

export default function AdminCostCalculator() {
  const [hours, setHours] = useState(10)
  const [rate, setRate] = useState(45)
  const week = hours * rate
  const year = week * WEEKS
  const weeks = Math.max(1, Math.ceil(PILOT / week))

  return (
    <div className="mt-12 grid lg:grid-cols-2 gap-6 items-start">
      <div className="min-w-0 space-y-8 lg:pr-10 lg:pt-2">
        <Slider
          id="calc-hours"
          label="Hours a week on repeat jobs"
          hint="Chasing documents, re-typing details, the same emails"
          value={hours}
          min={1}
          max={60}
          step={1}
          onChange={setHours}
          shown={`${hours} ${hours === 1 ? 'hour' : 'hours'}`}
        />
        <Slider
          id="calc-rate"
          label="What an hour of that time costs you"
          hint="Wage, super and on-costs"
          value={rate}
          min={25}
          max={120}
          step={5}
          onChange={setRate}
          shown={`$${rate}`}
        />
      </div>
      <div className="min-w-0 bg-white border border-[#111]/10 rounded-2xl p-6 sm:p-8" aria-live="polite">
        <p className="text-[16px] font-medium text-[#555]">A year</p>
        <p className="mt-1 text-[48px] md:text-[60px] font-semibold tracking-[-0.035em] leading-[1.05] tabular-nums">{aud(year)}</p>
        <p className="mt-2 text-[15px] text-[#777] tabular-nums">
          {hours} {hours === 1 ? 'hour' : 'hours'} × ${rate} × {WEEKS} working weeks
        </p>
        <p className="mt-6 pt-5 border-t border-[#111]/10 text-[17px] leading-[1.5] text-[#333] text-pretty">
          Your first AI employee, at {aud(PILOT)}, costs the same as {weeks === 1 ? 'one week' : `${weeks} weeks`} of this time.
        </p>
        <p className="mt-5 text-[16px] text-[#555] text-pretty">
          The audit works out which of these hours it can take.{' '}
          <a href="/pilot#book" className={linkClass}>Book the free audit <span aria-hidden>→</span></a>
        </p>
      </div>
    </div>
  )
}

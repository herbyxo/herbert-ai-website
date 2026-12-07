'use client'

import { useEffect, useRef, useState } from 'react'
import { DIAL_CODES, withCode } from './dial-codes'

// The audit form's phone field: the country code first, then the number (Will,
// 8 Dec 2026). The box shows only the code ("+61"), so the number keeps its
// room in the half-width column, and the native list behind it shows the
// country names, since phones handle a native list best. The select has no
// name, so what arrives is one "phone" line with the code in
// front: on submit the number is rewritten before the form is read, ahead of
// SourceFields' copy to Herbert Reach (a capture listener runs first). Without
// JavaScript the number goes as typed.

const byIso = Object.fromEntries(DIAL_CODES.map((c) => [c[0], c]))

export default function PhoneField({ id, inputClass }) {
  const [iso, setIso] = useState('AU')
  const input = useRef(null)
  const select = useRef(null)
  const [, , code] = byIso[iso] || DIAL_CODES[0]

  useEffect(() => {
    const form = input.current?.form
    if (!form) return
    const onSubmit = () => {
      const chosen = byIso[select.current?.value] || DIAL_CODES[0]
      input.current.value = withCode(chosen[2], input.current.value)
    }
    form.addEventListener('submit', onSubmit, { capture: true })
    return () => form.removeEventListener('submit', onSubmit, { capture: true })
  }, [])

  return (
    <div className="flex gap-2">
      <div className="relative shrink-0 w-[78px] flex items-center justify-between px-3 bg-white border border-[#111]/15 rounded-[10px] text-[16px] text-[#111] focus-within:border-[#111] transition-colors">
        <span aria-hidden>{code}</span>
        <svg aria-hidden width="10" height="6" viewBox="0 0 10 6" className="text-[#999]"><path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg>
        <select
          ref={select}
          aria-label="Country code"
          value={iso}
          onChange={(e) => setIso(e.target.value)}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        >
          {DIAL_CODES.map(([i, name, c]) => (
            <option key={i} value={i}>{name} {c}</option>
          ))}
        </select>
      </div>
      <input
        ref={input}
        id={id}
        name="phone"
        type="tel"
        required
        autoComplete="tel-national"
        placeholder={iso === 'AU' ? '0400 000 000' : 'Phone number'}
        className={`${inputClass} min-w-0`}
      />
    </div>
  )
}

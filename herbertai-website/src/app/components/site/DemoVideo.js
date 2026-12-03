'use client'
import { useRef, useState } from 'react'

// The product demo, played in place (3 Dec 2026). Will: "I just want people to
// be able to play the video from wherever they see it ... I don't want them to
// have to go to another page". The home page's hero draws the player alone
// (bare), in the place the example board had (Will, 3 Dec 2026: "the first thing
// where it says today 5 example businesses ... we have the demo there"); /demo,
// the link that goes in emails and messages, draws it with the list of parts.
//
// The video is the app alone at 1600x1000, with no window frame or backdrop of
// its own, so the page draws the frame: the same product window the hero board
// and the Operating Systems screens sit in. The frameless cut also shows the
// app a third larger than the framed one in the same space.
//
// Nothing loads until someone presses play (preload none, a 93 KB poster), so
// the 7.6 MB file costs a visitor who scrolls past nothing. playsInline keeps it
// in the page on phones. Captions are there, off until asked for, since they
// would sit over the rows being described.
//
// The list beside it is the video's five parts, in the Operating Systems list's
// idiom. Pressing one plays from just before the click into that screen, and the
// part being played is marked while it runs.
//
// The file is made by code/broker-hub-demo/video (compose.py --bare) in the
// files repo; the times below are that take's and move if it is cut again.

const SRC = '/video/finance-os-demo.mp4'
const POSTER = '/video/finance-os-demo-poster.jpg'
const CAPTIONS = '/video/finance-os-demo.vtt'
export const DEMO_LENGTH = '1:46'

const PARTS = [
  { at: 0, time: '0:00', name: 'The board', fact: 'Every file in one place, the stalled ones in red' },
  { at: 19.6, time: '0:20', name: 'One file', fact: 'Its stages, the steps left and the documents still owed' },
  { at: 34.4, time: '0:35', name: 'The chase emails', fact: 'Written each morning, sent by the owner of the file' },
  { at: 53.3, time: '0:54', name: 'The week', fact: 'The files that need a look, and every file that moved' },
  { at: 62.3, time: '1:03', name: 'The reader', fact: 'Financials read into a table, each figure with its page' },
]

export default function DemoVideo({ bare = false }) {
  const video = useRef(null)
  const [started, setStarted] = useState(false)
  const [part, setPart] = useState(-1)

  // play() is called inside the press itself, which is what lets it start with
  // sound; a part's start is set once the video knows its own length.
  function play(at) {
    const v = video.current
    if (!v) return
    setStarted(true)
    if (at != null) {
      if (v.readyState >= 1) v.currentTime = at
      else v.addEventListener('loadedmetadata', () => { v.currentTime = at }, { once: true })
    }
    v.play().catch(() => {})
  }

  function onTime() {
    const t = video.current ? video.current.currentTime : 0
    let now = 0
    PARTS.forEach((p, i) => { if (t >= p.at - 0.05) now = i })
    setPart(now)
  }

  const player = (
        <div className="relative aspect-[16/10] rounded-xl border border-[#111]/12 bg-white shadow-[0_30px_80px_-40px_rgba(0,0,0,.35)] overflow-hidden">
          <video
            ref={video}
            className="block w-full h-full"
            poster={POSTER}
            preload="none"
            playsInline
            controls={started}
            onPlay={() => setStarted(true)}
            onTimeUpdate={onTime}
            aria-label="Product demo: an operating system built for a finance business"
          >
            <source src={SRC} type="video/mp4" />
            <track kind="captions" src={CAPTIONS} srcLang="en" label="English" />
          </video>
          {!started && (
            <button
              type="button"
              onClick={() => play()}
              aria-label={`Play the demo, ${DEMO_LENGTH}`}
              className="group absolute inset-0 flex items-center justify-center cursor-pointer"
            >
              <span className="inline-flex items-center gap-3 bg-[#111] text-white rounded-[10px] pl-5 pr-5 py-3.5 text-[16px] font-medium shadow-[0_18px_44px_-14px_rgba(0,0,0,.6)] group-hover:bg-[#2a2a2a] transition-colors">
                <svg width="13" height="15" viewBox="0 0 13 15" aria-hidden="true">
                  <path d="M1 1.3v12.4a.7.7 0 0 0 1.06.6l10.2-6.2a.7.7 0 0 0 0-1.2L2.06.7A.7.7 0 0 0 1 1.3Z" fill="currentColor" />
                </svg>
                Play the demo
                <span className="font-mono text-[13px] text-white/60 tabular-nums">{DEMO_LENGTH}</span>
              </span>
            </button>
          )}
        </div>
  )
  if (bare) return player

  return (
    <div className="grid lg:grid-cols-[1.62fr_0.38fr] gap-x-12 gap-y-8 items-start">
      <div className="min-w-0">
        {player}
        <p className="mt-4 text-[16px] leading-[1.5] text-[#555] text-pretty">
          Built for a finance business around how its office already works, and connected to the software it uses.
        </p>
      </div>
      <div className="border-b border-[#111]/15">
        {PARTS.map((p, i) => {
          const on = i === part
          return (
            <button
              key={p.name}
              type="button"
              onClick={() => play(p.at)}
              aria-label={`Play from ${p.time}: ${p.name}`}
              className={`w-full text-left py-3 pl-4 pr-3 border-t border-[#111]/15 border-l-2 transition-colors cursor-pointer ${on ? 'border-l-[#111] bg-white' : 'border-l-transparent hover:bg-white/60'}`}
            >
              <span className="flex items-baseline justify-between gap-3">
                <span className="text-[18px] font-semibold tracking-[-0.02em]">{p.name}</span>
                <span className="font-mono text-[12px] text-[#777] tabular-nums">{p.time}</span>
              </span>
              <span className="mt-1 block text-[15px] leading-[1.4] text-[#555] text-pretty">{p.fact}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}

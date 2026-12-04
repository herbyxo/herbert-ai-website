// The pictures on /about's build cards (4 Dec 2026). Will: "can we do like
// little mock-up demo images ... so they look a bit cleaner", after the finance
// hub's demo. Every card's picture is the same thing, a white window on a grey
// ground: three are the site's own drawings as images (Herbert Reach, an
// industry system, the sample audit report), and the five here are example
// screens drawn to match, each saying it is an example in its top bar
// (design-taste, "Example data says it is an example"). Colour means state
// only: green is done, as on the rest of the site.

function Frame({ children }) {
  return (
    <div className="relative aspect-[4/3] sm:aspect-[16/10] overflow-hidden border-b border-[#111]/[0.08] bg-[#F1F0EC] pt-[18px] px-[18px]">
      <div className="h-full overflow-hidden rounded-t-[10px] border border-b-0 border-[#111]/12 bg-white text-[11.5px] leading-[1.35] shadow-[0_14px_40px_-24px_rgba(0,0,0,.35)]">
        {children}
      </div>
    </div>
  )
}

function Bar({ left, right }) {
  return (
    <div className="flex justify-between gap-3 border-b border-[#111]/[0.08] px-3 py-2 font-mono text-[9.5px] text-[#777]">
      <span className="truncate">{left}</span>
      <span className="shrink-0">{right}</span>
    </div>
  )
}

// One of the site's own drawings, enlarged so it reads at card size.
export function Shot({ src, alt, scale = 170 }) {
  return (
    <Frame>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} loading="lazy" className="block max-w-none" style={{ width: `${scale}%` }} />
    </Frame>
  )
}

export function ReceptionMock() {
  return (
    <Frame>
      <Bar left="Receptionist · an example clinic" right="Tue 7:42pm" />
      <div className="flex flex-col gap-[7px] px-3.5 py-3">
        <p className="max-w-[78%] self-start rounded-xl rounded-bl-[4px] bg-[#F1F0EC] px-2.5 py-[7px]">Hi, do you have anything Thursday afternoon?</p>
        <p className="max-w-[78%] self-end rounded-xl rounded-br-[4px] bg-[#111] px-2.5 py-[7px] text-white">Yes, 2:30 or 4:15 with Dr Patel. Which suits?</p>
        <p className="max-w-[78%] self-start rounded-xl rounded-bl-[4px] bg-[#F1F0EC] px-2.5 py-[7px]">4:15 please</p>
        <p className="mt-[3px] flex items-center gap-1.5 border-t border-[#111]/[0.08] pt-1.5 text-[10.5px] text-[#0d7a4a]">
          <span className="inline-block h-[7px] w-[7px] rounded-full bg-[#12B76A]" />
          Booked, Thu 4:15pm · reminder set for Wednesday
        </p>
      </div>
    </Frame>
  )
}

const SERVICES = [['Skin fade', '45 min · $45', true], ['Cut and beard', '60 min · $60'], ['Beard trim', '20 min · $25']]
const TIMES = [['9:00'], ['9:45'], ['10:30', 'taken'], ['11:15', 'picked'], ['12:00'], ['12:45', 'taken'], ['1:30'], ['2:15'], ['3:00']]

export function BookingMock() {
  return (
    <Frame>
      <Bar left="Bookings · an example barbershop" right="Sat 14 Jun" />
      <div className="grid grid-cols-[1fr_1.1fr] gap-3.5 px-3.5 py-3">
        <div>
          <p className="mb-1.5 text-[9.5px] font-medium text-[#777]">Service</p>
          {SERVICES.map(([n, d, on]) => (
            <div key={n} className={`mb-1.5 flex flex-col gap-px rounded-lg border px-2 py-[7px] ${on ? 'border-[#111] shadow-[inset_0_0_0_1px_#111]' : 'border-[#111]/12'}`}>
              <b>{n}</b>
              <span className="text-[10px] text-[#777]">{d}</span>
            </div>
          ))}
        </div>
        <div>
          <p className="mb-1.5 text-[9.5px] font-medium text-[#777]">Saturday</p>
          <div className="grid grid-cols-3 gap-[5px]">
            {TIMES.map(([t, s]) => (
              <span key={t} className={`rounded-md border py-1.5 text-center text-[10.5px] ${s === 'picked' ? 'border-[#111] bg-[#111] text-white' : s === 'taken' ? 'border-[#111]/12 bg-[#F7F6F3] text-[#bbb] line-through' : 'border-[#111]/12'}`}>{t}</span>
            ))}
          </div>
          <span className="mt-2 inline-block rounded-[7px] bg-[#111] px-2.5 py-1.5 text-[10.5px] font-medium text-white">Pay $10 deposit</span>
        </div>
      </div>
    </Frame>
  )
}

const NOTES = [['Decision', 'Pricing page: one line per price', 'today'], ['Shipped', 'Tool links live on the hub', 'today'], ['Next', 'Confirm Monday’s send', 'today'], ['Decision', 'The audit is a meeting', '1 day']]

export function MindMock() {
  return (
    <Frame>
      <Bar left="Mind · memory graph" right="15,000 notes" />
      <div className="grid grid-cols-[1.5fr_1fr] gap-1.5 px-3 py-2.5">
        <div>
          {NOTES.map(([k, t, d]) => (
            <div key={t} className="grid grid-cols-[52px_1fr_auto] items-baseline gap-2 border-b border-[#111]/[0.07] py-1.5">
              <b className="text-[9.5px] font-medium text-[#777]">{k}</b>
              <span>{t}</span>
              <em className="text-[9.5px] not-italic text-[#999]">{d}</em>
            </div>
          ))}
        </div>
        <svg viewBox="0 0 220 240" aria-hidden className="h-[150px] w-full">
          <g stroke="#11111133" strokeWidth="1.2">
            <line x1="110" y1="120" x2="50" y2="50" /><line x1="110" y1="120" x2="180" y2="60" /><line x1="110" y1="120" x2="40" y2="170" /><line x1="110" y1="120" x2="170" y2="190" />
            <line x1="50" y1="50" x2="120" y2="30" /><line x1="180" y1="60" x2="200" y2="130" /><line x1="40" y1="170" x2="90" y2="215" />
          </g>
          <g fill="#111"><circle cx="110" cy="120" r="11" /><circle cx="50" cy="50" r="7" /><circle cx="180" cy="60" r="7" /><circle cx="40" cy="170" r="7" /><circle cx="170" cy="190" r="7" /></g>
          <g fill="#fff" stroke="#111" strokeWidth="1.4"><circle cx="120" cy="30" r="5" /><circle cx="200" cy="130" r="5" /><circle cx="90" cy="215" r="5" /></g>
        </svg>
      </div>
    </Frame>
  )
}

const PLAN = [['Mon', 'Algorithms · revise trees', 'bg-[#F1F0EC]'], ['Tue', 'Cloud · lab report', 'bg-white'], ['Wed', 'Algorithms · quiz set', 'bg-[#F1F0EC]'], ['Thu', 'Architecture · essay draft', 'bg-[#F7F6F3]']]

export function ClutchMock() {
  return (
    <Frame>
      <Bar left="Clutch · study planner" right="Week 9" />
      <div className="grid grid-cols-[1.4fr_1fr] gap-3 px-3.5 py-3">
        <div>
          {PLAN.map(([d, t, bg]) => (
            <div key={d} className="grid grid-cols-[30px_1fr] items-start gap-1.5 py-1">
              <b className="pt-[5px] text-[10px] font-medium text-[#777]">{d}</b>
              <span className={`block rounded-md border border-[#111]/12 px-2 py-[5px] text-[10.5px] ${bg}`}>{t}</span>
            </div>
          ))}
        </div>
        <div className="self-start rounded-[10px] border border-[#111]/12 px-3 py-2.5">
          <p className="mb-1.5 text-[9.5px] font-medium text-[#777]">Flashcard 4 of 12</p>
          <p className="mb-2.5 text-[13px] font-semibold leading-[1.3]">What makes an AVL tree rebalance?</p>
          <span className="inline-block rounded-md border border-[#111]/20 px-2 py-1 text-[10px]">Show answer</span>
        </div>
      </div>
    </Frame>
  )
}

function Figure({ d, head }) {
  return (
    <svg viewBox="0 0 100 70" aria-hidden className="block h-[62px] w-full">
      <g stroke="#12B76A" strokeWidth="2" fill="none" strokeLinecap="round">
        <circle cx={head} cy="14" r="5" />
        <path d={d} />
      </g>
    </svg>
  )
}

export function MocapMock() {
  return (
    <Frame>
      <Bar left="Motion capture · visualiser" right="Frame 248 of 1,200" />
      <div className="grid grid-cols-[0.8fr_1.2fr] gap-2.5 px-3 py-2.5">
        <div className="grid gap-2">
          {[['Camera 1', 50, 'M50 19v20M50 25l-13 9M50 25l12 7M50 39l-9 20M50 39l10 19'], ['Camera 2', 46, 'M46 19l2 20M47 25l-9 11M47 25l14 5M48 39l-6 20M48 39l12 17']].map(([n, head, d]) => (
            <div key={n} className="relative rounded-lg bg-[#161616] p-1">
              <span className="absolute left-[7px] top-[5px] font-mono text-[8.5px] text-white/60">{n}</span>
              <Figure d={d} head={head} />
            </div>
          ))}
        </div>
        <div className="rounded-lg border border-[#111]/12 bg-[#FBFBFA]">
          <svg viewBox="0 0 240 200" aria-hidden className="block h-[150px] w-full">
            <g stroke="#11111122" strokeWidth="1">
              <path d="M20 170L120 130L220 170L120 195Z" fill="#11111108" />
              <path d="M70 150l100 32M45 160l100 30M95 140l100 34M120 130L20 170M150 141L50 182M185 156L85 189" />
            </g>
            <g stroke="#111" strokeWidth="3" fill="none" strokeLinecap="round">
              <circle cx="120" cy="38" r="9" />
              <path d="M120 47v52M120 60l-26 22M120 60l28 16M120 99l-16 54M120 99l20 52" />
            </g>
            <g fill="#12B76A"><circle cx="120" cy="60" r="3.5" /><circle cx="94" cy="82" r="3.5" /><circle cx="148" cy="76" r="3.5" /><circle cx="120" cy="99" r="3.5" /><circle cx="104" cy="153" r="3.5" /><circle cx="140" cy="151" r="3.5" /></g>
          </svg>
        </div>
      </div>
    </Frame>
  )
}

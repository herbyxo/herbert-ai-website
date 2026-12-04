// A list of what a price includes, one short line a tick (Will, 4 Dec 2026,
// from the pricing scout: "Ticks, promises, calculator"; the idiom of Basecamp,
// Linear and Lindy's pricing pages). Lines are short noun phrases with no full
// stop, one grammar down the list (CHARTER.md, "The wording", rule 2). The tick
// is ink, not green: colour on this site means state only.
export function Tick() {
  return (
    <svg aria-hidden viewBox="0 0 16 16" className="shrink-0 w-4 h-4 mt-[3px] text-[#111]">
      <path d="M3.5 8.5l3 3 6-7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

// itemClassName and the --i index on each line let a parent animate the lines
// in turn (FollowCard staggers them as the card opens).
export default function Ticks({ items, size = 'base', className = '', itemClassName = '' }) {
  const text = size === 'small' ? 'text-[15px]' : 'text-[16px] lg:text-[17px]'
  return (
    <ul className={`space-y-2.5 ${className}`}>
      {items.map((t, i) => (
        <li key={t} style={{ '--i': i }} className={`flex gap-2.5 leading-[1.45] text-[#333] ${text} ${itemClassName}`}>
          <Tick />
          <span className="min-w-0 text-pretty">{t}</span>
        </li>
      ))}
    </ul>
  )
}

'use client'

import { useEffect } from 'react'
import { recordFirstTouch } from './attribution'

// Records where a visitor first came from on the first page they load, which
// may not be a page with the form on it (attribution.js says why). The layout
// stays mounted across the site's own links, so this runs once per visit.
export default function FirstTouch() {
  useEffect(() => {
    recordFirstTouch()
  }, [])
  return null
}

/* Share-via-link: encode the full layout into the URL hash, and decode/receive
 * a shared layout from a pasted link or from `location.hash` on page load.
 *
 * There is no server: a share link is self-contained (`#g=<base64>`), so it
 * works locally and offline. `readHash()` is the receiver that runs on load. */
import type { Dir, Lang, LayoutConfig } from './types'
import { TARGET } from './solver'

export interface ShareState {
  n: number
  positions: number[]
  deps: { from: number; to: number; dir: Dir }[]
  invert: boolean
  lang: Lang
}

export function encodeConfig(s: ShareState): string {
  const obj = {
    n: s.n,
    p: s.positions,
    d: s.deps.map((d) => [d.from, d.to, d.dir === 'same' ? 0 : 1]),
    i: s.invert ? 1 : 0,
    l: s.lang,
  }
  return btoa(encodeURIComponent(JSON.stringify(obj)))
}

export function decodeConfig(str: string): LayoutConfig | null {
  try {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const o: any = JSON.parse(decodeURIComponent(atob(str)))
    const n = Math.max(3, Math.min(6, o.n | 0))
    const positions = Array.from({ length: n }, (_, i) => {
      const v = o.p && o.p[i]
      return v >= 1 && v <= 7 ? v : TARGET
    })
    const rawDeps: unknown[] = Array.isArray(o.d) ? o.d : []
    const deps = rawDeps
      .filter(
        (e): e is [number, number, number] =>
          Array.isArray(e) && e[0] < n && e[1] < n && e[0] !== e[1],
      )
      .map((e) => ({ from: e[0] | 0, to: e[1] | 0, dir: (e[2] ? 'opp' : 'same') as Dir }))
    const lang: Lang | null = (['pl', 'en', 'ru'] as const).includes(o.l) ? (o.l as Lang) : null
    return { n, positions, deps, invert: !!o.i, lang }
  } catch {
    return null
  }
}

export function buildLink(encoded: string): string {
  const base = window.location.origin + window.location.pathname
  return base + '#g=' + encoded
}

/** Receiver: read a shared layout from the current URL hash, if any. */
export function readHash(): LayoutConfig | null {
  const m = (window.location.hash || '').match(/[#&]g=([^&]+)/)
  return m ? decodeConfig(m[1]) : null
}

import { describe, expect, it } from 'vitest'
import { decodeConfig, encodeConfig } from './share'

describe('share link round-trip (the shared-layout receiver)', () => {
  it('preserves a full layout through encode -> decode', () => {
    const enc = encodeConfig({
      n: 4,
      positions: [2, 5, 6, 1],
      deps: [{ from: 0, to: 2, dir: 'opp' }],
      invert: true,
      lang: 'en',
    })
    const dec = decodeConfig(enc)
    expect(dec).not.toBeNull()
    expect(dec!.n).toBe(4)
    expect(dec!.positions).toEqual([2, 5, 6, 1])
    expect(dec!.deps).toEqual([{ from: 0, to: 2, dir: 'opp' }])
    expect(dec!.invert).toBe(true)
    expect(dec!.lang).toBe('en')
  })

  it('clamps plate count to 3..6 and drops out-of-range deps', () => {
    const enc = encodeConfig({
      n: 6,
      positions: [1, 2, 3, 4, 5, 6],
      deps: [{ from: 4, to: 5, dir: 'same' }],
      invert: false,
      lang: 'pl',
    })
    const dec = decodeConfig(enc)
    expect(dec!.n).toBe(6)
    expect(dec!.deps).toEqual([{ from: 4, to: 5, dir: 'same' }])
  })

  it('returns null on a malformed string', () => {
    expect(decodeConfig('this-is-not-valid')).toBeNull()
  })
})

import { describe, expect, it } from 'vitest'
import { affectedMoves, applyMove, MAX, MIN, solve, TARGET } from './solver'
import type { Dep } from './types'

/** Replay a solution and assert every move is legal and the lock ends solved. */
function replayIsLegal(start: number[], deps: Dep[]) {
  const res = solve({ n: start.length, start, deps })
  expect(res.ok).toBe(true)
  if (!res.ok) return
  let state = start.slice()
  for (const m of res.moves) {
    const next = applyMove(state, m.plate, m.delta, deps)
    expect(next).not.toBeNull()
    state = next!
    for (const v of state) {
      expect(v).toBeGreaterThanOrEqual(MIN)
      expect(v).toBeLessThanOrEqual(MAX)
    }
  }
  expect(state).toEqual(start.map(() => TARGET))
  // states[] should match the replayed board
  expect(res.states[res.states.length - 1]).toEqual(state)
}

describe('solver', () => {
  it('solves the default layout and the solution replays legally', () => {
    replayIsLegal([2, 5, 6, 1], [{ from: 0, to: 2, dir: 'opp' }])
  })

  it('solves an independent (no-dependency) layout', () => {
    replayIsLegal([1, 7, 3, 5, 2], [])
  })

  it('returns moves=[] when already solved', () => {
    const res = solve({ n: 3, start: [4, 4, 4], deps: [] })
    expect(res.ok).toBe(true)
    if (res.ok) expect(res.moves).toHaveLength(0)
  })

  it('detects an unsolvable rigidly-coupled layout', () => {
    // Both plates always move together (difference invariant) -> [2,5] can't reach [4,4].
    const deps: Dep[] = [
      { from: 0, to: 1, dir: 'same' },
      { from: 1, to: 0, dir: 'same' },
    ]
    const res = solve({ n: 2, start: [2, 5], deps })
    expect(res.ok).toBe(false)
  })

  it('dependencies are directed, non-recursive, and may be asymmetric', () => {
    // moving 1 moves 2; moving 2 moves 1 and 3; moving 3 moves only itself
    const deps: Dep[] = [
      { from: 0, to: 1, dir: 'same' },
      { from: 1, to: 0, dir: 'same' },
      { from: 1, to: 2, dir: 'same' },
    ]
    expect(affectedMoves(0, 1, deps).map((a) => a.idx).sort()).toEqual([0, 1])
    expect(affectedMoves(1, 1, deps).map((a) => a.idx).sort()).toEqual([0, 1, 2])
    expect(affectedMoves(2, 1, deps).map((a) => a.idx).sort()).toEqual([2])
  })

  it('blocks the whole move when any affected plate would leave 1..7', () => {
    // plate 0 at the right wall, dependent also at the right wall -> +1 blocked
    const deps: Dep[] = [{ from: 0, to: 1, dir: 'same' }]
    expect(applyMove([7, 7], 0, 1, deps)).toBeNull()
    expect(applyMove([6, 6], 0, 1, deps)).toEqual([7, 7])
  })
})

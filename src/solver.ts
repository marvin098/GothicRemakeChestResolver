/* Lockpick solver.
 *
 * Model:
 *   - n plates, each at an integer position 1..7
 *   - goal: every plate at position 4 (centre)
 *   - a move = pick one plate, shift it by delta (-1 = left, +1 = right)
 *   - dependencies: when you move plate `from`, every plate `to` that depends on it
 *     also moves, by +delta (dir 'same') or -delta (dir 'opp'). Non-recursive
 *     (a dependent does NOT trigger its own dependents in the same move).
 *   - edges are hard walls (1..7). If ANY plate involved in a move would land
 *     outside 1..7, the whole move is blocked (nothing moves).
 *   - shortest solution found via breadth-first search.
 */
import type { AffectedMove, Dep, Move, SolveConfig, SolveResult } from './types'

export const TARGET = 4
export const MIN = 1
export const MAX = 7

interface ParentNode {
  prevKey: string
  move: Move
  state: number[]
}

// Dependencies are DIRECTED and non-recursive: a rule {from, to} means
// "moving plate `from` also moves plate `to`" (same/opposite direction).
// Moving a plate triggers ONLY its own direct targets — the targets do NOT
// recursively trigger their own targets. This lets links be asymmetric:
// e.g. moving 1 moves 2, while moving 2 moves both 1 and 3.
// Returns [{idx, delta}, ...] of every plate that actually shifts.
export function affectedMoves(plateIdx: number, delta: number, deps: Dep[]): AffectedMove[] {
  const m: Record<number, number> = Object.create(null)
  m[plateIdx] = delta
  for (const d of deps) {
    if (d.from === d.to) continue
    if (d.from === plateIdx) {
      const dd = d.dir === 'same' ? delta : -delta
      m[d.to] = (m[d.to] || 0) + dd
    }
  }
  const out: AffectedMove[] = []
  for (const k in m) {
    if (m[k] !== 0) out.push({ idx: +k, delta: m[k] })
  }
  return out
}

// Apply a move to a state. Returns the new state array, or null if blocked.
export function applyMove(
  state: number[],
  plateIdx: number,
  delta: number,
  deps: Dep[],
): number[] | null {
  const moves = affectedMoves(plateIdx, delta, deps)
  const next = state.slice()
  for (const mv of moves) {
    const np = state[mv.idx] + mv.delta
    if (np < MIN || np > MAX) return null // any plate out of bounds -> blocked
    next[mv.idx] = np
  }
  return next
}

export function solve(config: SolveConfig): SolveResult {
  const { n, start, deps } = config
  const target = Array(n).fill(TARGET)
  const key = (s: number[]) => s.join(',')
  const startKey = key(start)
  const targetKey = key(target)

  if (startKey === targetKey) {
    return { ok: true, moves: [], states: [start.slice()], visited: 1 }
  }

  const visited = new Set<string>([startKey])
  const parent = new Map<string, ParentNode>() // key -> { prevKey, move, state }
  let head = 0
  const queue: number[][] = [start.slice()]

  while (head < queue.length) {
    const cur = queue[head++]
    const curKey = key(cur)

    for (let p = 0; p < n; p++) {
      for (const delta of [-1, 1]) {
        const nxt = applyMove(cur, p, delta, deps)
        if (!nxt) continue
        const nk = key(nxt)
        if (visited.has(nk)) continue
        visited.add(nk)
        parent.set(nk, {
          prevKey: curKey,
          move: { plate: p, delta, affected: affectedMoves(p, delta, deps) },
          state: nxt,
        })
        if (nk === targetKey) {
          return reconstruct(parent, startKey, targetKey, start)
        }
        queue.push(nxt)
      }
    }
  }
  return { ok: false, reason: 'unreachable', visited: visited.size }
}

function reconstruct(
  parent: Map<string, ParentNode>,
  startKey: string,
  targetKey: string,
  start: number[],
): SolveResult {
  const movesRev: Move[] = []
  const statesRev: number[][] = []
  let k = targetKey
  while (k !== startKey) {
    const node = parent.get(k)!
    movesRev.push(node.move)
    statesRev.push(node.state)
    k = node.prevKey
  }
  movesRev.reverse()
  statesRev.reverse()
  return {
    ok: true,
    moves: movesRev,
    states: [start.slice(), ...statesRev], // states[i] = board after i moves
  }
}

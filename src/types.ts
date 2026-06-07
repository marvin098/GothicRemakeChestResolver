/* Shared domain types for Gothic Chest Resolver. */

export type Dir = 'same' | 'opp'
export type Lang = 'pl' | 'en' | 'ru'

/** A directed dependency: moving plate `from` also moves plate `to`. */
export interface Dep {
  from: number
  to: number
  dir: Dir
}

/** A single plate shift produced by a move (the plate index and its delta). */
export interface AffectedMove {
  idx: number
  delta: number
}

/** One solver move: the plate you press, its delta, and every plate it shifts. */
export interface Move {
  plate: number
  delta: number
  affected: AffectedMove[]
}

export interface SolveConfig {
  n: number
  start: number[]
  deps: Dep[]
}

export interface SolveOk {
  ok: true
  moves: Move[]
  /** states[i] = the board after i moves (states[0] is the start). */
  states: number[][]
  visited?: number
}

export interface SolveFail {
  ok: false
  reason: string
  visited: number
}

export type SolveResult = SolveOk | SolveFail

/** A lock layout decoded from a share link. */
export interface LayoutConfig {
  n: number
  positions: number[]
  deps: Dep[]
  invert: boolean
  lang: Lang | null
}

/* Presentation helpers shared by the lock + solution views. */

export const POSITIONS = [1, 2, 3, 4, 5, 6, 7]

/** The arrow that depicts the actual motion of a plate. */
export const motionGlyph = (delta: number): string => (delta > 0 ? '→' : '←')

/** The arrow KEY you press; inverted controls flip it relative to motion. */
export const keyGlyph = (delta: number, invert: boolean): string =>
  invert ? (delta > 0 ? '←' : '→') : delta > 0 ? '→' : '←'

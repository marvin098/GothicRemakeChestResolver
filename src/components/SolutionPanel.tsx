import { movesWord, useT } from '../i18n'
import type { SolveResult } from '../types'
import { IcoScroll } from './icons'
import { keyGlyph, motionGlyph } from './glyphs'

export function SolutionPanel({
  solution,
  step,
  onStep,
  invert,
}: {
  solution: SolveResult | null
  step: number
  onStep: (i: number) => void
  invert: boolean
}) {
  const { t, lang } = useT()

  if (!solution) {
    return (
      <div className="panel">
        <div className="panel-head">
          <span className="ico">{IcoScroll}</span>
          <h2>{t('solution')}</h2>
        </div>
        <div className="body">
          <div className="banner idle">{t('idle')}</div>
        </div>
      </div>
    )
  }
  if (!solution.ok) {
    return (
      <div className="panel">
        <div className="panel-head">
          <span className="ico">{IcoScroll}</span>
          <h2>{t('solution')}</h2>
        </div>
        <div className="body">
          <div className="banner fail">{t('noSolution')}</div>
          <p className="hint" style={{ marginTop: 14 }}>
            {t('noSolutionHint')}
          </p>
        </div>
      </div>
    )
  }
  const moves = solution.moves
  if (moves.length === 0) {
    return (
      <div className="panel">
        <div className="panel-head">
          <span className="ico">{IcoScroll}</span>
          <h2>{t('solution')}</h2>
        </div>
        <div className="body">
          <div className="banner solved">{t('alreadySolved')}</div>
        </div>
      </div>
    )
  }
  return (
    <div className="panel">
      <div className="panel-head">
        <span className="ico">{IcoScroll}</span>
        <h2>{t('solution')}</h2>
      </div>
      <div className="body">
        <div className="sol-head">
          <span className="hint">{t('solHead')}</span>
          <span className="count">
            {moves.length} {movesWord(moves.length, lang)}
          </span>
        </div>
        <div className="steps">
          {moves.map((m, i) => {
            const followers = m.affected.filter((a) => a.idx !== m.plate)
            const active = i === step
            const done = i < step
            return (
              <button
                key={i}
                className={'step' + (active ? ' active' : '') + (done ? ' done' : '')}
                onClick={() => onStep(i)}
              >
                <span className="sidx">{i + 1}</span>
                <span className="smain">
                  <span className="line1">
                    <b>
                      {t('plate')} {m.plate + 1}
                    </b>
                    <span className="motion">— {t('press')}</span>
                    <span className="keycap sm">{keyGlyph(m.delta, invert)}</span>
                    <span className="motion">({m.delta > 0 ? t('right') : t('left')})</span>
                  </span>
                  {followers.length > 0 && (
                    <div className="sco">
                      {t('also')}{' '}
                      {followers.map((a, k) => (
                        <span className="chip" key={k}>
                          {t('plate')} {a.idx + 1} {motionGlyph(a.delta)}
                          {k < followers.length - 1 ? ',  ' : ''}
                        </span>
                      ))}
                    </div>
                  )}
                </span>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}

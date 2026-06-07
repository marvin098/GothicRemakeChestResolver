import { useMemo } from 'react'
import type { Dispatch, SetStateAction } from 'react'
import { useT } from '../i18n'
import { TARGET } from '../solver'
import type { Move, SolveResult } from '../types'
import { IcoLock } from './icons'
import { POSITIONS, keyGlyph, motionGlyph } from './glyphs'

type Role = 'primary' | 'follower' | null

function PlateRail({
  index,
  pos,
  role,
  delta,
  invert,
}: {
  index: number
  pos: number
  role: Role
  delta: number
  invert: boolean
}) {
  const { t } = useT()
  const leftPct = ((pos - 1) / 6) * 100
  const solved = pos === TARGET
  const tokenCls = solved
    ? ' solved'
    : role === 'primary'
      ? ' primary'
      : role === 'follower'
        ? ' follower'
        : ''
  return (
    <div className={'plate' + (role === 'primary' ? ' is-primary' : '')}>
      <div className="pname">
        <span className="nm">
          <span className="pnum">{index + 1}</span>
          {t('plate')} {index + 1}
        </span>
        {role === 'primary' && <span className="you-move">» {t('youMove')}</span>}
      </div>
      <div className="rail-outer">
        <div className="rail">
          <div className="holes">
            {POSITIONS.map((v) => (
              <div
                key={v}
                className={'hole' + (v === TARGET ? ' center' : '')}
                style={{ left: `${((v - 1) / 6) * 100}%` }}
              />
            ))}
          </div>
          <div className={'token' + tokenCls} style={{ left: `${leftPct}%` }} />
        </div>
      </div>
      <div className="preadout">
        {role === 'primary' && <span className="keycap">{keyGlyph(delta, invert)}</span>}
        {role === 'follower' && <span className="mv-arrow">{motionGlyph(delta)}</span>}
        <span className={'cur' + (solved ? ' ok' : '')}>{pos}</span>
        <span className="tgt">/ {TARGET}</span>
      </div>
    </div>
  )
}

export function LockView({
  state,
  nextMove,
  invert,
  solution,
  step,
  total,
  onStep,
  playing,
  setPlaying,
}: {
  state: number[]
  nextMove: Move | null
  invert: boolean
  solution: SolveResult | null
  step: number
  total: number
  onStep: (s: number) => void
  playing: boolean
  setPlaying: Dispatch<SetStateAction<boolean>>
}) {
  const { t } = useT()
  const roleMap = useMemo(() => {
    const m: Record<number, { role: Role; delta: number }> = {}
    if (nextMove)
      for (const a of nextMove.affected)
        m[a.idx] = { role: a.idx === nextMove.plate ? 'primary' : 'follower', delta: a.delta }
    return m
  }, [nextMove])
  const pct = total > 0 ? (step / total) * 100 : 0

  return (
    <div className="panel">
      <div className="panel-head">
        <span className="ico">{IcoLock}</span>
        <h2>{t('lock')}</h2>
      </div>
      <div className="body lock-stage">
        <div className="lock-caption">
          <span>{t('leftToRight')}</span>
          <span className="legend">
            <span className="sw p" />
            {t('legendPrimary')}
          </span>
          <span className="legend">
            <span className="sw f" />
            {t('legendFollower')}
          </span>
        </div>
        <div className="lock-frame">
          {state.map((p, i) => {
            const r = roleMap[i]
            return (
              <PlateRail
                key={i}
                index={i}
                pos={p}
                role={r ? r.role : null}
                delta={r ? r.delta : 0}
                invert={invert}
              />
            )
          })}
        </div>

        {solution && solution.ok && (
          <div className="player">
            <button className="pbtn" onClick={() => onStep(0)} disabled={step === 0}>
              ⏮
            </button>
            <button className="pbtn" onClick={() => onStep(step - 1)} disabled={step === 0}>
              ◀
            </button>
            <button
              className="pbtn play"
              onClick={() => setPlaying((v) => !v)}
              disabled={total === 0 || (step >= total && !playing)}
            >
              {playing ? '❚❚' : '▶'}
            </button>
            <button className="pbtn" onClick={() => onStep(step + 1)} disabled={step >= total}>
              ▶
            </button>
            <div className="progress-wrap">
              <div className="progress-label">
                <span>{step >= total ? t('opened') : t('moveOf', { x: step + 1, y: total })}</span>
                {nextMove && step < total && (
                  <span className="nextk">
                    · {t('plate')} {nextMove.plate + 1} · {t('press')}{' '}
                    <span className="keycap sm">{keyGlyph(nextMove.delta, invert)}</span> (
                    {nextMove.delta > 0 ? t('right') : t('left')})
                  </span>
                )}
              </div>
              <div className="bar">
                <div className="fill" style={{ width: `${pct}%` }} />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

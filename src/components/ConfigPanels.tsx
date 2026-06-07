import { useRef, useState } from 'react'
import { useT } from '../i18n'
import { TARGET } from '../solver'
import type { Dep } from '../types'
import { POSITIONS } from './glyphs'

export function PlateCount({ n, setN }: { n: number; setN: (n: number) => void }) {
  const { t } = useT()
  return (
    <div>
      <div className="field-label">{t('plateCount')}</div>
      <div className="count-row">
        <div className="stepper">
          <button onClick={() => setN(Math.max(3, n - 1))} disabled={n <= 3}>
            −
          </button>
          <span className="count-val">{n}</span>
          <button onClick={() => setN(Math.min(6, n + 1))} disabled={n >= 6}>
            +
          </button>
        </div>
        <span className="hint">{t('range')}</span>
      </div>
    </div>
  )
}

export function PositionPicker({
  positions,
  setPositions,
}: {
  positions: number[]
  setPositions: (p: number[]) => void
}) {
  const { t } = useT()
  const setPos = (i: number, v: number) => {
    const next = positions.slice()
    next[i] = v
    setPositions(next)
  }
  return (
    <div>
      <div className="field-label">{t('initPos')}</div>
      {positions.map((p, i) => (
        <div className="plate-cfg" key={i}>
          <div className="pc-label">
            <span className="dot">{i + 1}</span>
            <span>
              {t('plate')} {i + 1}
            </span>
          </div>
          <div className="pos-pick">
            {POSITIONS.map((v) => {
              const sel = p === v
              const onTarget = v === TARGET
              return (
                <button
                  key={v}
                  className={[
                    onTarget ? 'is-target' : '',
                    sel ? 'sel' : '',
                    sel && onTarget ? 'on-target' : '',
                  ].join(' ')}
                  onClick={() => setPos(i, v)}
                >
                  {v}
                </button>
              )
            })}
          </div>
        </div>
      ))}
    </div>
  )
}

export function DependencyEditor({
  n,
  deps,
  setDeps,
}: {
  n: number
  deps: Dep[]
  setDeps: (d: Dep[]) => void
}) {
  const { t } = useT()
  const opts = Array.from({ length: n }, (_, i) => i)
  const update = (idx: number, patch: Partial<Dep>) =>
    setDeps(deps.map((d, i) => (i === idx ? { ...d, ...patch } : d)))
  const remove = (idx: number) => setDeps(deps.filter((_, i) => i !== idx))
  const add = () => setDeps([...deps, { from: 0, to: n > 1 ? 1 : 0, dir: 'same' }])
  return (
    <div>
      {deps.length === 0 && <div className="dep-empty">{t('depEmpty')}</div>}
      <div className="dep-list">
        {deps.map((d, idx) => {
          const invalid = d.from === d.to
          return (
            <div className="dep-row" key={idx}>
              <span className="dep-word">{t('depMove')}</span>
              <select value={d.from} onChange={(e) => update(idx, { from: +e.target.value })}>
                {opts.map((o) => (
                  <option key={o} value={o}>
                    {t('plate')} {o + 1}
                  </option>
                ))}
              </select>
              <span className="dep-word">{t('depMoves')}</span>
              <select value={d.to} onChange={(e) => update(idx, { to: +e.target.value })}>
                {opts.map((o) => (
                  <option key={o} value={o}>
                    {t('plate')} {o + 1}
                  </option>
                ))}
              </select>
              <div className="dir-toggle">
                <button
                  className={d.dir === 'same' ? 'act' : ''}
                  onClick={() => update(idx, { dir: 'same' })}
                >
                  ⇉ {t('dirSame')}
                </button>
                <button
                  className={d.dir === 'opp' ? 'act' : ''}
                  onClick={() => update(idx, { dir: 'opp' })}
                >
                  ⇄ {t('dirOpp')}
                </button>
              </div>
              <button className="dep-del" onClick={() => remove(idx)}>
                ✕
              </button>
              {invalid && (
                <div className="dep-warn" style={{ flexBasis: '100%' }}>
                  {t('depInvalid')}
                </div>
              )}
            </div>
          )
        })}
      </div>
      <button className="add-dep" onClick={add}>
        {t('addDep')}
      </button>
    </div>
  )
}

export function InvertSwitch({
  invert,
  setInvert,
}: {
  invert: boolean
  setInvert: (v: boolean) => void
}) {
  const { t } = useT()
  return (
    <div>
      <div className="field-label">{t('controls')}</div>
      <div className="switch-row">
        <div
          className={'switch' + (invert ? ' on' : '')}
          onClick={() => setInvert(!invert)}
          role="switch"
          aria-checked={invert}
        >
          <span className="knob" />
        </div>
        <div>
          <label className="switch-label" onClick={() => setInvert(!invert)}>
            {t('invertLabel')}
          </label>
          <div className="switch-hint">{t('invertHint')}</div>
        </div>
      </div>
    </div>
  )
}

export function ShareBox({
  link,
  importVal,
  setImportVal,
  onImport,
  importMsg,
}: {
  link: string
  importVal: string
  setImportVal: (v: string) => void
  onImport: () => void
  importMsg: { bad: boolean; text: string } | null
}) {
  const { t } = useT()
  const [copied, setCopied] = useState(false)
  const ref = useRef<HTMLInputElement>(null)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(link)
    } catch {
      if (ref.current) {
        ref.current.select()
        document.execCommand('copy')
      }
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 1800)
  }
  return (
    <div>
      <p className="hint" style={{ marginTop: 0, marginBottom: 12 }}>
        {t('shareHint')}
      </p>
      <div className="share-box">
        <input ref={ref} readOnly value={link} onFocus={(e) => e.target.select()} />
        <button className={'share-btn' + (copied ? ' done' : '')} onClick={copy}>
          {copied ? t('copied') : t('copyLink')}
        </button>
      </div>
      <div className="share-box" style={{ marginTop: 10 }}>
        <input
          value={importVal}
          placeholder={t('importPaste')}
          onChange={(e) => setImportVal(e.target.value)}
        />
        <button className="share-btn" onClick={onImport}>
          {t('importBtn')}
        </button>
      </div>
      {importMsg && (
        <div className={'share-msg' + (importMsg.bad ? ' bad' : '')}>{importMsg.text}</div>
      )}
    </div>
  )
}

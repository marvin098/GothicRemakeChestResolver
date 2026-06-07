import { useCallback, useEffect, useMemo, useState } from 'react'
import { LANGS, LangCtx, makeT } from './i18n'
import { solve, TARGET } from './solver'
import { buildLink, decodeConfig, encodeConfig, readHash } from './share'
import type { Dep, Lang, SolveResult } from './types'
import { IcoGear, IcoLink, IcoShare } from './components/icons'
import {
  DependencyEditor,
  InvertSwitch,
  PlateCount,
  PositionPicker,
  ShareBox,
} from './components/ConfigPanels'
import { LockView } from './components/LockView'
import { SolutionPanel } from './components/SolutionPanel'

// Receive a shared layout from the URL hash on first load (if present).
const initial = readHash()

export default function App() {
  const [lang, setLang] = useState<Lang>(
    () => (initial && initial.lang) || (localStorage.getItem('gcr_lang') as Lang | null) || 'pl',
  )
  const [n, setN] = useState<number>(() => (initial ? initial.n : 4))
  const [positions, setPositions] = useState<number[]>(() =>
    initial ? initial.positions : [2, 5, 6, 1],
  )
  const [deps, setDeps] = useState<Dep[]>(() =>
    initial ? initial.deps : [{ from: 0, to: 2, dir: 'opp' }],
  )
  const [invert, setInvert] = useState<boolean>(() => (initial ? initial.invert : true))

  const [solution, setSolution] = useState<SolveResult | null>(null)
  const [step, setStep] = useState(0)
  const [playing, setPlaying] = useState(false)

  const [importVal, setImportVal] = useState('')
  const [importMsg, setImportMsg] = useState<{ bad: boolean; text: string } | null>(null)

  const t = useMemo(() => makeT(lang), [lang])
  useEffect(() => {
    localStorage.setItem('gcr_lang', lang)
    document.documentElement.lang = lang
  }, [lang])

  const resetSolution = useCallback(() => {
    setSolution(null)
    setStep(0)
    setPlaying(false)
  }, [])

  // sync positions/deps length with n
  useEffect(() => {
    setPositions((prev) => {
      if (prev.length === n) return prev
      const next = prev.slice(0, n)
      while (next.length < n) next.push(TARGET)
      return next
    })
    setDeps((prev) => prev.filter((d) => d.from < n && d.to < n))
    resetSolution()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [n])

  const onPositions = (p: number[]) => {
    setPositions(p)
    resetSolution()
  }
  const onDeps = (d: Dep[]) => {
    setDeps(d)
    resetSolution()
  }
  const onInvert = (v: boolean) => {
    setInvert(v)
  }

  const depsValid = deps.every((d) => d.from !== d.to)

  const handleSolve = () => {
    const res = solve({ n, start: positions.slice(), deps: deps.filter((d) => d.from !== d.to) })
    setSolution(res)
    setStep(0)
    setPlaying(false)
  }

  const total = solution && solution.ok ? solution.moves.length : 0
  useEffect(() => {
    if (!playing) return
    if (!solution || !solution.ok) {
      setPlaying(false)
      return
    }
    if (step >= total) {
      setPlaying(false)
      return
    }
    const tm = setTimeout(() => setStep((s) => Math.min(s + 1, total)), 760)
    return () => clearTimeout(tm)
  }, [playing, step, total, solution])

  const onStep = (s: number) => {
    setPlaying(false)
    setStep(Math.max(0, Math.min(s, total)))
  }

  const displayState = useMemo(() => {
    if (solution && solution.ok && solution.states[step]) return solution.states[step]
    return positions
  }, [solution, step, positions])
  const nextMove = solution && solution.ok && step < total ? solution.moves[step] : null

  // share link reflects current config
  const link = useMemo(
    () => buildLink(encodeConfig({ n, positions, deps, invert, lang })),
    [n, positions, deps, invert, lang],
  )

  const onImport = () => {
    const m = (importVal || '').match(/[#&]g=([^&\s]+)/)
    const decoded = m ? decodeConfig(m[1]) : decodeConfig(importVal.trim())
    if (!decoded) {
      setImportMsg({ bad: true, text: t('importBad') })
      return
    }
    setN(decoded.n)
    // the n effect resets length-dependent state; set the rest afterwards
    setTimeout(() => {
      setPositions(decoded.positions)
      setDeps(decoded.deps)
      setInvert(decoded.invert)
      if (decoded.lang) setLang(decoded.lang)
      resetSolution()
    }, 0)
    setImportMsg({ bad: false, text: t('loadedFromLink') })
    setImportVal('')
    setTimeout(() => setImportMsg(null), 2600)
  }

  return (
    <LangCtx.Provider value={{ lang, t }}>
      <div className="wrap">
        <div className="topbar">
          <div className="lang-switch">
            {LANGS.map((l) => (
              <button
                key={l.code}
                className={lang === l.code ? 'act' : ''}
                onClick={() => setLang(l.code)}
              >
                {l.label}
              </button>
            ))}
          </div>
        </div>

        <header className="masthead">
          <h1>Gothic Chest Resolver</h1>
          <div className="sub">{t('subtitle')}</div>
          <div className="rule">
            <span className="diamond" />
          </div>
        </header>

        <div className="grid">
          <div>
            <div className="panel">
              <div className="panel-head">
                <span className="ico">{IcoGear}</span>
                <h2>{t('cfg')}</h2>
              </div>
              <div className="body">
                <PlateCount n={n} setN={setN} />
                <div style={{ height: 22 }} />
                <PositionPicker positions={positions} setPositions={onPositions} />
                <div style={{ height: 22 }} />
                <InvertSwitch invert={invert} setInvert={onInvert} />
              </div>
            </div>

            <div className="panel">
              <div className="panel-head">
                <span className="ico">{IcoLink}</span>
                <h2>{t('deps')}</h2>
              </div>
              <div className="body">
                <p className="hint" style={{ marginTop: 0, marginBottom: 14 }}>
                  {t('depHint')}
                </p>
                <DependencyEditor n={n} deps={deps} setDeps={onDeps} />
                {!depsValid && <div className="dep-warn">{t('depInvalid')}</div>}
              </div>
            </div>

            <button className="solve-btn" onClick={handleSolve} disabled={!depsValid}>
              {t('solve')}
            </button>

            <div className="panel">
              <div className="panel-head">
                <span className="ico">{IcoShare}</span>
                <h2>{t('share')}</h2>
              </div>
              <div className="body">
                <ShareBox
                  link={link}
                  importVal={importVal}
                  setImportVal={setImportVal}
                  onImport={onImport}
                  importMsg={importMsg}
                />
              </div>
            </div>
          </div>

          <div>
            <LockView
              state={displayState}
              nextMove={nextMove}
              invert={invert}
              solution={solution}
              step={step}
              total={total}
              onStep={onStep}
              playing={playing}
              setPlaying={setPlaying}
            />
            <SolutionPanel solution={solution} step={step} onStep={onStep} invert={invert} />
          </div>
        </div>
      </div>
    </LangCtx.Provider>
  )
}

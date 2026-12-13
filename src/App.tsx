import { useEffect, useState } from 'react'
import './App.css'
import { Home } from './components/Home'
import { Practice } from './components/Practice'
import { Results } from './components/Results'
import { TestSession } from './components/TestSession'
import type { Grade, Strand, Subject } from './data/types'
import type { BenchmarkResult, TestConfig } from './lib/benchmark'
import { clearHistory, loadHistory, loadResult, MAX_ENTRIES, saveResult, storedResultIds, type HistoryEntry } from './lib/history'

type Screen =
  | { name: 'home' }
  | { name: 'test'; subject: Subject; config: TestConfig; attempt: number }
  | { name: 'results'; result: BenchmarkResult }
  | { name: 'practice'; subject: Subject; strand: Strand | 'mixed' }

function configOf(result: BenchmarkResult): TestConfig {
  return result.map ? { mode: 'map', length: result.map.length } : { mode: 'sol' }
}

function App() {
  const [grade, setGrade] = useState<Grade>(2)
  const [mode, setMode] = useState<TestConfig['mode']>('sol')
  const [screen, setScreen] = useState<Screen>({ name: 'home' })
  const [history, setHistory] = useState<HistoryEntry[]>([])
  const [savedIds, setSavedIds] = useState<Set<string>>(() => new Set())

  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [screen])

  useEffect(() => {
    void loadHistory().then(setHistory)
    void storedResultIds().then(setSavedIds)
  }, [])

  async function finishTest(result: BenchmarkResult) {
    setScreen({ name: 'results', result })
    const entry = await saveResult(result)
    setHistory((current) => [entry, ...current].slice(0, MAX_ENTRIES))
    setSavedIds(await storedResultIds())
  }

  async function openResult(id: string) {
    const result = await loadResult(id)
    if (result) setScreen({ name: 'results', result })
    else setSavedIds(await storedResultIds())
  }

  const inTest = screen.name === 'test'

  return (
    <div className="app-shell">
      <header className="topbar">
        <button
          type="button"
          className="brand"
          onClick={() => !inTest && setScreen({ name: 'home' })}
          aria-label="BrightSteps home"
          disabled={inTest}
        >
          <span className="brand-mark" aria-hidden="true">b</span>
          <span>bright<span className="brand-light">steps</span></span>
        </button>
        <div className="topbar-note">
          <span className="sparkle" aria-hidden="true">✦</span> Grade 2–3 benchmark practice
        </div>
      </header>

      <main>
        {screen.name === 'home' && (
          <Home
            grade={grade}
            mode={mode}
            history={history}
            savedIds={savedIds}
            onGradeChange={setGrade}
            onModeChange={setMode}
            onStartTest={(subject, config) => setScreen({ name: 'test', subject, config, attempt: Date.now() })}
            onPractice={(subject, strand) => setScreen({ name: 'practice', subject, strand })}
            onOpenResult={(id) => void openResult(id)}
            onClearHistory={() => {
              void clearHistory()
              setHistory([])
              setSavedIds(new Set())
            }}
          />
        )}
        {screen.name === 'test' && (
          <TestSession
            key={screen.attempt}
            grade={grade}
            subject={screen.subject}
            config={screen.config}
            onFinish={(result) => void finishTest(result)}
            onExit={() => setScreen({ name: 'home' })}
          />
        )}
        {screen.name === 'results' && (
          <Results
            result={screen.result}
            onPractice={(strand) => setScreen({ name: 'practice', subject: screen.result.subject, strand })}
            onRetake={() => setScreen({ name: 'test', subject: screen.result.subject, config: configOf(screen.result), attempt: Date.now() })}
            onHome={() => setScreen({ name: 'home' })}
          />
        )}
        {screen.name === 'practice' && (
          <Practice
            key={`${grade}-${screen.subject}-${screen.strand}`}
            grade={grade}
            subject={screen.subject}
            strand={screen.strand}
            onChangeStrand={(strand) => setScreen({ ...screen, strand })}
            onExit={() => setScreen({ name: 'home' })}
          />
        )}
      </main>

      <footer className="site-footer">
        <span>BRIGHTSTEPS <span className="footer-dot">•</span> KEEP LEARNING, KEEP GROWING</span>
        <span>Original practice questions aligned to Virginia SOL skills, with an unofficial MAP Growth–style mode. Not affiliated with FCPS, VDOE, NWEA, or Curriculum Associates. MAP and MAP Growth are trademarks of NWEA.</span>
      </footer>
    </div>
  )
}

export default App

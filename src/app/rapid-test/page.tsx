'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Navbar } from '@/components/Navbar'
import KanaGrid from '@/components/KanaGrid'
import QuizCard from '@/components/QuizCard'
import TypingCard from '@/components/TypingCard'
import { Button } from '@/components/ui/button'
import { Script, RowId, KANA, Kana } from '@/data/kana'
import { makeQuestion } from '@/lib/quiz'

type InputMode = 'multi-choice' | 'typing'
type ConfigStep = 'script' | 'rows' | 'mode'

interface Question {
  kana: Kana
  choices: Kana[]
  script: Script
}

export default function RapidTestPage() {
  const router = useRouter()
  const [configStep, setConfigStep] = useState<ConfigStep>('script')
  const [testing, setTesting] = useState(false)
  const [script, setScript] = useState<Script | 'both'>('hiragana')
  const [selectedRows, setSelectedRows] = useState<RowId[]>([])
  const [mode, setMode] = useState<InputMode>('multi-choice')
  const [question, setQuestion] = useState<Question | null>(null)
  const [score, setScore] = useState({ correct: 0, total: 0 })

  const displayScript: Script = script === 'both' ? 'hiragana' : script

  function buildPool(): Kana[] {
    return selectedRows.length === 0 ? KANA : KANA.filter(k => selectedRows.includes(k.row))
  }

  function handleModeSelect(selectedMode: InputMode) {
    setMode(selectedMode)
    setQuestion(makeQuestion(buildPool(), script))
    setScore({ correct: 0, total: 0 })
    setTesting(true)
  }

  function handleAnswer(correct: boolean) {
    setScore(s => ({ correct: s.correct + (correct ? 1 : 0), total: s.total + 1 }))
    setQuestion(makeQuestion(buildPool(), script))
  }

  function stopTesting() {
    setTesting(false)
    setConfigStep('script')
  }

  const backAction = testing ? stopTesting
    : configStep === 'script' ? () => router.push('/')
    : configStep === 'rows' ? () => setConfigStep('script')
    : () => setConfigStep('rows')

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar onBack={backAction} />
      <main className="flex-1 flex flex-col px-5 sm:px-8 py-6">

        {!testing && configStep === 'script' && (
          <>
            <h2 className="text-xl font-semibold mb-6">Choose script</h2>
            <div className="flex flex-col gap-3">
              {([
                { id: 'hiragana' as const, char: 'あ', label: 'Hiragana', sub: 'ひらがな' },
                { id: 'katakana' as const, char: 'ア', label: 'Katakana', sub: 'カタカナ' },
                { id: 'both' as const, char: 'あア', label: 'Both', sub: 'Mixed practice' },
              ]).map(s => (
                <button
                  key={s.id}
                  onClick={() => { setScript(s.id); setConfigStep('rows') }}
                  className="flex items-center gap-5 px-5 py-4 rounded-2xl border-2 border-border bg-card hover:border-primary/50 hover:bg-primary/5 transition-all duration-200 active:scale-[0.98]"
                >
                  <span className="text-4xl leading-none w-14 text-center">{s.char}</span>
                  <div className="text-left">
                    <div className="font-semibold">{s.label}</div>
                    <div className="text-sm text-muted-foreground">{s.sub}</div>
                  </div>
                </button>
              ))}
            </div>
          </>
        )}

        {!testing && configStep === 'rows' && (
          <>
            <h2 className="text-xl font-semibold mb-1">Filter rows</h2>
            <p className="text-sm text-muted-foreground mb-4">Leave empty to test all</p>
            <div className="overflow-y-auto flex-1">
              <KanaGrid script={displayScript} selected={selectedRows} onChange={setSelectedRows} />
            </div>
            <Button onClick={() => setConfigStep('mode')} className="mt-6 self-center px-12">Next</Button>
          </>
        )}

        {!testing && configStep === 'mode' && (
          <>
            <h2 className="text-xl font-semibold mb-6">Input mode</h2>
            <div className="flex flex-col gap-3">
              {([
                { id: 'multi-choice' as InputMode, label: 'Multi-choice', desc: 'See romaji → pick the kana' },
                { id: 'typing' as InputMode, label: 'Typing', desc: 'See kana → type the romaji' },
              ]).map(m => (
                <button
                  key={m.id}
                  onClick={() => handleModeSelect(m.id)}
                  className="flex flex-col items-start px-5 py-5 rounded-2xl border-2 border-border bg-card hover:border-primary/50 hover:bg-primary/5 transition-all duration-200 active:scale-[0.98]"
                >
                  <span className="font-semibold">{m.label}</span>
                  <span className="text-sm text-muted-foreground mt-0.5">{m.desc}</span>
                </button>
              ))}
            </div>
          </>
        )}

        {testing && question && (
          <div className="flex-1 flex flex-col">
            <div className="flex justify-end mb-10">
              <span className="text-sm text-muted-foreground tabular-nums">{score.correct} / {score.total}</span>
            </div>
            <div className="flex-1 flex flex-col justify-center items-center">
              <div className="w-full max-w-sm">
                {mode === 'multi-choice'
                  ? <QuizCard key={score.total} question={question.kana} choices={question.choices} script={question.script} onAnswer={handleAnswer} />
                  : <TypingCard key={score.total} question={question.kana} script={question.script} onAnswer={handleAnswer} />
                }
              </div>
            </div>
          </div>
        )}

      </main>
    </div>
  )
}

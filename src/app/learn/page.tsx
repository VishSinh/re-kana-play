'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Navbar } from '@/components/Navbar'
import KanaGrid from '@/components/KanaGrid'
import Flashcard from '@/components/Flashcard'
import QuizCard from '@/components/QuizCard'
import { Button } from '@/components/ui/button'
import { Script, RowId, KANA } from '@/data/kana'
import { buildLearnSession, shuffle, SessionItem } from '@/lib/quiz'

type Step = 'script' | 'rows' | 'session' | 'done'

export default function LearnPage() {
  const router = useRouter()
  const [step, setStep] = useState<Step>('script')
  const [script, setScript] = useState<Script>('hiragana')
  const [selectedRows, setSelectedRows] = useState<RowId[]>([])
  const [session, setSession] = useState<SessionItem[]>([])
  const [idx, setIdx] = useState(0)
  const [score, setScore] = useState({ correct: 0, total: 0 })

  function startSession() {
    const chars = shuffle(selectedRows.length === 0 ? KANA : KANA.filter(k => selectedRows.includes(k.row)))
    setSession(buildLearnSession(chars))
    setIdx(0)
    setScore({ correct: 0, total: 0 })
    setStep('session')
  }

  function handleAnswer(correct: boolean) {
    setScore(s => ({ correct: s.correct + (correct ? 1 : 0), total: s.total + 1 }))
    if (idx + 1 >= session.length) setStep('done')
    else setIdx(i => i + 1)
  }

  const backAction = step === 'script' ? () => router.push('/')
    : step === 'rows' ? () => setStep('script')
    : undefined

  const current = session[idx]
  const progress = session.length > 0 ? ((idx + 1) / session.length) * 100 : 0

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar onBack={backAction} />
      <main className="flex-1 flex flex-col px-5 sm:px-8 py-6">

        {step === 'script' && (
          <>
            <h2 className="text-xl font-semibold mb-6">Choose script</h2>
            <div className="flex flex-col gap-3">
              {([
                { id: 'hiragana' as Script, char: 'あ', label: 'Hiragana', sub: 'ひらがな' },
                { id: 'katakana' as Script, char: 'ア', label: 'Katakana', sub: 'カタカナ' },
              ]).map(s => (
                <button
                  key={s.id}
                  onClick={() => { setScript(s.id); setStep('rows') }}
                  className="flex items-center gap-5 px-5 py-4 rounded-2xl border-2 border-border bg-card hover:border-primary/50 hover:bg-primary/5 transition-all duration-200 active:scale-[0.98]"
                >
                  <span className="text-5xl leading-none w-14 text-center">{s.char}</span>
                  <div className="text-left">
                    <div className="font-semibold">{s.label}</div>
                    <div className="text-sm text-muted-foreground">{s.sub}</div>
                  </div>
                </button>
              ))}
            </div>
          </>
        )}

        {step === 'rows' && (
          <>
            <h2 className="text-xl font-semibold mb-1">Select rows</h2>
            <p className="text-sm text-muted-foreground mb-4">Tap to select rows, or leave empty for all</p>
            <div className="overflow-y-auto flex-1">
              <KanaGrid script={script} selected={selectedRows} onChange={setSelectedRows} />
            </div>
            <Button onClick={startSession} className="mt-6 self-center px-12">
              Start session
            </Button>
          </>
        )}

        {step === 'session' && current && (
          <div className="flex-1 flex flex-col">
            <div className="flex justify-between items-center mb-3">
              <span className="text-sm text-muted-foreground">{idx + 1} / {session.length}</span>
              <span className="text-sm text-muted-foreground capitalize">{script}</span>
            </div>
            <div className="w-full h-1 bg-secondary rounded-full mb-10 overflow-hidden">
              <div className="h-full bg-primary rounded-full transition-all duration-300" style={{ width: `${progress}%` }} />
            </div>
            <div className="flex-1 flex flex-col justify-center items-center">
              <div className="w-full max-w-sm">
                {current.kind === 'flashcard'
                  ? <Flashcard key={idx} kana={current.kana} script={script} onContinue={() => setIdx(i => i + 1)} />
                  : <QuizCard key={idx} question={current.kana} choices={current.choices} script={script} onAnswer={handleAnswer} />
                }
              </div>
            </div>
          </div>
        )}

        {step === 'done' && (
          <div className="flex-1 flex flex-col items-center justify-center gap-8">
            <div className="text-center space-y-2">
              <h2 className="text-3xl font-bold">Done</h2>
              <p className="text-muted-foreground">{score.correct} / {score.total} correct</p>
              <p className="text-4xl font-bold text-primary">
                {Math.round((score.correct / score.total) * 100)}%
              </p>
            </div>
            <div className="flex gap-3">
              <Button variant="outline" onClick={() => router.push('/')}>Home</Button>
              <Button onClick={() => { setSelectedRows([]); setStep('script') }} className="px-8">New session</Button>
            </div>
          </div>
        )}

      </main>
    </div>
  )
}

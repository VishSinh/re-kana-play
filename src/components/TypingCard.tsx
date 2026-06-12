'use client'

import { useState, useRef, useEffect } from 'react'
import { Kana, Script } from '@/data/kana'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'

interface Props {
  question: Kana
  script: Script
  onAnswer: (correct: boolean) => void
}

export default function TypingCard({ question, script, onAnswer }: Props) {
  const [value, setValue] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [correct, setCorrect] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const char = script === 'hiragana' ? question.hiragana : question.katakana

  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  function submit() {
    if (submitted || !value.trim()) return
    const isCorrect = value.trim().toLowerCase() === question.romaji
    setCorrect(isCorrect)
    setSubmitted(true)
    if (isCorrect) {
      setTimeout(() => onAnswer(true), 700)
    }
  }

  return (
    <div className="flex flex-col items-center gap-6 w-full">
      <Card className="w-56 h-56 sm:w-64 sm:h-64 flex items-center justify-center">
        <CardContent className="p-0">
          <span className="text-8xl sm:text-9xl leading-none">{char}</span>
        </CardContent>
      </Card>

      <div className="w-full space-y-3">
        <input
          ref={inputRef}
          value={value}
          onChange={e => setValue(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && submit()}
          disabled={submitted}
          placeholder="type romaji…"
          className={`w-full px-4 py-3 text-center text-xl rounded-xl border-2 bg-card outline-none transition-colors ${
            submitted
              ? correct
                ? 'border-green-500 bg-green-500/10 text-green-400'
                : 'border-destructive bg-destructive/20 text-destructive'
              : 'border-border focus:border-primary'
          }`}
        />

        {submitted && !correct && (
          <div className="rounded-xl border-2 border-destructive/60 bg-destructive/15 px-5 py-4 text-center animate-in fade-in duration-150">
            <p className="text-destructive font-semibold mb-1">Incorrect</p>
            <p className="text-muted-foreground text-sm">
              Answer: <span className="text-foreground font-bold text-lg">{question.romaji}</span>
            </p>
          </div>
        )}

        {submitted && !correct && (
          <Button onClick={() => onAnswer(false)} className="w-full">
            Next →
          </Button>
        )}

        {!submitted && (
          <Button onClick={submit} disabled={!value.trim()} className="w-full">
            Check
          </Button>
        )}
      </div>
    </div>
  )
}

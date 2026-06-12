'use client'

import { useState } from 'react'
import { Kana, Script } from '@/data/kana'
import { Button } from '@/components/ui/button'

interface Props {
  question: Kana
  choices: Kana[]
  script: Script
  onAnswer: (correct: boolean) => void
}

export default function QuizCard({ question, choices, script, onAnswer }: Props) {
  const [selected, setSelected] = useState<string | null>(null)
  const isCorrect = selected === question.romaji

  function handleSelect(romaji: string) {
    if (selected) return
    setSelected(romaji)
    if (romaji === question.romaji) {
      setTimeout(() => onAnswer(true), 900)
    }
    // wrong: wait for Next button
  }

  function buttonClass(kana: Kana) {
    const base = 'w-full rounded-xl border-2 transition-all duration-150 flex flex-col items-center justify-center py-4 gap-1.5'
    if (!selected) return `${base} border-border bg-card hover:border-primary/50 hover:bg-primary/5 active:scale-95 cursor-pointer`
    if (kana.romaji === question.romaji) return `${base} border-green-500 bg-green-500/10 cursor-default`
    if (kana.romaji === selected) return `${base} border-destructive bg-destructive/15 cursor-default`
    return `${base} border-border bg-card opacity-30 cursor-default`
  }

  function kanaColor(kana: Kana) {
    if (!selected) return ''
    if (kana.romaji === question.romaji) return 'text-green-400'
    if (kana.romaji === selected) return 'text-destructive'
    return 'text-foreground/30'
  }

  function romajiColor(kana: Kana) {
    if (kana.romaji === question.romaji) return 'text-green-400'
    if (kana.romaji === selected) return 'text-destructive'
    return 'text-muted-foreground/40'
  }

  return (
    <div className="flex flex-col items-center gap-8 w-full">
      <div className="w-full rounded-2xl border-2 border-border bg-card px-8 py-5 text-center">
        <p className="text-xs text-muted-foreground mb-2">Which kana is this?</p>
        <p className="text-5xl sm:text-6xl font-bold">{question.romaji}</p>
      </div>

      <div className="grid grid-cols-2 gap-3 w-full">
        {choices.map(kana => (
          <button key={kana.romaji} onClick={() => handleSelect(kana.romaji)} className={buttonClass(kana)}>
            <span className={`text-5xl sm:text-6xl leading-none transition-colors ${kanaColor(kana)}`}>
              {script === 'hiragana' ? kana.hiragana : kana.katakana}
            </span>
            {selected && (
              <span className={`text-sm font-medium animate-in fade-in duration-200 ${romajiColor(kana)}`}>
                {kana.romaji}
              </span>
            )}
          </button>
        ))}
      </div>

      {selected && !isCorrect && (
        <Button onClick={() => onAnswer(false)} className="self-center px-12 animate-in fade-in duration-200">
          Next →
        </Button>
      )}
    </div>
  )
}

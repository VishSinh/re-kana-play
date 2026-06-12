'use client'

import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { Kana, Script } from '@/data/kana'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'

interface Props {
  kana: Kana
  script: Script
  onContinue: () => void
}

export default function Flashcard({ kana, script, onContinue }: Props) {
  const [flipped, setFlipped] = useState(false)
  const char = script === 'hiragana' ? kana.hiragana : kana.katakana

  return (
    <div className="flex flex-col items-center gap-8">
      <Card
        onClick={() => !flipped && setFlipped(true)}
        className={`w-56 h-56 sm:w-64 sm:h-64 flex items-center justify-center transition-all duration-200 ${
          flipped
            ? 'border-primary/40 bg-primary/5 cursor-default'
            : 'hover:border-primary/40 hover:bg-primary/5 active:scale-95 cursor-pointer'
        }`}
      >
        <CardContent className="flex flex-col items-center justify-center p-0 gap-3">
          <span className="text-8xl sm:text-9xl leading-none">{char}</span>
          {flipped && (
            <span className="text-4xl text-primary font-bold animate-in fade-in duration-200">
              {kana.romaji}
            </span>
          )}
        </CardContent>
      </Card>

      {!flipped
        ? <p className="text-sm text-muted-foreground">Tap card to reveal</p>
        : (
          <Button onClick={onContinue} size="icon" variant="ghost" className="rounded-full h-11 w-11">
            <ArrowRight className="h-5 w-5" />
          </Button>
        )
      }
    </div>
  )
}

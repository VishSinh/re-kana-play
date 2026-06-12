'use client'

import { ROWS, KANA, Script, RowId } from '@/data/kana'

interface Props {
  script: Script
  selected: RowId[]
  onChange: (rows: RowId[]) => void
}

export default function KanaGrid({ script, selected, onChange }: Props) {
  function toggle(id: RowId) {
    onChange(selected.includes(id) ? selected.filter(r => r !== id) : [...selected, id])
  }

  return (
    <div className="space-y-2">
      {ROWS.map(row => {
        const chars = KANA.filter(k => k.row === row.id)
        const active = selected.includes(row.id)
        return (
          <button
            key={row.id}
            onClick={() => toggle(row.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl border-2 text-left transition-all duration-150 active:scale-[0.98] ${
              active
                ? 'border-primary bg-primary/10'
                : 'border-border bg-card hover:border-primary/40 hover:bg-primary/5'
            }`}
          >
            <span className={`text-xs font-semibold w-12 shrink-0 ${active ? 'text-primary' : 'text-muted-foreground'}`}>
              {row.label}
            </span>
            <span className="text-base tracking-widest text-foreground/80">
              {chars.map(k => script === 'hiragana' ? k.hiragana : k.katakana).join('  ')}
            </span>
          </button>
        )
      })}
    </div>
  )
}

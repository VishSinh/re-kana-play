import { Kana, KANA, Script } from '@/data/kana'

export function shuffle<T>(arr: T[]): T[] {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

export function pickRandom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)]
}

export function buildChoices(correct: Kana, count = 4): Kana[] {
  const distractors = shuffle(KANA.filter(k => k.romaji !== correct.romaji)).slice(0, count - 1)
  return shuffle([correct, ...distractors])
}

export type SessionItem =
  | { kind: 'flashcard'; kana: Kana }
  | { kind: 'quiz'; kana: Kana; choices: Kana[] }

export function buildLearnSession(chars: Kana[]): SessionItem[] {
  const items: SessionItem[] = []
  for (let i = 0; i < chars.length; i++) {
    const kana = chars[i]
    items.push({ kind: 'flashcard', kana })
    items.push({ kind: 'quiz', kana, choices: buildChoices(kana) })
    // after the first char, add up to 2 review quizzes from previously seen chars
    if (i > 0) {
      const reviews = shuffle(chars.slice(0, i)).slice(0, Math.min(i, 2))
      for (const r of reviews) {
        items.push({ kind: 'quiz', kana: r, choices: buildChoices(r) })
      }
    }
  }
  return items
}

export function makeQuestion(pool: Kana[], scriptChoice: Script | 'both'): { kana: Kana; choices: Kana[]; script: Script } {
  const script: Script = scriptChoice === 'both'
    ? (Math.random() < 0.5 ? 'hiragana' : 'katakana')
    : scriptChoice
  const kana = pickRandom(pool)
  return { kana, choices: buildChoices(kana), script }
}

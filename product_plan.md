# ~~Kana Play~~ Re-Kana Play — Product Plan

## Goal
Web app to learn and practice Hiragana and Katakana. Hosted free on Vercel.

---

## Modes

### 1. Learn
Select script → select rows → mixed flashcard + quiz session

**Flow per character:**
- Flashcard: show kana → tap to flip → reveals romaji
- Immediately followed by multi-choice quiz on that character
- Each new character adds to the quiz pool (accumulating recall)

### 2. Rapid Test
Select script + rows + input mode → infinite random questions, no end state

**Input modes:**
- Multi-choice: romaji shown, pick correct kana
- Typing: kana shown, type romaji

---

## Configuration Options

| Option | Values |
|---|---|
| Script | Hiragana / Katakana / Both (Rapid Test only) |
| Rows | Vowels, K, S, T, N, H, M, Y, R, W, N (tap to select) |
| Input mode | Multi-choice / Typing (Rapid Test only) |

---

## Scope

**In v1:**
- 46 base hiragana + 46 base katakana
- No backend
- No user accounts, no progress tracking, no persistence

**Out of v1:**
- Dakuten / handakuten (が、ば etc)
- Combo kana (きゃ、しゅ etc)
- Audio
- Mnemonics
- Spaced repetition

---

## Tech Stack
- ~~React + Vite (static, no SSR needed)~~ Next.js 16 + App Router (src/ dir, TypeScript)
- Tailwind CSS
- Vercel (free tier)

## Project Structure
```
src/
  app/
    layout.tsx
    page.tsx              # home — mode selection
    learn/page.tsx
    rapid-test/page.tsx
  components/
    Flashcard.tsx
    QuizCard.tsx
    KanaGrid.tsx
  data/
    kana.ts
  lib/
    quiz.ts
```

---

## Rules for This Document
- Never delete anything from this plan.
- To change something: ~~strikethrough the old text~~ and add the new text inline.
- Goal: the document shows how the product evolved over time.

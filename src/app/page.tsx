import Link from 'next/link'
import { Card, CardContent } from '@/components/ui/card'
import { ThemeToggle } from '@/components/ThemeToggle'

export default function Home() {
  return (
    <main className="relative min-h-screen flex flex-col items-center justify-center px-5 sm:px-8 gap-10">
      <div className="absolute top-3 right-3">
        <ThemeToggle />
      </div>

      <div className="text-center space-y-2">
        <p className="text-6xl">仮名</p>
        <h1 className="text-3xl font-bold tracking-tight">Re-Kana Play</h1>
        <p className="text-sm text-muted-foreground">Learn Hiragana & Katakana</p>
      </div>

      <div className="flex flex-col gap-4 w-full max-w-sm">
        <Link href="/learn">
          <Card className="border-primary/30 bg-primary/5 hover:bg-primary/10 hover:border-primary/60 transition-all duration-200 cursor-pointer active:scale-[0.98]">
            <CardContent className="flex flex-col items-center py-8 gap-1">
              <span className="text-2xl font-semibold text-primary">Learn</span>
              <span className="text-sm text-muted-foreground">Flashcards + quiz by row</span>
            </CardContent>
          </Card>
        </Link>
        <Link href="/rapid-test">
          <Card className="hover:border-primary/30 hover:bg-primary/5 transition-all duration-200 cursor-pointer active:scale-[0.98]">
            <CardContent className="flex flex-col items-center py-8 gap-1">
              <span className="text-2xl font-semibold">Rapid Test</span>
              <span className="text-sm text-muted-foreground">Infinite random practice</span>
            </CardContent>
          </Card>
        </Link>
      </div>
    </main>
  )
}

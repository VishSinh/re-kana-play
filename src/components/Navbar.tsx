'use client'

import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ThemeToggle } from '@/components/ThemeToggle'

interface NavbarProps {
  onBack?: () => void
}

export function Navbar({ onBack }: NavbarProps) {
  return (
    <nav className="flex items-center justify-between px-3 sm:px-5 h-14 border-b border-border/50 shrink-0">
      <div className="w-9">
        {onBack && (
          <Button variant="ghost" size="icon" onClick={onBack} className="rounded-full">
            <ArrowLeft className="h-5 w-5" />
          </Button>
        )}
      </div>
      <Link href="/" className="text-xl font-semibold tracking-wide hover:text-primary transition-colors">
        仮名
      </Link>
      <ThemeToggle />
    </nav>
  )
}

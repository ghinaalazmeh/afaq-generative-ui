'use client'

import { Moon, Sun } from 'lucide-react'
import { useEffect, useState } from 'react'

import { Button } from '@/components/ui/button'

export function ThemeToggle() {
  const [dark, setDark] = useState(false)

  useEffect(() => {
    const isDark = document.documentElement.classList.contains('dark')
    setDark(isDark)
  }, [])

  function toggleTheme() {
    const next = !dark
    document.documentElement.classList.toggle('dark', next)
    document.documentElement.classList.toggle('light', !next)
    setDark(next)
  }

  return (
    <Button variant="ghost" size="icon" onClick={toggleTheme} aria-label={dark ? 'Use light mode' : 'Use dark mode'}>
      {dark ? <Sun /> : <Moon />}
      <span className="sr-only">{dark ? 'Use light mode' : 'Use dark mode'}</span>
    </Button>
  )
}

export function ThemeInitializer() {
  return null
}

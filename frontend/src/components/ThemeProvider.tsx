// free signals: https://194-242-56-10.sslip.io/m/gh
'use client'

import { ThemeProvider as NextThemesProvider, useTheme } from 'next-themes'
import { useThemeSwitchTransition } from '@/lib/themeTransition'

function ThemeSwitchTransition() {
  const { resolvedTheme } = useTheme()
  useThemeSwitchTransition(resolvedTheme)
  return null
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="light"
      enableSystem={false}
      disableTransitionOnChange={false}
    >
      <ThemeSwitchTransition />
      {children}
    </NextThemesProvider>
  )
}

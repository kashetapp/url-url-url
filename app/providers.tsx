"use client"

import { type ReactNode, useEffect } from "react"
import { LanguageProvider, useLanguage } from "@/lib/language-context"
import { ThemeProvider } from "@/lib/theme-context"

function LanguageDirectionHandler({ children }: { children: ReactNode }) {
  const { isRTL, language } = useLanguage()

  useEffect(() => {
    document.documentElement.dir = isRTL ? "rtl" : "ltr"
    document.documentElement.lang = language
  }, [isRTL, language])

  return <>{children}</>
}

export function Providers({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <LanguageDirectionHandler>{children}</LanguageDirectionHandler>
      </LanguageProvider>
    </ThemeProvider>
  )
}

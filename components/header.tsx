"use client"

import { useLanguage } from "@/lib/language-context"
import { useTheme } from "@/lib/theme-context"
import { Button } from "@/components/ui/button"
import { Link2, Moon, Sun, Languages } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

interface HeaderProps {
  onReset?: () => void
}

export function Header({ onReset }: HeaderProps) {
  const { language, setLanguage, t, isRTL } = useLanguage()
  const { theme, toggleTheme } = useTheme()

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <button
          onClick={onReset}
          className={`flex items-center gap-3 transition-opacity hover:opacity-80 ${isRTL ? "flex-row-reverse" : ""}`}
          aria-label="Reset app"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <Link2 className="h-5 w-5" />
          </div>
          <h1 className="text-xl font-bold tracking-tight">{t("app.title")}</h1>
        </button>

        <div className={`flex items-center gap-2 ${isRTL ? "flex-row-reverse" : ""}`}>
          {/* Language Switcher */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="rounded-xl">
                <Languages className="h-5 w-5" />
                <span className="sr-only">Switch language</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align={isRTL ? "start" : "end"} className="min-w-[120px]">
              <DropdownMenuItem
                onClick={() => setLanguage("ar")}
                className={`justify-center ${language === "ar" ? "bg-accent" : ""}`}
              >
                <span className="font-arabic">العربية</span>
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => setLanguage("en")}
                className={`justify-center ${language === "en" ? "bg-accent" : ""}`}
              >
                English
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Theme Toggle */}
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            className="rounded-xl"
          >
            {theme === "dark" ? (
              <Sun className="h-5 w-5" />
            ) : (
              <Moon className="h-5 w-5" />
            )}
            <span className="sr-only">Toggle theme</span>
          </Button>
        </div>
      </div>
    </header>
  )
}

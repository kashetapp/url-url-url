"use client"

import { useLanguage } from "@/lib/language-context"
import { Link2 } from "lucide-react"
import { cn } from "@/lib/utils"

export function Footer() {
  const { t, isRTL } = useLanguage()

  return (
    <footer className="mt-auto border-t border-border bg-card/50">
      <div className="container mx-auto px-4 py-8">
        <div className={cn("flex flex-col items-center gap-4 sm:flex-row sm:justify-between", isRTL && "sm:flex-row-reverse")}>
          <div className={cn("flex items-center gap-3", isRTL && "flex-row-reverse")}>
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Link2 className="h-4 w-4" />
            </div>
            <span className="text-sm font-medium">{t("app.title")}</span>
          </div>
          <p className="text-sm text-muted-foreground">
            {t("footer.made")}
          </p>
        </div>
      </div>
    </footer>
  )
}

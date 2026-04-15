"use client"

import { useState } from "react"
import { useLanguage } from "@/lib/language-context"
import { Button } from "@/components/ui/button"
import { Check, Copy, ExternalLink } from "lucide-react"
import { cn } from "@/lib/utils"

interface ShortenedUrl {
  original: string
  shortened: string
  service: string
  timestamp: number
}

interface ShortenedResultProps {
  result: ShortenedUrl
  compact?: boolean
}

export function ShortenedResult({ result, compact = false }: ShortenedResultProps) {
  const { t, isRTL } = useLanguage()
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(result.shortened)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error("Failed to copy:", err)
    }
  }

  if (compact) {
    return (
      <div
        className={cn(
          "flex items-center justify-between gap-4 rounded-xl border border-border bg-card/50 p-3 transition-colors hover:bg-card",
          isRTL && "flex-row-reverse"
        )}
      >
        <div className={cn("flex-1 min-w-0", isRTL && "text-right")}>
          <a
            href={result.shortened}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-primary hover:underline truncate block"
          >
            {result.shortened}
          </a>
          <p className="text-xs text-muted-foreground truncate">{result.original}</p>
        </div>
        <div className={cn("flex items-center gap-2", isRTL && "flex-row-reverse")}>
          <span className="text-xs text-muted-foreground hidden sm:block">{result.service}</span>
          <Button
            variant="ghost"
            size="icon"
            onClick={handleCopy}
            className="h-8 w-8 rounded-lg"
          >
            {copied ? (
              <Check className="h-4 w-4 text-green-500" />
            ) : (
              <Copy className="h-4 w-4" />
            )}
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="w-full overflow-hidden rounded-2xl border-2 border-primary/30 bg-card shadow-lg shadow-primary/10">
      <div className="bg-primary/5 px-6 py-4">
        <h3 className={cn("text-sm font-medium text-primary", isRTL && "text-right")}>
          {t("result.title")}
        </h3>
      </div>
      <div className="p-6 space-y-4">
        {/* Original URL */}
        <div className={cn("space-y-1", isRTL && "text-right")}>
          <p className="text-xs text-muted-foreground">{t("result.original")}</p>
          <p className="text-sm text-foreground/80 truncate">{result.original}</p>
        </div>

        {/* Shortened URL */}
        <div className="space-y-3">
          <p className={cn("text-xs text-muted-foreground", isRTL && "text-right")}>
            {t("result.shortened")}
          </p>
          <div
            className={cn(
              "flex flex-col gap-3 sm:flex-row sm:items-center",
              isRTL && "sm:flex-row-reverse"
            )}
          >
            <div className="flex-1 rounded-xl bg-background border border-border p-4">
              <a
                href={result.shortened}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  "text-lg font-semibold text-primary hover:underline break-all flex items-center gap-2",
                  isRTL && "flex-row-reverse justify-end"
                )}
              >
                {result.shortened}
                <ExternalLink className="h-4 w-4 flex-shrink-0" />
              </a>
            </div>
            <Button
              onClick={handleCopy}
              className={cn(
                "h-14 px-6 rounded-xl font-semibold transition-all",
                copied && "bg-green-500 hover:bg-green-600",
                isRTL && "flex-row-reverse"
              )}
            >
              {copied ? (
                <>
                  <Check className={cn("h-5 w-5", isRTL ? "ml-2" : "mr-2")} />
                  {t("button.copied")}
                </>
              ) : (
                <>
                  <Copy className={cn("h-5 w-5", isRTL ? "ml-2" : "mr-2")} />
                  {t("button.copy")}
                </>
              )}
            </Button>
          </div>
        </div>

        {/* Service Badge */}
        <div className={cn("flex", isRTL ? "justify-end" : "justify-start")}>
          <span className="inline-flex items-center rounded-full bg-accent px-3 py-1 text-xs font-medium text-accent-foreground">
            {result.service}
          </span>
        </div>
      </div>
    </div>
  )
}

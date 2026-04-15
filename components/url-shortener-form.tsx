"use client"

import { useState } from "react"
import { useLanguage } from "@/lib/language-context"
import { urlServices, isValidUrl } from "@/lib/url-services"
import { ShortenedResult } from "@/components/shortened-result"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Scissors, AlertCircle, Loader2 } from "lucide-react"

interface ShortenedUrl {
  original: string
  shortened: string
  service: string
  timestamp: number
}

export function UrlShortenerForm() {
  const { t, isRTL } = useLanguage()
  const [url, setUrl] = useState("")
  const [currentServiceIndex, setCurrentServiceIndex] = useState(0)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const [result, setResult] = useState<ShortenedUrl | null>(null)
  const [history, setHistory] = useState<ShortenedUrl[]>([])

  const validateUrl = (inputUrl: string): { valid: boolean; errorKey?: string } => {
    if (!inputUrl.trim()) {
      return { valid: false, errorKey: "error.empty" }
    }

    let urlToCheck = inputUrl.trim()
    if (!urlToCheck.startsWith("http://") && !urlToCheck.startsWith("https://")) {
      urlToCheck = "https://" + urlToCheck
    }

    if (!isValidUrl(urlToCheck)) {
      return { valid: false, errorKey: "error.invalid" }
    }

    return { valid: true }
  }

  const handleUrlChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newUrl = e.target.value
    setUrl(newUrl)
    
    // Clear error when user starts typing again after an error
    if (error && newUrl.trim()) {
      const validation = validateUrl(newUrl)
      if (validation.valid) {
        setError("")
      }
    }
  }

  const handleShorten = async () => {
    setError("")
    setResult(null)

    const validation = validateUrl(url)
    if (!validation.valid) {
      setError(t(validation.errorKey!))
      return
    }

    let urlToShorten = url.trim()
    if (!urlToShorten.startsWith("http://") && !urlToShorten.startsWith("https://")) {
      urlToShorten = "https://" + urlToShorten
    }

    setIsLoading(true)

    // Try services in order until one works
    let shortened = ""
    let usedService = urlServices[currentServiceIndex]
    let serviceIndex = currentServiceIndex

    for (let i = 0; i < urlServices.length; i++) {
      const idx = (currentServiceIndex + i) % urlServices.length
      const service = urlServices[idx]
      try {
        shortened = await service.shorten(urlToShorten)
        usedService = service
        serviceIndex = (idx + 1) % urlServices.length
        break
      } catch {
        continue
      }
    }

    if (!shortened) {
      setError(t("error.failed"))
      setIsLoading(false)
      return
    }

    const newResult: ShortenedUrl = {
      original: urlToShorten,
      shortened: shortened.trim(),
      service: usedService.name,
      timestamp: Date.now(),
    }
    setResult(newResult)
    setHistory((prev) => [newResult, ...prev.slice(0, 9)])
    setCurrentServiceIndex(serviceIndex)
    setUrl("")
    setIsLoading(false)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !isLoading) {
      handleShorten()
    }
  }

  return (
    <div className="w-full space-y-8">
      {/* Input Section */}
      <div className="space-y-4">
        <div className={`flex flex-col gap-3 sm:flex-row ${isRTL ? "sm:flex-row-reverse" : ""}`}>
          <div className="relative flex-1">
            <Input
              type="url"
              value={url}
              onChange={handleUrlChange}
              onKeyDown={handleKeyDown}
              placeholder={t("input.placeholder")}
              className={`h-14 rounded-xl border-2 bg-card px-5 text-base transition-all focus:border-primary focus:ring-2 focus:ring-primary/20 ${
                isRTL ? "text-right pr-5 pl-12" : "text-left pl-5 pr-12"
              } ${error ? "border-destructive" : ""}`}
              dir={isRTL ? "rtl" : "ltr"}
            />
            <div className={`absolute top-1/2 -translate-y-1/2 text-muted-foreground ${isRTL ? "left-4" : "right-4"}`}>
              <Scissors className="h-5 w-5" />
            </div>
          </div>
          <Button
            onClick={handleShorten}
            disabled={isLoading}
            className={`h-14 rounded-xl px-8 text-base font-semibold transition-all hover:scale-[1.02] active:scale-[0.98] ${
              isRTL ? "flex-row-reverse" : ""
            }`}
          >
            {isLoading ? (
              <>
                <Loader2 className={`h-5 w-5 animate-spin ${isRTL ? "ml-2" : "mr-2"}`} />
                {t("button.loading")}
              </>
            ) : (
              <>
                <Scissors className={`h-5 w-5 ${isRTL ? "ml-2" : "mr-2"}`} />
                {t("button.shorten")}
              </>
            )}
          </Button>
        </div>

        {/* Error Message */}
        {error && (
          <div className={`flex items-center gap-2 text-destructive ${isRTL ? "flex-row-reverse text-right" : ""}`}>
            <AlertCircle className="h-4 w-4" />
            <span className="text-sm">{error}</span>
          </div>
        )}
      </div>



      {/* Result */}
      {result && <ShortenedResult result={result} />}

      {/* History */}
      {history.length > 0 && (
        <div className="space-y-4">
          <div className={`flex items-center justify-between ${isRTL ? "flex-row-reverse" : ""}`}>
            <h3 className="text-sm font-medium text-muted-foreground">{t("history.title")}</h3>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setHistory([])}
              className="text-xs text-muted-foreground hover:text-foreground"
            >
              {t("history.clear")}
            </Button>
          </div>
          <div className="space-y-2">
            {history.slice(0, 5).map((item, index) => (
              <ShortenedResult key={item.timestamp + index} result={item} compact />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

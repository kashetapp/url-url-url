"use client"

import { useState, useEffect } from "react"
import { useLanguage } from "@/lib/language-context"
import { Button } from "@/components/ui/button"
import { Check, Copy, ExternalLink, Share2, Download } from "lucide-react"
import { cn } from "@/lib/utils"
import QRCode from "qrcode"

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
  const [qrCodeUrl, setQrCodeUrl] = useState<string>("")

  useEffect(() => {
    // Generate QR code immediately when result is available
    const generateQR = async () => {
      try {
        const url = await QRCode.toDataURL(result.shortened, {
          width: 200,
          margin: 2,
          color: {
            dark: "#0d9488",
            light: "#ffffff",
          },
        })
        setQrCodeUrl(url)
      } catch (err) {
        console.error("Failed to generate QR code:", err)
      }
    }
    generateQR()
  }, [result.shortened])

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(result.shortened)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error("Failed to copy:", err)
    }
  }

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: t("result.title"),
          text: result.original,
          url: result.shortened,
        })
      } catch (err) {
        // User cancelled or share failed, fallback to copy
        handleCopy()
      }
    } else {
      // Fallback for browsers that don't support Web Share API
      handleCopy()
    }
  }

  const handleDownloadQR = () => {
    if (qrCodeUrl) {
      const link = document.createElement("a")
      link.download = `qrcode-${Date.now()}.png`
      link.href = qrCodeUrl
      link.click()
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
          <Button
            variant="ghost"
            size="icon"
            onClick={handleShare}
            className="h-8 w-8 rounded-lg"
          >
            <Share2 className="h-4 w-4" />
          </Button>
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
      <div className="p-6 space-y-6">
        {/* QR Code and URL Section */}
        <div className={cn("flex flex-col sm:flex-row gap-6", isRTL && "sm:flex-row-reverse")}>
          {/* QR Code */}
          {qrCodeUrl && (
            <div className="flex flex-col items-center gap-3">
              <div className="rounded-xl border-2 border-primary/20 bg-white p-3 shadow-md">
                <img
                  src={qrCodeUrl}
                  alt="QR Code"
                  className="w-32 h-32 sm:w-40 sm:h-40"
                />
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={handleDownloadQR}
                className={cn("text-xs", isRTL && "flex-row-reverse")}
              >
                <Download className={cn("h-3 w-3", isRTL ? "ml-1" : "mr-1")} />
                {t("button.downloadQR")}
              </Button>
            </div>
          )}

          {/* URL Info */}
          <div className="flex-1 space-y-4">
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
              <div className="rounded-xl bg-background border border-border p-4">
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
            </div>

            {/* Action Buttons */}
            <div className={cn("flex flex-wrap gap-3", isRTL && "flex-row-reverse")}>
              <Button
                onClick={handleCopy}
                className={cn(
                  "flex-1 sm:flex-none h-12 px-6 rounded-xl font-semibold transition-all",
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
              <Button
                variant="outline"
                onClick={handleShare}
                className={cn(
                  "flex-1 sm:flex-none h-12 px-6 rounded-xl font-semibold",
                  isRTL && "flex-row-reverse"
                )}
              >
                <Share2 className={cn("h-5 w-5", isRTL ? "ml-2" : "mr-2")} />
                {t("button.share")}
              </Button>
            </div>
          </div>
        </div>

        {/* Service Badge */}
        <div className={cn("flex pt-2 border-t border-border", isRTL ? "justify-end" : "justify-start")}>
          <span className="inline-flex items-center rounded-full bg-accent px-3 py-1 text-xs font-medium text-accent-foreground">
            {result.service}
          </span>
        </div>
      </div>
    </div>
  )
}

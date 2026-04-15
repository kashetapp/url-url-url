"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { UrlShortenerForm } from "@/components/url-shortener-form"
import { FeaturesSection } from "@/components/features-section"
import { Footer } from "@/components/footer"
import { useLanguage } from "@/lib/language-context"
import { cn } from "@/lib/utils"

export default function Home() {
  const { t, isRTL } = useLanguage()
  const [resetKey, setResetKey] = useState(0)

  const handleReset = () => {
    setResetKey((prev) => prev + 1)
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Header onReset={handleReset} />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden">
          {/* Background Pattern */}
          <div className="absolute inset-0 -z-10">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent" />
            <div className="absolute top-0 left-1/4 h-72 w-72 rounded-full bg-primary/5 blur-3xl" />
            <div className="absolute bottom-0 right-1/4 h-96 w-96 rounded-full bg-accent/5 blur-3xl" />
          </div>

          <div className="container mx-auto px-4 py-16 lg:py-24">
            <div className="mx-auto max-w-4xl">
              {/* Title & Subtitle */}
              <div className={cn("mb-12 text-center", isRTL && "font-arabic")}>
                <h1 className="text-balance mb-4 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
                  <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
                    {t("app.title")}
                  </span>
                </h1>
                <p className="text-pretty mx-auto max-w-2xl text-lg text-muted-foreground sm:text-xl">
                  {t("app.subtitle")}
                </p>
              </div>

              {/* Main Form Card */}
              <div className="rounded-3xl border border-border bg-card/80 p-6 shadow-2xl shadow-primary/5 backdrop-blur-sm sm:p-8 lg:p-10">
                <UrlShortenerForm key={resetKey} />
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="border-t border-border bg-muted/30">
          <div className="container mx-auto px-4">
            <FeaturesSection />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}

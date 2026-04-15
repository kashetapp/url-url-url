"use client"

import { useLanguage } from "@/lib/language-context"
import { Zap, Shield, Layers, Gift } from "lucide-react"
import { cn } from "@/lib/utils"

const features = [
  {
    icon: Zap,
    titleKey: "features.fast",
    descKey: "features.fast.desc",
    color: "text-amber-500",
    bg: "bg-amber-500/10",
  },
  {
    icon: Shield,
    titleKey: "features.secure",
    descKey: "features.secure.desc",
    color: "text-emerald-500",
    bg: "bg-emerald-500/10",
  },
  {
    icon: Layers,
    titleKey: "features.multiple",
    descKey: "features.multiple.desc",
    color: "text-blue-500",
    bg: "bg-blue-500/10",
  },
  {
    icon: Gift,
    titleKey: "features.free",
    descKey: "features.free.desc",
    color: "text-pink-500",
    bg: "bg-pink-500/10",
  },
]

export function FeaturesSection() {
  const { t, isRTL } = useLanguage()

  return (
    <section className="w-full py-12">
      <h2 className={cn("mb-8 text-2xl font-bold", isRTL && "text-right")}>
        {t("features.title")}
      </h2>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {features.map((feature, index) => (
          <div
            key={index}
            className={cn(
              "group rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5",
              isRTL && "text-right"
            )}
          >
            <div
              className={cn(
                "mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl transition-transform group-hover:scale-110",
                feature.bg
              )}
            >
              <feature.icon className={cn("h-6 w-6", feature.color)} />
            </div>
            <h3 className="mb-2 text-lg font-semibold">{t(feature.titleKey)}</h3>
            <p className="text-sm text-muted-foreground">{t(feature.descKey)}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

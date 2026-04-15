"use client"

import { useLanguage } from "@/lib/language-context"
import { urlServices, type UrlService } from "@/lib/url-services"
import { cn } from "@/lib/utils"

interface ServiceSelectorProps {
  selectedService: UrlService
  onSelect: (service: UrlService) => void
}

export function ServiceSelector({ selectedService, onSelect }: ServiceSelectorProps) {
  const { t, isRTL } = useLanguage()

  return (
    <div className="w-full">
      <h3 className={`mb-4 text-sm font-medium text-muted-foreground ${isRTL ? "text-right" : "text-left"}`}>
        {t("services.title")}
      </h3>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {urlServices.map((service) => (
          <button
            key={service.id}
            onClick={() => onSelect(service)}
            className={cn(
              "group relative flex flex-col items-center justify-center gap-2 rounded-xl border-2 p-4 transition-all duration-200",
              selectedService.id === service.id
                ? "border-primary bg-primary/10 shadow-lg shadow-primary/20"
                : "border-border bg-card hover:border-primary/50 hover:bg-accent/50"
            )}
          >
            <span className="text-2xl">{service.icon}</span>
            <span className="text-sm font-medium">{service.name}</span>
            {selectedService.id === service.id && (
              <div className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary">
                <svg
                  className="h-3 w-3 text-primary-foreground"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={3}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </div>
            )}
          </button>
        ))}
      </div>
    </div>
  )
}

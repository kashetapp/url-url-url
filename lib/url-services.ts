export interface UrlService {
  id: string
  name: string
  color: string
  icon: string
  shorten: (url: string) => Promise<string>
}

export const urlServices: UrlService[] = [
  // Direct redirect services (no ads, no interstitial pages) - prioritized first
  {
    id: "isgd",
    name: "is.gd",
    color: "from-blue-500 to-indigo-600",
    icon: "⚡",
    shorten: async (url: string) => {
      const response = await fetch(
        `https://is.gd/create.php?format=simple&url=${encodeURIComponent(url)}`
      )
      if (!response.ok) throw new Error("is.gd failed")
      return response.text()
    },
  },
  {
    id: "vgd",
    name: "v.gd",
    color: "from-cyan-500 to-blue-600",
    icon: "🌐",
    shorten: async (url: string) => {
      const response = await fetch(
        `https://v.gd/create.php?format=simple&url=${encodeURIComponent(url)}`
      )
      if (!response.ok) throw new Error("v.gd failed")
      return response.text()
    },
  },
  {
    id: "dagd",
    name: "da.gd",
    color: "from-pink-500 to-rose-600",
    icon: "✨",
    shorten: async (url: string) => {
      const response = await fetch(
        `https://da.gd/shorten?url=${encodeURIComponent(url)}`
      )
      if (!response.ok) throw new Error("da.gd failed")
      const text = await response.text()
      return text.trim()
    },
  },
  {
    id: "clckru",
    name: "clck.ru",
    color: "from-orange-500 to-red-600",
    icon: "🔥",
    shorten: async (url: string) => {
      const response = await fetch(
        `https://clck.ru/--?url=${encodeURIComponent(url)}`
      )
      if (!response.ok) throw new Error("clck.ru failed")
      return response.text()
    },
  },
  // Services with interstitial pages - used as fallback only
  {
    id: "ulvis",
    name: "ulvis.net",
    color: "from-violet-500 to-purple-600",
    icon: "🚀",
    shorten: async (url: string) => {
      const response = await fetch(
        `https://ulvis.net/api.php?url=${encodeURIComponent(url)}`
      )
      if (!response.ok) throw new Error("ulvis.net failed")
      return response.text()
    },
  },
  {
    id: "tinyurl",
    name: "TinyURL",
    color: "from-emerald-500 to-teal-600",
    icon: "🔗",
    shorten: async (url: string) => {
      const response = await fetch(
        `https://tinyurl.com/api-create.php?url=${encodeURIComponent(url)}`
      )
      if (!response.ok) throw new Error("TinyURL failed")
      return response.text()
    },
  },
]

export function isValidUrl(string: string): boolean {
  try {
    const url = new URL(string)
    return url.protocol === "http:" || url.protocol === "https:"
  } catch {
    return false
  }
}

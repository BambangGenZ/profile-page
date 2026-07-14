export type SocialLink = {
  label: string
  href: string
  shortLabel: string
}

export type Profile = {
  name: string
  handle: string
  role: string
  headline: string
  bio: string
  avatar: string
  status: string
  stack: string[]
  socials: SocialLink[]
}

export type FeaturedContent = {
  type: "build" | "tutorial" | "note" | "product"
  title: string
  description: string
  image: string
  href: string
  platform: string
  tags: string[]
}

export const profile: Profile = {
  name: "Bambang Genz",
  handle: "@bambang_genz",
  role: "Developer & kreator teknologi",
  headline: "Membangun hal-hal bermanfaat dengan kode.",
  bio: "Saya menyederhanakan teknologi kompleks menjadi ide-ide praktis dan membagikannya untuk sesama kreator.",
  avatar: "/avatar/creator-avatar.svg",
  status: "Tersedia untuk kolaborasi",
  stack: ["Next.js", "TypeScript", "AI", "Developer Tools"],
  socials: [
    { label: "GitHub", shortLabel: "GH", href: "https://github.com/bambanggenz" },
    { label: "TikTok", shortLabel: "TT", href: "https://tiktok.com/@bambang_genz" },
    { label: "Threads", shortLabel: "TH", href: "https://threads.net/@bambang_genz" },
  ],
}

export const featuredContent: FeaturedContent[] = [
  {
    type: "build",
    title: "A calmer developer dashboard",
    description: "A small workspace for keeping projects, notes, and ideas in one focused place.",
    image: "/featured/build.svg",
    href: "https://github.com",
    platform: "GitHub",
    tags: ["Next.js", "TypeScript"],
  },
  {
    type: "tutorial",
    title: "Making AI tools feel useful",
    description: "A practical guide to designing AI features that support real workflows instead of adding noise.",
    image: "/featured/tutorial.svg",
    href: "https://www.youtube.com",
    platform: "YouTube",
    tags: ["AI", "Product design"],
  },
  {
    type: "note",
    title: "Small systems, better habits",
    description: "Notes on building reliable software through simple decisions and repeatable patterns.",
    image: "/featured/note.svg",
    href: "https://x.com",
    platform: "X thread",
    tags: ["Systems", "Craft"],
  },
]

export const products: FeaturedContent[] = [
  {
    type: "product",
    title: "Template Web Kafe UMKM",
    description: "Template website untuk bisnis kafe dan UMKM.",
    image: "/featured/build.svg",
    href: "http://lynk.id/bambanggenz/rzwoe7rov5vg",
    platform: "Lynk.id",
    tags: ["Template", "Web"],
  },
  {
    type: "product",
    title: "Template Admin Dashboard Laravel 12",
    description: "Dashboard admin modern menggunakan Laravel 12.",
    image: "/featured/build.svg",
    href: "http://lynk.id/bambanggenz/dyzd4vmzzgy9",
    platform: "Lynk.id",
    tags: ["Laravel", "Dashboard"],
  },
]

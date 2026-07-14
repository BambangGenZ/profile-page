import { Link } from "@heroui/react"
import type { SocialLink } from "@/data/profile"

type SocialLinksProps = {
  links: SocialLink[]
}

const GithubIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="social-icon"
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.02c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A4.8 4.8 0 0 0 8 18v4" />
  </svg>
)

const TiktokIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="currentColor"
    className="social-icon"
  >
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 3.2-4.51v-3.5a6.33 6.33 0 0 0-5.4 10.69 6.33 6.33 0 0 0 10.86-4.42V8.69a8.18 8.18 0 0 0 4.77 1.53V6.79a4.83 4.83 0 0 1-1-.1z" />
  </svg>
)

const ThreadsIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="currentColor"
    className="social-icon"
  >
    <path d="M14.1 6.7a6.5 6.5 0 0 0-4.3-1.4 6.9 6.9 0 0 0-5 2 7 7 0 0 0-2 5 7 7 0 0 0 2 5 6.9 6.9 0 0 0 5 2.1 6.6 6.6 0 0 0 4.7-1.9l-1.3-1.4a4.7 4.7 0 0 1-3.4 1.3 5 5 0 0 1-3.6-1.4 4.8 4.8 0 0 1-1.4-3.5 5 5 0 0 1 1.5-3.7 5 5 0 0 1 3.6-1.5 4.4 4.4 0 0 1 2.9 1 3.6 3.6 0 0 1 1.5 3v.1a2.3 2.3 0 0 1-.6 1.6 2 2 0 0 1-1.5.6 2 2 0 0 1-1.5-.6 2.4 2.4 0 0 1-.5-1.6V9h-1.8v3.4a4.1 4.1 0 0 0 1 2.9 3.7 3.7 0 0 0 2.8 1.1 3.9 3.9 0 0 0 2.9-1.2A4.2 4.2 0 0 0 16.3 12.3v-.1a5.6 5.6 0 0 0-2.1-5.5zm-3.2 5a2 2 0 0 1-1.4.6 2 2 0 0 1-1.4-.6 1.8 1.8 0 0 1-.5-1.4v-.2a2.3 2.3 0 0 1 2-2.3 2 2 0 0 1 1.8 2.2v1.7z" />
  </svg>
)

export function SocialLinks({ links }: SocialLinksProps) {
  return (
    <nav aria-label="Social links" className="social-links">
      {links.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          target="_blank"
          rel="noreferrer"
          aria-label={`Open ${link.label}`}
          className="social-link"
        >
          <span aria-hidden="true" className="social-link-mark">
            {link.label === "GitHub" ? <GithubIcon /> :
             link.label === "TikTok" ? <TiktokIcon /> :
             link.label === "Threads" ? <ThreadsIcon /> :
             link.shortLabel}
          </span>
          {link.label}
        </Link>
      ))}
    </nav>
  )
}

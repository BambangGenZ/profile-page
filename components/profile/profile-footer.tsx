import { profile } from "@/data/profile"

export function ProfileFooter() {
  return (
    <footer className="profile-footer">
      <p>{profile.handle}</p>
      <p>Dibuat dengan Next.js</p>
    </footer>
  )
}

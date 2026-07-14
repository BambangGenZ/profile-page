import { Avatar, Chip } from "@heroui/react"
import type { Profile } from "@/data/profile"
import { SocialLinks } from "./social-links"

type ProfileHeroProps = {
  profile: Profile
}

export function ProfileHero({ profile }: ProfileHeroProps) {
  return (
    <section className="profile-hero" aria-labelledby="profile-name">
      <div className="terminal-detail" aria-hidden="true">
        <span className="terminal-prompt">$</span> whoami
      </div>

      <div className="profile-identity">
        <Avatar size="lg" className="profile-avatar">
          <Avatar.Image src={profile.avatar} alt={`${profile.name} avatar`} />
          <Avatar.Fallback>{profile.name.slice(0, 2).toUpperCase()}</Avatar.Fallback>
        </Avatar>

        <div className="profile-copy">
          <p className="profile-handle">{profile.handle}</p>
          <h1 id="profile-name">{profile.name}</h1>
          <p className="profile-role">{profile.role}</p>
        </div>
      </div>

      <p className="profile-status">
        <span className="status-dot" aria-hidden="true" />
        {profile.status}
      </p>

      <p className="profile-headline">{profile.headline}</p>
      <p className="profile-bio">{profile.bio}</p>

      <div className="profile-stack" aria-label="Technology stack">
        {profile.stack.map((item) => (
          <Chip key={item} size="sm" variant="soft" className="stack-chip">
            {item}
          </Chip>
        ))}
      </div>

      <SocialLinks links={profile.socials} />
    </section>
  )
}

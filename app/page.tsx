import { FeaturedContentSection } from "@/components/profile/featured-content"
import { ProfileFooter } from "@/components/profile/profile-footer"
import { ProfileHero } from "@/components/profile/profile-hero"
import { featuredContent, profile, products } from "@/data/profile"

export default function HomePage() {
  return (
    <main className="page-shell">
      <ProfileHero profile={profile} />
      {/* <FeaturedContentSection items={featuredContent} /> */}
      <FeaturedContentSection 
        title="Produk" 
        description="Template premium dan produk digital."
        items={products} 
      />
      <ProfileFooter />
    </main>
  )
}

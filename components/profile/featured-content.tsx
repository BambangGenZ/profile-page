import type { FeaturedContent } from "@/data/profile"
import { FeaturedCard } from "./featured-card"

type FeaturedContentSectionProps = {
  title?: string
  description?: string
  items: FeaturedContent[]
}

export function FeaturedContentSection({ 
  items, 
  title = "Karya pilihan", 
  description = "Kumpulan karya, tutorial, dan catatan terpilih." 
}: FeaturedContentSectionProps) {
  return (
    <section className="featured-section" aria-labelledby="featured-heading">
      <div className="section-header">
        <h2 id="featured-heading">{title}</h2>
        <p>{description}</p>
      </div>

      <div className="featured-grid">
        {items.map((item) => (
          <FeaturedCard key={item.href} item={item} />
        ))}
      </div>
    </section>
  )
}

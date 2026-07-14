import { Card, Chip, Link } from "@heroui/react"
import Image from "next/image"
import type { FeaturedContent } from "@/data/profile"

type FeaturedCardProps = {
  item: FeaturedContent
}

export function FeaturedCard({ item }: FeaturedCardProps) {
  return (
    <Card className="featured-card">
      <div className="featured-image-wrap">
        <Image
          src={item.image}
          alt={item.title}
          width={640}
          height={360}
          className="featured-image"
        />
      </div>

      <Card.Content className="featured-card-content">
        <p className="featured-type">{item.type}</p>
        <Card.Title className="featured-title">{item.title}</Card.Title>
        <Card.Description className="featured-description">
          {item.description}
        </Card.Description>

        <div className="featured-tags" aria-label={`${item.title} tags`}>
          {item.tags.map((tag) => (
            <Chip key={tag} size="sm" variant="soft" className="featured-tag">
              {tag}
            </Chip>
          ))}
        </div>
      </Card.Content>

      <Card.Footer className="featured-footer">
        <span>{item.platform}</span>
        <Link
          href={item.href}
          target="_blank"
          rel="noreferrer"
          aria-label={`Open ${item.title} on ${item.platform}`}
          className="featured-link"
        >
          {item.type === "product" ? "Lihat produk" : "Lihat karya"}
        </Link>
      </Card.Footer>
    </Card>
  )
}

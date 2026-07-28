import { ArtworkCard } from '@/components/content/ArtworkCard';
import { SectionIntro } from '@/components/content/SectionIntro';

type GallerySectionProps = {
  artworks: Array<{ src: string; title: string }>;
  className?: string;
  label: string;
  title: string;
};

export function GallerySection({
  artworks,
  className = '',
  label,
  title,
}: GallerySectionProps) {
  return (
    <section className={`space-y-6 ${className}`}>
      <SectionIntro label={label} title={title} />
      <div className='grid gap-5 sm:grid-cols-2 lg:grid-cols-3'>
        {artworks.map((artwork) => (
          <ArtworkCard
            key={artwork.src}
            src={artwork.src}
            title={artwork.title}
          />
        ))}
      </div>
    </section>
  );
}

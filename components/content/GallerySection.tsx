'use client';

import { useState } from 'react';

import { ArtworkCard } from '@/components/content/ArtworkCard';
import { ArtworkLightbox } from '@/components/content/ArtworkLightbox';
import { SectionIntro } from '@/components/content/SectionIntro';

type Artwork = {
  src: string;
  title: string;
};

type GallerySectionProps = {
  artworks: Artwork[];
  className?: string;
  eagerCount?: number;
  label: string;
  title: string;
};

export function GallerySection({
  artworks,
  className = '',
  eagerCount = 0,
  label,
  title,
}: GallerySectionProps) {
  const [selectedArtworkIndex, setSelectedArtworkIndex] = useState<
    number | null
  >(null);
  const selectedArtwork =
    selectedArtworkIndex !== null ? artworks[selectedArtworkIndex] : null;

  return (
    <section className={`space-y-6 ${className}`}>
      <SectionIntro label={label} title={title} />
      <div className='grid gap-5 sm:grid-cols-2 lg:grid-cols-3'>
        {artworks.map((artwork, index) => (
          <ArtworkCard
            key={artwork.src}
            loading={index < eagerCount ? 'eager' : 'lazy'}
            onOpen={() => setSelectedArtworkIndex(index)}
            src={artwork.src}
            title={artwork.title}
          />
        ))}
      </div>

      {selectedArtwork && selectedArtworkIndex !== null ? (
        <ArtworkLightbox
          canGoNext={selectedArtworkIndex < artworks.length - 1}
          canGoPrevious={selectedArtworkIndex > 0}
          onClose={() => setSelectedArtworkIndex(null)}
          onNext={() =>
            setSelectedArtworkIndex((currentIndex) =>
              currentIndex === null || currentIndex >= artworks.length - 1
                ? currentIndex
                : currentIndex + 1,
            )
          }
          onPrevious={() =>
            setSelectedArtworkIndex((currentIndex) =>
              currentIndex === null || currentIndex <= 0
                ? currentIndex
                : currentIndex - 1,
            )
          }
          src={selectedArtwork.src}
          title={selectedArtwork.title}
        />
      ) : null}
    </section>
  );
}

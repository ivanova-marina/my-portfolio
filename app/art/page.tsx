import { GallerySection } from '@/components/content/GallerySection';
import { PageIntro } from '@/components/content/PageIntro';
import { PageShell } from '@/components/layout/PageShell';
import { EditorialCard } from '@/components/ui/EditorialCard';

const originalWorks = [
  {
    title: 'Original 01',
    src: '/art/original_001.jpeg',
  },
  {
    title: 'Original 02',
    src: '/art/original_002.jpeg',
  },
  {
    title: 'Original 03',
    src: '/art/original_003.jpeg',
  },
  {
    title: 'Original 04',
    src: '/art/original_004.jpeg',
  },
  {
    title: 'Original 05',
    src: '/art/original_005.jpeg',
  },
];

const studies = [
  {
    title: 'Study 01',
    src: '/art/studies_001.jpeg',
  },
  {
    title: 'Study 02',
    src: '/art/studies_002.jpeg',
  },
  {
    title: 'Study 03',
    src: '/art/studies_003.jpeg',
  },
  {
    title: 'Study 04',
    src: '/art/studies_004.jpeg',
  },
  {
    title: 'Study 05',
    src: '/art/studies_005.jpeg',
  },
];

export default function ArtPage() {
  return (
    <PageShell>
      <PageIntro
        label='Art'
        title='Art and illustration'
        description='A small gallery of personal drawings, original pieces, and studies. This page gives my visual work its own space while still feeling connected to the rest of the portfolio.'
      />

      <GallerySection
        artworks={originalWorks}
        label='Original Work'
        title='Personal pieces'
      />

      <GallerySection
        artworks={studies}
        className='theme-border border-t pt-8'
        label='Studies'
        title='Practice and observation'
      />

      <EditorialCard variant='dashed'>
        <p className='theme-label text-sm uppercase tracking-[0.2em]'>
          Next Steps
        </p>
        <ul className='theme-muted mt-4 space-y-3'>
          <li>
            Add real titles if you want something more personal than numbered
            labels.
          </li>
          <li>
            Add captions, dates, or medium details once the gallery grows.
          </li>
          <li>
            Fanart can still be introduced later as a third category if you
            decide to include it.
          </li>
        </ul>
      </EditorialCard>
    </PageShell>
  );
}

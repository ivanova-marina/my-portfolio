import Image from 'next/image';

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

function ArtworkGrid({
  artworks,
}: {
  artworks: Array<{ title: string; src: string }>;
}) {
  return (
    <div className='grid gap-5 sm:grid-cols-2 lg:grid-cols-3'>
      {artworks.map((artwork) => (
        <article
          key={artwork.src}
          className='overflow-hidden rounded-3xl border border-white/10 bg-white/5'
        >
          <div className='relative aspect-4/5'>
            <Image
              src={artwork.src}
              alt={artwork.title}
              fill
              className='object-cover'
              sizes='(min-width: 1024px) 28rem, (min-width: 640px) 50vw, 100vw'
            />
          </div>
          <div className='border-t border-white/10 px-4 py-4'>
            <p className='text-sm uppercase tracking-[0.2em] text-white/55'>
              {artwork.title}
            </p>
          </div>
        </article>
      ))}
    </div>
  );
}

export default function ArtPage() {
  return (
    <main className='flex-1'>
      <div className='mx-auto flex w-full max-w-5xl flex-col gap-12 px-6 py-10 sm:px-10 lg:px-16 lg:py-14'>
        <header className='space-y-4 border-b border-white/10 pb-6'>
          <p className='text-sm uppercase tracking-[0.3em] text-white/55'>
            Art
          </p>
          <h1 className='text-4xl font-semibold tracking-tight sm:text-5xl'>
            Art and illustration
          </h1>
          <p className='max-w-3xl text-lg leading-8 text-white/70'>
            A small gallery of personal drawings, original pieces, and studies.
            This page gives my visual work its own space while still feeling
            connected to the rest of the portfolio.
          </p>
        </header>

        <section className='space-y-6'>
          <div className='space-y-3'>
            <p className='text-sm uppercase tracking-[0.3em] text-white/55'>
              Original Work
            </p>
            <h2 className='text-3xl font-semibold tracking-tight'>
              Personal pieces
            </h2>
          </div>
          <ArtworkGrid artworks={originalWorks} />
        </section>

        <section className='space-y-6 border-t border-white/10 pt-8'>
          <div className='space-y-3'>
            <p className='text-sm uppercase tracking-[0.3em] text-white/55'>
              Studies
            </p>
            <h2 className='text-3xl font-semibold tracking-tight'>
              Practice and observation
            </h2>
          </div>
          <ArtworkGrid artworks={studies} />
        </section>

        <section className='rounded-3xl border border-dashed border-white/20 p-6'>
          <p className='text-sm uppercase tracking-[0.2em] text-white/45'>
            Next Steps
          </p>
          <ul className='mt-4 space-y-3 text-white/70'>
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
        </section>
      </div>
    </main>
  );
}

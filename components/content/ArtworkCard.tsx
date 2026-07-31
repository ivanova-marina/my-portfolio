import Image from 'next/image';

import { labelFont } from '@/app/fonts';
import { EditorialCard } from '@/components/ui/EditorialCard';

type ArtworkCardProps = {
  loading?: 'eager' | 'lazy';
  onOpen?: () => void;
  src: string;
  title: string;
};

export function ArtworkCard({
  loading = 'lazy',
  onOpen,
  src,
  title,
}: ArtworkCardProps) {
  return (
    <EditorialCard className='overflow-hidden p-0'>
      <button
        type='button'
        className='group block w-full text-left'
        onClick={onOpen}
      >
        <div className='relative aspect-4/5 cursor-zoom-in overflow-hidden'>
          <Image
            src={src}
            alt={title}
            fill
            className='cursor-zoom-in object-cover transition-transform duration-200 group-hover:scale-[1.02]'
            loading={loading}
            sizes='(min-width: 1024px) 28rem, (min-width: 640px) 50vw, 100vw'
            unoptimized
          />
        </div>
        <div className='theme-border border-t px-4 py-4'>
          <p
            className={`${labelFont.className} theme-label text-sm uppercase tracking-[0.2em]`}
          >
            {title}
          </p>
        </div>
      </button>
    </EditorialCard>
  );
}

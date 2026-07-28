import Image from 'next/image';

import { labelFont } from '@/app/fonts';
import { EditorialCard } from '@/components/ui/EditorialCard';

type ArtworkCardProps = {
  src: string;
  title: string;
};

export function ArtworkCard({ src, title }: ArtworkCardProps) {
  return (
    <EditorialCard className='overflow-hidden p-0'>
      <div className='relative aspect-4/5'>
        <Image
          src={src}
          alt={title}
          fill
          className='object-cover'
          sizes='(min-width: 1024px) 28rem, (min-width: 640px) 50vw, 100vw'
        />
      </div>
      <div className='theme-border border-t px-4 py-4'>
        <p
          className={`${labelFont.className} theme-label text-sm uppercase tracking-[0.2em]`}
        >
          {title}
        </p>
      </div>
    </EditorialCard>
  );
}

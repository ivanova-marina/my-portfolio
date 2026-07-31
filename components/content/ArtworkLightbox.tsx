'use client';

import { useEffect } from 'react';
import Image from 'next/image';

import { CloseIcon } from '@/components/icons/CloseIcon';

type ArtworkLightboxProps = {
  canGoNext: boolean;
  canGoPrevious: boolean;
  onClose: () => void;
  onNext: () => void;
  onPrevious: () => void;
  src: string;
  title: string;
};

export function ArtworkLightbox({
  canGoNext,
  canGoPrevious,
  onClose,
  onNext,
  onPrevious,
  src,
  title,
}: ArtworkLightboxProps) {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }

      if (event.key === 'ArrowLeft' && canGoPrevious) {
        onPrevious();
      }

      if (event.key === 'ArrowRight' && canGoNext) {
        onNext();
      }
    };

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [canGoNext, canGoPrevious, onClose, onNext, onPrevious]);

  return (
    <div
      aria-label={`Artwork preview: ${title}`}
      aria-modal='true'
      className='bg-overlay fixed inset-0 z-50 flex items-center justify-center px-4 py-6 backdrop-blur-sm'
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
      role='dialog'
    >
      <div className='flex w-full max-w-5xl flex-col gap-3'>
        <button
          type='button'
          aria-label='Close artwork preview'
          className='ml-auto inline-flex h-11 w-11 items-center justify-center border border-border-soft bg-surface text-foreground hover:bg-button-secondary-hover'
          onClick={onClose}
        >
          <CloseIcon className='h-[18px] w-[18px]' />
        </button>

        <div className='theme-panel overflow-hidden border'>
          <div className='p-3 sm:p-4'>
            <div className='relative aspect-4/5 max-h-[70vh] w-full'>
              <Image
                src={src}
                alt={title}
                fill
                className='object-contain'
                sizes='100vw'
                priority
                unoptimized
              />
            </div>
          </div>

          <div className='theme-border flex items-center justify-between gap-3 border-t px-3 py-3 sm:px-4'>
            <button
              type='button'
              aria-label='Previous artwork'
              className='inline-flex h-11 min-w-11 items-center justify-center border border-border-soft bg-surface px-4 text-2xl leading-none text-foreground hover:bg-button-secondary-hover disabled:opacity-35'
              disabled={!canGoPrevious}
              onClick={onPrevious}
            >
              ‹
            </button>

            <p className='theme-label truncate px-2 text-center text-sm uppercase tracking-[0.2em]'>
              {title}
            </p>

            <button
              type='button'
              aria-label='Next artwork'
              className='inline-flex h-11 min-w-11 items-center justify-center border border-border-soft bg-surface px-4 text-2xl leading-none text-foreground hover:bg-button-secondary-hover disabled:opacity-35'
              disabled={!canGoNext}
              onClick={onNext}
            >
              ›
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

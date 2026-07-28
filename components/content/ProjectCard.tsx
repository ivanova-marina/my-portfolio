import { displayFont, labelFont } from '@/app/fonts';
import { EditorialCard } from '@/components/ui/EditorialCard';
import { TagList } from '@/components/ui/TagList';

type ProjectCardProps = {
  className?: string;
  description: string | string[];
  linkHref?: string;
  linkLabel?: string;
  metaLabel?: string;
  size?: 'compact' | 'default';
  status?: string;
  tags?: string[];
  title: string;
  variant?: 'dashed' | 'default';
};

export function ProjectCard({
  className = '',
  description,
  linkHref,
  linkLabel,
  metaLabel,
  size = 'default',
  status,
  tags,
  title,
  variant = 'default',
}: ProjectCardProps) {
  const descriptionParagraphs = Array.isArray(description)
    ? description
    : [description];
  const titleClassName =
    size === 'compact'
      ? 'mt-3 text-xl font-semibold tracking-[-0.02em]'
      : 'text-2xl font-semibold tracking-[-0.03em]';

  return (
    <EditorialCard className={className} variant={variant}>
      {metaLabel ? (
        <p
          className={`${labelFont.className} theme-label text-sm uppercase tracking-[0.2em]`}
        >
          {metaLabel}
        </p>
      ) : null}

      {status ? (
        <p className='theme-border theme-muted mt-3 inline-flex w-fit rounded-full border px-3 py-1 text-xs font-medium uppercase tracking-[0.18em]'>
          {status}
        </p>
      ) : null}

      <h3 className={`${displayFont.className} ${titleClassName}`}>{title}</h3>

      {tags?.length ? (
        <div className='mt-4 space-y-3'>
          <p
            className={`${labelFont.className} theme-label text-xs uppercase tracking-[0.2em]`}
          >
            Stack
          </p>
          <TagList items={tags} />
        </div>
      ) : null}

      <div className='mt-4 space-y-4'>
        {descriptionParagraphs.map((paragraph) => (
          <p key={paragraph} className='theme-muted leading-8'>
            {paragraph}
          </p>
        ))}
      </div>

      {linkHref && linkLabel ? (
        <a
          className='mt-4 inline-flex text-sm font-medium underline underline-offset-4'
          href={linkHref}
          target='_blank'
          rel='noreferrer'
        >
          {linkLabel}
        </a>
      ) : null}
    </EditorialCard>
  );
}

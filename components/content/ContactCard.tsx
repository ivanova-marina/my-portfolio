import { labelFont } from '@/app/fonts';
import { EditorialCard } from '@/components/ui/EditorialCard';

type ContactCardProps = {
  href: string;
  label: string;
  value: string;
};

export function ContactCard({ href, label, value }: ContactCardProps) {
  const isEmailLink = href.startsWith('mailto:');

  return (
    <EditorialCard>
      <p
        className={`${labelFont.className} theme-label text-sm uppercase tracking-[0.2em]`}
      >
        {label}
      </p>
      <a
        className='theme-muted mt-3 inline-flex text-lg underline underline-offset-4'
        href={href}
        target={isEmailLink ? undefined : '_blank'}
        rel={isEmailLink ? undefined : 'noreferrer'}
      >
        {value}
      </a>
    </EditorialCard>
  );
}

import { labelFont } from '@/app/fonts';
import {
  contactIcons,
  type ContactIconName,
} from '@/components/icons/ContactIcons';
import { EditorialCard } from '@/components/ui/EditorialCard';

type ContactCardProps = {
  href: string;
  icon: ContactIconName;
  label: string;
  value: string;
};

export function ContactCard({ href, icon, label, value }: ContactCardProps) {
  const isEmailLink = href.startsWith('mailto:');
  const Icon = contactIcons[icon];

  return (
    <EditorialCard>
      <p
        className={`${labelFont.className} theme-label text-sm uppercase tracking-[0.2em]`}
      >
        {label}
      </p>
      <a
        className='theme-muted mt-3 inline-flex items-center gap-3 text-lg underline underline-offset-4 hover:text-foreground'
        href={href}
        target={isEmailLink ? undefined : '_blank'}
        rel={isEmailLink ? undefined : 'noreferrer'}
      >
        <Icon className='h-5 w-5 shrink-0' />
        {value}
      </a>
    </EditorialCard>
  );
}

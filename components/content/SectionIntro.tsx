import { displayFont, labelFont } from '@/app/fonts';

type SectionIntroProps = {
  description?: React.ReactNode;
  label: string;
  secondaryDescription?: React.ReactNode;
  title: string;
};

export function SectionIntro({
  description,
  label,
  secondaryDescription,
  title,
}: SectionIntroProps) {
  return (
    <div className='space-y-3'>
      <p
        className={`${labelFont.className} theme-label text-sm uppercase tracking-[0.3em]`}
      >
        {label}
      </p>
      <h2
        className={`${displayFont.className} text-3xl font-semibold tracking-[-0.03em]`}
      >
        {title}
      </h2>
      {description ? (
        <p className='theme-muted max-w-3xl leading-8'>{description}</p>
      ) : null}
      {secondaryDescription ? (
        <p className='theme-muted max-w-3xl leading-8'>
          {secondaryDescription}
        </p>
      ) : null}
    </div>
  );
}

import { displayFont, labelFont } from '@/app/fonts';

type PageIntroProps = {
  description?: React.ReactNode;
  label: string;
  title: string;
};

export function PageIntro({ description, label, title }: PageIntroProps) {
  return (
    <header className='theme-border space-y-4 border-b pb-6'>
      <p
        className={`${labelFont.className} theme-label text-sm uppercase tracking-[0.3em]`}
      >
        {label}
      </p>
      <h1
        className={`${displayFont.className} text-4xl font-semibold tracking-[-0.03em] sm:text-5xl`}
      >
        {title}
      </h1>
      {description ? (
        <p className='theme-muted max-w-3xl text-lg leading-8'>{description}</p>
      ) : null}
    </header>
  );
}

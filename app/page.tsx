import Link from 'next/link';

import { displayFont, labelFont } from '@/app/fonts';
import { SectionIntro } from '@/components/content/SectionIntro';
import { PageShell } from '@/components/layout/PageShell';
import { EditorialCard } from '@/components/ui/EditorialCard';
import { TagList } from '@/components/ui/TagList';

const skillHighlights = [
  {
    title: 'UI implementation',
    description:
      'I enjoy turning product and visual ideas into interfaces that feel clear, stable, and considered in the details.',
    cardClass:
      'border-t-[6px] border-[var(--border-soft)] border-t-[var(--accent-lime)] bg-[var(--skill-lime)] text-[var(--text-primary)]',
  },
  {
    title: 'Design systems',
    description:
      'I like working with reusable components, structured patterns, and the kinds of decisions that make interfaces easier to scale.',
    cardClass:
      'border-t-[6px] border-[var(--border-soft)] border-t-[var(--accent-blue)] bg-[var(--skill-blue)] text-[var(--text-primary)]',
  },
  {
    title: 'Product thinking',
    description:
      'I care about how people move through a product, especially around flows where clarity and trust matter.',
    cardClass:
      'border-t-[6px] border-[var(--border-soft)] border-t-[var(--accent-warm)] bg-[var(--skill-warm)] text-[var(--text-primary)]',
  },
  {
    title: 'Product quality',
    description:
      'I care about the overall quality of a product and the details that make it feel complete, stable, and thoughtfully put together.',
    cardClass:
      'border-t-[6px] border-[var(--border-soft)] border-t-[var(--accent-teal)] bg-[var(--skill-teal)] text-[var(--text-primary)]',
  },
];

const workingAreas = [
  'TypeScript',
  'Next.js',
  'React',
  'Storybook',
  'Astro',
  'Tailwind',
  'GraphQL',
  'Flutter',
];

const experienceContexts = [
  {
    title: 'Digital commerce',
    description:
      'Account, payment, and purchase-related flows where usability and trust are especially important.',
    accentClass: 'border-l-[var(--accent-lime)]',
  },
  {
    title: 'Systemized UI work',
    description:
      'Reusable component libraries and structured interface foundations designed for consistency and long-term use.',
    accentClass: 'border-l-[var(--accent-blue)]',
  },
  {
    title: 'Internal platforms',
    description:
      'Practical tools that support communication, visibility, and day-to-day workflows inside organizations.',
    accentClass: 'border-l-[var(--accent-warm)]',
  },
];

const creativeCategories = [
  {
    title: 'Original work',
    description:
      'Personal pieces where I explore visual ideas more freely and develop my own voice.',
  },
  {
    title: 'Studies',
    description:
      'Practice-based work focused on observation, improvement, and understanding how images are built.',
  },
];

const links = [
  {
    label: 'GitHub',
    href: 'https://github.com/ivanova-marina',
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/marina-ivanova-a0a04a164/',
  },
];

const homeLinkBase = `${labelFont.className} theme-home-link px-5 py-4 text-xs uppercase tracking-[0.14em]`;

export default function Home() {
  return (
    <PageShell className='gap-24 pb-8 pt-8 lg:pb-14 lg:pt-14' width='wide'>
      <section className='grid gap-8 xl:grid-cols-[minmax(0,1.35fr)_minmax(320px,0.78fr)]'>
        <div className='space-y-8'>
          <p
            className={`${labelFont.className} text-xs uppercase tracking-[0.3em] text-[var(--accent-blue)]`}
          >
            Frontend developer based in Japan
          </p>
          <div className='space-y-6'>
            <h1
              className={`${displayFont.className} max-w-5xl text-4xl font-bold leading-[0.94] tracking-[-0.04em] sm:text-5xl xl:text-[5.2rem]`}
            >
              Building product interfaces with structure, clarity, and visual
              instinct.
            </h1>
            <p className='theme-muted max-w-2xl text-lg leading-9'>
              My work sits across product interfaces, design systems, and
              internal tools. I especially enjoy the implementation details that
              make a product feel complete, considered, and thoughtfully built.
            </p>
          </div>

          <div className='flex flex-wrap gap-4'>
            <Link
              className={`${homeLinkBase} theme-home-link-subtle`}
              href='/work'
            >
              Explore my work
            </Link>
            <Link
              className={`${homeLinkBase} theme-home-link-subtle`}
              href='/about'
            >
              Read more about me
            </Link>
          </div>
        </div>

        <aside className='grid gap-4 self-start'>
          <EditorialCard>
            <p
              className={`${labelFont.className} theme-label text-[0.72rem] uppercase tracking-[0.24em]`}
            >
              Focus
            </p>
            <ul className='theme-muted mt-5 space-y-3 text-base leading-7'>
              <li>Product-minded frontend implementation</li>
              <li>Design systems and reusable UI patterns</li>
              <li>Interfaces shaped by visual sensitivity</li>
            </ul>
          </EditorialCard>

          <div className='grid grid-cols-2 gap-px overflow-hidden border border-[var(--border-soft)] bg-[var(--border-soft)]'>
            <div className='bg-[var(--stat-a-bg)] p-5 text-[var(--text-primary)]'>
              <p
                className={`${labelFont.className} text-[0.7rem] uppercase tracking-[0.2em] opacity-60`}
              >
                Base
              </p>
              <p className='mt-4 text-2xl font-semibold'>Japan</p>
            </div>
            <div className='bg-[var(--stat-b-bg)] p-5 text-[var(--text-primary)]'>
              <p
                className={`${labelFont.className} text-[0.7rem] uppercase tracking-[0.2em] opacity-60`}
              >
                Focus
              </p>
              <p className='mt-4 text-2xl font-semibold'>Frontend UI</p>
            </div>
            <div className='bg-[var(--stat-c-bg)] p-5 text-[var(--text-primary)]'>
              <p
                className={`${labelFont.className} text-[0.7rem] uppercase tracking-[0.2em] opacity-60`}
              >
                Context
              </p>
              <p className='mt-4 text-2xl font-semibold'>Product + Systems</p>
            </div>
            <div className='bg-[var(--stat-d-bg)] p-5 text-[var(--text-primary)]'>
              <p
                className={`${labelFont.className} text-[0.7rem] uppercase tracking-[0.2em] opacity-60`}
              >
                Approach
              </p>
              <p className='mt-4 text-2xl font-semibold'>Detail-oriented</p>
            </div>
          </div>

          <EditorialCard variant='dashed'>
            <p
              className={`${labelFont.className} theme-label text-[0.72rem] uppercase tracking-[0.24em]`}
            >
              Elsewhere
            </p>
            <div className='mt-4 flex flex-wrap gap-3'>
              {links.map((link) => (
                <a
                  key={link.label}
                  className={`${homeLinkBase} theme-home-link-subtle`}
                  href={link.href}
                  target='_blank'
                  rel='noreferrer'
                >
                  {link.label}
                </a>
              ))}
            </div>
          </EditorialCard>
        </aside>
      </section>

      <section className='theme-border grid gap-6 border-t pt-10'>
        <div className='flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between'>
          <SectionIntro
            label='Strengths'
            title='What I bring to frontend work'
          />
          <p className='theme-muted max-w-2xl text-base leading-8'>
            These are the areas I care about most when I build interfaces and
            the kinds of frontend work I am most drawn to.
          </p>
        </div>

        <div className='grid gap-5 lg:grid-cols-2'>
          {skillHighlights.map((highlight, index) => (
            <EditorialCard
              key={highlight.title}
              className={`grid gap-4 border-t-[6px] p-6 sm:grid-cols-[auto_1fr] ${highlight.cardClass}`}
            >
              <p
                className={`${labelFont.className} text-[0.74rem] leading-[2.5] uppercase tracking-[0.22em] opacity-70`}
              >
                0{index + 1}
              </p>
              <div className='space-y-3'>
                <h3
                  className={`${displayFont.className} text-2xl font-semibold tracking-[-0.03em]`}
                >
                  {highlight.title}
                </h3>
                <p className='max-w-xl leading-8 opacity-[0.88]'>
                  {highlight.description}
                </p>
              </div>
            </EditorialCard>
          ))}
        </div>
      </section>

      <section className='theme-border grid gap-8 border-t pt-10 xl:grid-cols-[minmax(0,0.92fr)_minmax(0,1.2fr)]'>
        <SectionIntro
          label='Experience context'
          title='Different spaces, same instinct'
          description='The products vary, but the through-line stays the same: building interfaces that are useful, thoughtful, and visually deliberate.'
        />

        <div className='grid gap-4'>
          {experienceContexts.map((context) => (
            <EditorialCard
              key={context.title}
              className={`border-l-[6px] ${context.accentClass}`}
            >
              <h3
                className={`${displayFont.className} text-2xl font-semibold tracking-[-0.02em]`}
              >
                {context.title}
              </h3>
              <p className='theme-muted mt-3 max-w-2xl leading-8'>
                {context.description}
              </p>
            </EditorialCard>
          ))}
        </div>
      </section>

      <section className='theme-border grid gap-8 border-t pt-10 xl:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]'>
        <EditorialCard variant='strong'>
          <p
            className={`${labelFont.className} text-xs uppercase tracking-[0.28em] opacity-60`}
          >
            Toolkit
          </p>
          <h2
            className={`${displayFont.className} mt-4 text-3xl font-semibold tracking-[-0.03em] sm:text-4xl`}
          >
            Technologies and working areas
          </h2>
          <p className='mt-4 max-w-2xl leading-8 opacity-75'>
            The tools change depending on the project, but these are the
            technologies and themes that appear most often in my work.
          </p>
        </EditorialCard>

        <EditorialCard className='content-start'>
          <TagList items={workingAreas} />
        </EditorialCard>
      </section>

      <section className='theme-border grid gap-8 border-t pt-10 xl:grid-cols-[minmax(0,0.94fr)_minmax(0,1.16fr)]'>
        <div className='space-y-4'>
          <SectionIntro
            label='Creative practice'
            title='Art matters here too'
            description='Drawing is a separate part of what I make and the main place where I share my personal creative work. The art page gives that side of my practice its own space.'
          />
          <Link
            className={`${homeLinkBase} theme-home-link-subtle`}
            href='/art'
          >
            Visit art page
          </Link>
        </div>

        <div className='grid gap-5 sm:grid-cols-2'>
          {creativeCategories.map((category, index) => (
            <EditorialCard
              key={category.title}
              className={
                index === 0
                  ? ''
                  : 'border-[var(--border-soft)] bg-[var(--creative-alt)] text-[var(--text-primary)]'
              }
            >
              <p
                className={`${labelFont.className} theme-label text-[0.72rem] uppercase tracking-[0.22em]`}
              >
                Gallery
              </p>
              <h3
                className={`${displayFont.className} mt-4 text-2xl font-semibold tracking-[-0.02em]`}
              >
                {category.title}
              </h3>
              <p className='theme-muted mt-3 leading-8'>
                {category.description}
              </p>
            </EditorialCard>
          ))}
        </div>
      </section>

      <section className='theme-border grid gap-8 border-t pt-10 xl:grid-cols-[minmax(0,0.88fr)_minmax(0,1.08fr)]'>
        <SectionIntro
          label='Continue'
          title='More detail lives deeper in the site'
        />

        <EditorialCard variant='dashed' className='space-y-5'>
          <p className='theme-muted leading-8'>
            The work page goes deeper into professional experience, and the
            about page gives more context on how I approach frontend craft,
            visual work, and contact.
          </p>
          <div className='flex flex-wrap gap-3'>
            <Link
              className={`${homeLinkBase} theme-home-link-subtle`}
              href='/work'
            >
              Work page
            </Link>
            <Link
              className={`${homeLinkBase} theme-home-link-subtle`}
              href='/about'
            >
              About page
            </Link>
          </div>
        </EditorialCard>
      </section>
    </PageShell>
  );
}

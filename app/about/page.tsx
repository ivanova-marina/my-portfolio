import { ContactCard } from '@/components/content/ContactCard';
import type { ContactIconName } from '@/components/icons/ContactIcons';
import { PageIntro } from '@/components/content/PageIntro';
import { SectionIntro } from '@/components/content/SectionIntro';
import { PageShell } from '@/components/layout/PageShell';
import { EditorialCard } from '@/components/ui/EditorialCard';

type ContactItem = {
  icon: ContactIconName;
  label: string;
  value: string;
  href: string;
};

const frontendContactItems: ContactItem[] = [
  {
    icon: 'github',
    label: 'GitHub',
    value: 'ivanova-marina',
    href: 'https://github.com/ivanova-marina',
  },
  {
    icon: 'linkedin',
    label: 'LinkedIn',
    value: 'Marina Ivanova',
    href: 'https://www.linkedin.com/in/marina-ivanova-a0a04a164/',
  },
];

const artContactItems: ContactItem[] = [
  {
    icon: 'email',
    label: 'Art email',
    value: 'lemonduck.arts@gmail.com',
    href: 'mailto:lemonduck.arts@gmail.com',
  },
  {
    icon: 'instagram',
    label: 'Instagram',
    value: '@lemon_duck_art',
    href: 'https://www.instagram.com/lemon_duck_art',
  },
];

export default function AboutPage() {
  return (
    <PageShell width='standard'>
      <PageIntro
        label='About'
        title='A little more about me'
        description='I am a frontend developer based in Japan, working within a large-team consulting environment while exploring personal projects and illustration outside of work.'
      />

      <EditorialCard className='space-y-6'>
        <h2 className='text-2xl font-semibold tracking-tight'>How I work</h2>
        <p className='theme-muted leading-8'>
          I enjoy frontend work that sits close to both product thinking and
          visual detail. I care about interfaces that are clear, reliable, and
          pleasant to use, and I like working through the small decisions that
          make a product feel polished.
        </p>
        <p className='theme-muted leading-8'>
          Professionally, I have worked across product development, design
          systems, and internal tools. What ties those experiences together for
          me is an interest in structure, usability, and building things that
          feel thoughtful rather than just functional.
        </p>
        <p className='theme-muted leading-8'>
          Outside of work, I spend time on personal projects and drawing. Both
          give me space to keep exploring ideas, and both influence how I think
          about visual communication, craft, and the overall feel of an
          interface.
        </p>
      </EditorialCard>

      <section className='theme-border space-y-6 border-t pt-8'>
        <SectionIntro
          label='Contact'
          title='Find me online'
          description='I keep my frontend and art-related contact points separate, so it is easier to know where to reach me depending on the topic.'
        />

        <div className='grid gap-8'>
          <div className='space-y-4'>
            <h3 className='text-xl font-semibold tracking-tight'>
              Frontend developer
            </h3>
            <div className='grid gap-4'>
              {frontendContactItems.map((item) => (
                <ContactCard
                  key={item.label}
                  href={item.href}
                  icon={item.icon}
                  label={item.label}
                  value={item.value}
                />
              ))}
            </div>
          </div>

          <div className='space-y-4'>
            <h3 className='text-xl font-semibold tracking-tight'>
              Art-related
            </h3>
            <div className='grid gap-4'>
              {artContactItems.map((item) => (
                <ContactCard
                  key={item.label}
                  href={item.href}
                  icon={item.icon}
                  label={item.label}
                  value={item.value}
                />
              ))}
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}

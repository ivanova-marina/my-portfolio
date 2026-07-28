import { ContactCard } from '@/components/content/ContactCard';
import { PageIntro } from '@/components/content/PageIntro';
import { SectionIntro } from '@/components/content/SectionIntro';
import { PageShell } from '@/components/layout/PageShell';
import { EditorialCard } from '@/components/ui/EditorialCard';

const contactItems = [
  {
    label: 'GitHub',
    value: 'github.com/ivanova-marina',
    href: 'https://github.com/ivanova-marina',
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/marina-ivanova-a0a04a164',
    href: 'https://www.linkedin.com/in/marina-ivanova-a0a04a164/',
  },
  {
    label: 'Art email',
    value: 'lemonduck.arts@gmail.com',
    href: 'mailto:lemonduck.arts@gmail.com',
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
          description='You can find more of my work and background through the links below. For now, the email address listed here is specifically for art-related contact.'
        />

        <div className='grid gap-4'>
          {contactItems.map((item) => (
            <ContactCard
              key={item.label}
              href={item.href}
              label={item.label}
              value={item.value}
            />
          ))}
        </div>
      </section>
    </PageShell>
  );
}

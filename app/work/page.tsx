const professionalWork = [
  {
    title: 'International E-commerce Platform',
    stack: 'TypeScript, Next.js, Kotlin, Node.js, GraphQL',
    description: [
      'I worked on an international digital commerce platform focused on selling game titles and subscription-based products. Because of confidentiality, I cannot share the specific platform, but it was the kind of project that gave me a strong foundation in building production frontend experiences for real customers.',
      'I contributed to account and checkout-related flows, including profile management, payment method linking, purchase confirmation, and ongoing improvements to the buying experience. Alongside supporting existing features, I also worked on new ones across a frontend stack based on TypeScript and Next.js, while the backend evolved from Kotlin services to Node.js with GraphQL.',
    ],
  },
  {
    title: 'Design System for an Insurance Company',
    stack: 'Astro, Storybook',
    description: [
      'I worked on a design system for an insurance company as part of a website renewal project. My focus was on building a reusable component library and organizing it into a clear, structured catalog that could support consistent implementation across the site.',
      'The system was built with Astro and Storybook, and my work centered on creating components that could be reused in an AI-supported website development workflow. What I found especially interesting about this project was the balance between visual consistency, practical reuse, and thinking about components not just as isolated UI pieces, but as part of a broader system that other people and tools could work with.',
    ],
  },
  {
    title: 'Workplace Community Platform',
    stack: 'Flutter',
    description: [
      'I am currently working on a social-network-like platform that is used internally within the company and is also being developed with future client distribution in mind. The product includes profile creation, role and office information, topic-based posting, and other features centered around communication and visibility across an organization.',
      'My current work includes functionality for uploading files to user profiles and topics. The project has also given me experience working in a mixed frontend environment, with Flutter used as part of the frontend stack. Another interesting aspect of this work is the development process itself, which is strongly supported by an AI-assisted environment with agent-based tools for writing code, searching internal documentation, and helping with tasks such as issue creation. I find this especially interesting because it changes not only how features are built, but also how development workflows are structured and supported.',
    ],
  },
];

const personalProjects = [
  {
    title: 'Code Familiar',
    description:
      'TypeScript-based CLI agent for reviewing frontend pull requests.',
    url: 'https://github.com/ivanova-marina/code-familiar',
  },
  {
    title: 'Bonk Board',
    description:
      'A simple NPC HP tracker for DnD and other TTRPG game sessions.',
    status: 'Ongoing',
    url: 'https://github.com/ivanova-marina/bonk-board',
  },
  {
    title: 'Mystic Dice',
    status: 'Ongoing',
    description: 'A fun little dice-rolling app built with React Three Fiber.',
    url: 'https://github.com/ivanova-marina/mystic-dice',
  },
];

function formatProjectStatus(status: string) {
  const normalizedStatus = status.trim().toLowerCase();

  if (normalizedStatus === 'ongoing') {
    return 'In Development';
  }

  return status;
}

export default function WorkPage() {
  return (
    <main className='flex-1'>
      <div className='mx-auto flex w-full max-w-5xl flex-col gap-12 px-6 py-10 sm:px-10 lg:px-16 lg:py-14'>
        <header className='space-y-4 border-b border-white/10 pb-6'>
          <p className='text-sm uppercase tracking-[0.3em] text-white/55'>
            Work
          </p>
          <h1 className='text-4xl font-semibold tracking-tight sm:text-5xl'>
            Professional work and personal projects
          </h1>
          <p className='max-w-3xl text-lg leading-8 text-white/70'>
            I split my work into two parts: professional frontend work and
            personal projects. My professional experience comes from working in
            product and consulting environments, while my personal projects give
            me space to explore ideas more freely through code.
          </p>
          <p className='max-w-3xl leading-8 text-white/70'>
            My professional work and personal projects come from different
            contexts, but both reflect the same interest: building frontend
            experiences that are clear, thoughtful, and well-crafted.
          </p>
        </header>

        <section className='space-y-8'>
          <div className='space-y-3'>
            <p className='text-sm uppercase tracking-[0.3em] text-white/55'>
              Professional Work
            </p>
            <h2 className='text-3xl font-semibold tracking-tight'>
              Professional frontend experience
            </h2>
          </div>

          <div className='grid gap-5'>
            {professionalWork.map((item) => (
              <article
                key={item.title}
                className='rounded-3xl border border-white/10 p-6'
              >
                <h3 className='text-2xl font-semibold tracking-tight'>
                  {item.title}
                </h3>
                <p className='mt-3 text-sm uppercase tracking-[0.2em] text-white/45'>
                  Stack: {item.stack}
                </p>
                <div className='mt-4 space-y-4'>
                  {item.description.map((paragraph) => (
                    <p key={paragraph} className='leading-8 text-white/70'>
                      {paragraph}
                    </p>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className='space-y-8 border-t border-white/10 pt-8'>
          <div className='space-y-3'>
            <p className='text-sm uppercase tracking-[0.3em] text-white/55'>
              Personal Projects
            </p>
            <h2 className='text-3xl font-semibold tracking-tight'>
              Ongoing experiments and side projects
            </h2>
            <p className='max-w-3xl leading-8 text-white/70'>
              Alongside my professional work, I also build personal projects in
              my free time. These projects are a space for experimentation,
              learning, and exploring ideas that interest me outside of client
              and company work.
            </p>
            <p className='max-w-3xl leading-8 text-white/70'>
              Some of them are still ongoing, but together they reflect the
              kinds of interfaces, interactions, and frontend challenges I enjoy
              working on.
            </p>
          </div>

          <div className='grid gap-5 md:grid-cols-3'>
            {personalProjects.map((item, index) => (
              <article
                key={`${item.title}-${index}`}
                className='rounded-3xl border border-dashed border-white/20 p-6'
              >
                <p className='text-sm uppercase tracking-[0.2em] text-white/45'>
                  {item.url ? 'GitHub' : 'Placeholder'}
                </p>
                {item.status ? (
                  <p className='mt-3 inline-flex w-fit rounded-full border border-white/15 px-3 py-1 text-xs font-medium uppercase tracking-[0.18em] text-white/70'>
                    {formatProjectStatus(item.status)}
                  </p>
                ) : null}
                <h3 className='mt-3 text-xl font-semibold'>{item.title}</h3>
                <p className='mt-3 leading-7 text-white/70'>
                  {item.description}
                </p>
                {item.url ? (
                  <a
                    className='mt-4 inline-flex text-sm font-medium underline underline-offset-4'
                    href={item.url}
                    target='_blank'
                    rel='noreferrer'
                  >
                    View on GitHub
                  </a>
                ) : null}
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}

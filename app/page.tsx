import Link from "next/link";

const skillHighlights = [
  {
    title: "UI implementation",
    description:
      "I enjoy turning product and visual ideas into interfaces that feel clear, stable, and considered in the details.",
  },
  {
    title: "Design systems",
    description:
      "I like working with reusable components, structured patterns, and the kinds of decisions that make interfaces easier to scale.",
  },
  {
    title: "Product thinking",
    description:
      "I care about how people move through a product, especially around flows where clarity and trust matter.",
  },
  {
    title: "AI-assisted workflows",
    description:
      "I am interested in how AI-supported development changes implementation, documentation search, and day-to-day engineering work.",
  },
];

const workingAreas = [
  "TypeScript",
  "Next.js",
  "React",
  "Storybook",
  "Astro",
  "GraphQL",
  "Flutter",
  "Design systems",
  "Product UI",
];

const experienceContexts = [
  {
    title: "Digital commerce",
    description:
      "Account, payment, and purchase-related flows where usability and trust are especially important.",
  },
  {
    title: "Systemized UI work",
    description:
      "Reusable component libraries and structured interface foundations designed for consistency and long-term use.",
  },
  {
    title: "Internal platforms",
    description:
      "Practical tools that support communication, visibility, and day-to-day workflows inside organizations.",
  },
];

const creativeCategories = [
  {
    title: "Original work",
    description:
      "Personal pieces where I explore visual ideas more freely and develop my own voice.",
  },
  {
    title: "Studies",
    description:
      "Practice-based work focused on observation, improvement, and understanding how images are built.",
  },
];

const links = [
  {
    label: "GitHub",
    href: "https://github.com/ivanova-marina",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/marina-ivanova-a0a04a164/",
  },
];

export default function Home() {
  return (
    <main className="flex-1">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-20 px-6 py-10 sm:px-10 lg:px-16 lg:py-14">
        <header className="flex flex-col gap-6 border-b border-white/10 pb-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-white/55">
                Portfolio
              </p>
              <h1 className="mt-2 text-2xl font-semibold tracking-tight">
                Marina Ivanova
              </h1>
            </div>

            <nav aria-label="Primary" className="flex flex-wrap gap-3 text-sm">
              <Link className="rounded-full border border-white/10 px-4 py-2" href="/">
                Home
              </Link>
              <Link
                className="rounded-full border border-white/10 px-4 py-2"
                href="/work"
              >
                Work
              </Link>
              <Link className="rounded-full border border-white/10 px-4 py-2" href="/art">
                Art
              </Link>
              <Link
                className="rounded-full border border-white/10 px-4 py-2"
                href="/about"
              >
                About
              </Link>
            </nav>
          </div>
        </header>

        <section className="grid gap-10 lg:grid-cols-[minmax(0,1.55fr)_minmax(280px,0.9fr)] lg:items-start">
          <div className="space-y-6">
            <p className="text-sm uppercase tracking-[0.3em] text-white/55">
              Frontend developer based in Japan
            </p>
            <h2 className="max-w-4xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
              I build frontend experiences with equal attention to structure,
              usability, and visual feel.
            </h2>
            <p className="max-w-2xl text-lg leading-8 text-white/70">
              My work sits across product interfaces, design systems, and
              internal tools. I am especially interested in the small decisions
              that make products feel clear, dependable, and well-crafted.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                className="rounded-full border border-white bg-white px-5 py-3 text-sm font-medium text-black"
                href="/work"
              >
                Explore my work
              </Link>
              <Link
                className="rounded-full border border-white/10 px-5 py-3 text-sm font-medium"
                href="/about"
              >
                Read more about me
              </Link>
            </div>
          </div>

          <aside className="space-y-4 rounded-3xl border border-white/10 p-6">
            <p className="text-sm font-medium uppercase tracking-[0.25em] text-white/55">
              Focus
            </p>
            <ul className="space-y-3 text-sm leading-7 text-white/70">
              <li>Product-minded frontend implementation</li>
              <li>Design systems and reusable UI patterns</li>
              <li>Interfaces shaped by visual sensitivity</li>
              <li>Creative practice through personal art</li>
            </ul>
          </aside>
        </section>

        <section className="space-y-8">
          <div className="space-y-3">
            <p className="text-sm uppercase tracking-[0.3em] text-white/55">
              Strengths
            </p>
            <h2 className="text-3xl font-semibold tracking-tight">
              What I bring to frontend work
            </h2>
            <p className="max-w-3xl text-white/70">
              These are the areas I care about most when I build interfaces and
              the kinds of frontend work I am most drawn to.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {skillHighlights.map((highlight) => (
              <article
                key={highlight.title}
                className="flex h-full flex-col gap-4 rounded-3xl border border-white/10 p-6"
              >
                <p className="text-sm uppercase tracking-[0.2em] text-white/45">
                  Focus area
                </p>
                <h3 className="text-xl font-semibold">{highlight.title}</h3>
                <p className="leading-7 text-white/70">
                  {highlight.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]">
          <div className="space-y-3">
            <p className="text-sm uppercase tracking-[0.3em] text-white/55">
              Context
            </p>
            <h2 className="text-3xl font-semibold tracking-tight">
              Experience across different product spaces
            </h2>
            <p className="text-white/70">
              My projects are not all the same, but they share a common thread:
              thoughtful frontend work that supports real users and real
              product needs.
            </p>
          </div>

          <div className="grid gap-5">
            {experienceContexts.map((context) => (
              <article
                key={context.title}
                className="rounded-3xl border border-white/10 p-6"
              >
                <h3 className="text-xl font-semibold">{context.title}</h3>
                <p className="mt-3 leading-7 text-white/70">
                  {context.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)]">
          <div className="space-y-3">
            <p className="text-sm uppercase tracking-[0.3em] text-white/55">
              Toolkit
            </p>
            <h2 className="text-3xl font-semibold tracking-tight">
              Technologies and working areas
            </h2>
            <p className="text-white/70">
              The tools change depending on the project, but these are the
              technologies and themes that show up most often in my work.
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 p-6">
            <div className="flex flex-wrap gap-3">
              {workingAreas.map((area) => (
                <span
                  key={area}
                  className="rounded-full border border-white/10 px-4 py-2 text-sm text-white/70"
                >
                  {area}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]">
          <div className="space-y-3">
            <p className="text-sm uppercase tracking-[0.3em] text-white/55">
              Creative Practice
            </p>
            <h2 className="text-3xl font-semibold tracking-tight">
              Art shapes how I think visually
            </h2>
            <p className="text-white/70">
              Drawing is not separate from how I approach frontend work. It
              sharpens my sense of composition, detail, and overall atmosphere.
            </p>
            <Link className="text-sm font-medium underline underline-offset-4" href="/art">
              Visit the art page
            </Link>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {creativeCategories.map((category) => (
              <article
                key={category.title}
                className="rounded-3xl border border-dashed border-white/20 p-6"
              >
                <p className="text-sm uppercase tracking-[0.2em] text-white/45">
                  Gallery
                </p>
                <h3 className="mt-3 text-xl font-semibold">{category.title}</h3>
                <p className="mt-3 leading-7 text-white/70">
                  {category.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="grid gap-6 border-t border-white/10 pt-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
          <div className="space-y-3">
            <p className="text-sm uppercase tracking-[0.3em] text-white/55">
              Elsewhere
            </p>
            <h2 className="text-3xl font-semibold tracking-tight">
              More background and links
            </h2>
          </div>

          <div className="space-y-5 rounded-3xl border border-white/10 p-6">
            <p className="leading-8 text-white/70">
              If you want a fuller picture, the work page goes deeper into my
              professional experience, while the about page gives more context
              on how I approach frontend craft and visual work.
            </p>
            <div className="flex flex-wrap gap-3 text-sm font-medium">
              <Link className="rounded-full border border-white/10 px-4 py-2" href="/work">
                Work page
              </Link>
              <Link className="rounded-full border border-white/10 px-4 py-2" href="/about">
                About page
              </Link>
              {links.map((link) => (
                <a
                  key={link.label}
                  className="rounded-full border border-white/10 px-4 py-2"
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

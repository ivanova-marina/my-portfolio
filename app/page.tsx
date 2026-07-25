export default function Home() {
  const featuredWork = [
    {
      title: "Professional Experience",
      description:
        "Frontend and product engineering work in a consulting environment, with a focus on reliable and user-friendly interfaces.",
      href: "/work",
      linkLabel: "View work",
    },
    {
      title: "GitHub Projects",
      description:
        "Ongoing personal projects and experiments that reflect what I enjoy building outside of work.",
      href: "https://github.com/",
      linkLabel: "See projects",
    },
    {
      title: "Frontend Focus",
      description:
        "Interested in UI implementation, usability, and the product details that make interfaces feel polished.",
      href: "/about",
      linkLabel: "Learn more",
    },
  ];

  const artPlaceholders = [
    "Artwork 01",
    "Artwork 02",
    "Artwork 03",
    "Artwork 04",
  ];

  return (
    <main className="flex-1">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-20 px-6 py-10 sm:px-10 lg:px-16 lg:py-14">
        <header className="flex flex-col gap-6 border-b border-white/10 pb-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-white/55">
                Portfolio Wireframe
              </p>
              <h1 className="mt-2 text-2xl font-semibold tracking-tight">
                Frontend Developer
              </h1>
            </div>

            <nav aria-label="Primary" className="flex flex-wrap gap-3 text-sm">
              <a className="rounded-full border border-white/10 px-4 py-2" href="/">
                Home
              </a>
              <a
                className="rounded-full border border-white/10 px-4 py-2"
                href="/work"
              >
                Work
              </a>
              <a className="rounded-full border border-white/10 px-4 py-2" href="/art">
                Art
              </a>
              <a
                className="rounded-full border border-white/10 px-4 py-2"
                href="/about"
              >
                About
              </a>
              <a
                className="rounded-full border border-white/10 px-4 py-2"
                href="/contact"
              >
                Contact
              </a>
            </nav>
          </div>
        </header>

        <section className="grid gap-10 lg:grid-cols-[minmax(0,1.6fr)_minmax(280px,0.9fr)] lg:items-start">
          <div className="space-y-6">
            <p className="text-sm uppercase tracking-[0.3em] text-white/55">
              Product Engineering Specialist at Accenture Japan
            </p>
            <h2 className="max-w-3xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
              Building thoughtful web experiences with a visual eye.
            </h2>
            <p className="max-w-2xl text-lg leading-8 text-white/70">
              I work on frontend development professionally, and in my free
              time I explore personal projects and illustration. This site is a
              place to share both my professional work and the creative work
              that shapes how I think visually.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                className="rounded-full border border-white bg-white px-5 py-3 text-sm font-medium text-black"
                href="/work"
              >
                View my work
              </a>
              <a
                className="rounded-full border border-white/10 px-5 py-3 text-sm font-medium"
                href="/art"
              >
                See my art
              </a>
            </div>
          </div>

          <aside className="space-y-4 rounded-3xl border border-white/10 p-6">
            <p className="text-sm font-medium uppercase tracking-[0.25em] text-white/55">
              Snapshot
            </p>
            <ul className="space-y-3 text-sm text-white/70">
              <li>Based in Japan</li>
              <li>Frontend developer</li>
              <li>Product-minded</li>
              <li>Illustration as a hobby</li>
            </ul>
          </aside>
        </section>

        <section className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
          <div className="space-y-4">
            <p className="text-sm uppercase tracking-[0.3em] text-white/55">
              About Preview
            </p>
            <h2 className="text-3xl font-semibold tracking-tight">
              A bit about me
            </h2>
          </div>

          <div className="space-y-5 rounded-3xl border border-white/10 p-6">
            <p className="leading-8 text-white/70">
              I work in frontend development in a corporate environment,
              focusing on building usable, polished products as part of a wider
              team. Outside of work, I enjoy creating personal projects and
              drawing, which gives me another way to explore visual ideas and
              craft.
            </p>
            <a className="text-sm font-medium underline underline-offset-4" href="/about">
              More about me
            </a>
          </div>
        </section>

        <section className="space-y-8">
          <div className="space-y-3">
            <p className="text-sm uppercase tracking-[0.3em] text-white/55">
              Work Preview
            </p>
            <h2 className="text-3xl font-semibold tracking-tight">
              Selected Work
            </h2>
            <p className="max-w-2xl text-white/70">
              A selection of professional experience and personal projects.
            </p>
          </div>

          <div className="grid gap-5 lg:grid-cols-3">
            {featuredWork.map((item) => (
              <article
                key={item.title}
                className="flex h-full flex-col gap-4 rounded-3xl border border-white/10 p-6"
              >
                <p className="text-sm uppercase tracking-[0.2em] text-white/45">
                  Featured
                </p>
                <h3 className="text-xl font-semibold">{item.title}</h3>
                <p className="flex-1 leading-7 text-white/70">
                  {item.description}
                </p>
                <a
                  className="text-sm font-medium underline underline-offset-4"
                  href={item.href}
                >
                  {item.linkLabel}
                </a>
              </article>
            ))}
          </div>
        </section>

        <section className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]">
          <div className="space-y-3">
            <p className="text-sm uppercase tracking-[0.3em] text-white/55">
              Art Preview
            </p>
            <h2 className="text-3xl font-semibold tracking-tight">
              Art &amp; Illustration
            </h2>
            <p className="text-white/70">
              Drawing is an important part of how I think visually. This section
              is a place to collect and share personal artwork, sketches, and
              finished pieces.
            </p>
            <a className="text-sm font-medium underline underline-offset-4" href="/art">
              Visit art page
            </a>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {artPlaceholders.map((item) => (
              <div
                key={item}
                className="flex aspect-[4/3] items-end rounded-3xl border border-dashed border-white/20 p-4 text-sm uppercase tracking-[0.2em] text-white/45"
              >
                {item}
              </div>
            ))}
          </div>
        </section>

        <section className="grid gap-6 border-t border-white/10 pt-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
          <div className="space-y-3">
            <p className="text-sm uppercase tracking-[0.3em] text-white/55">
              Contact Preview
            </p>
            <h2 className="text-3xl font-semibold tracking-tight">
              Find me online
            </h2>
          </div>

          <div className="space-y-5 rounded-3xl border border-white/10 p-6">
            <p className="leading-8 text-white/70">
              You can find more of my work on GitHub, or get in touch through
              LinkedIn or email. I am not currently open for commissions, but
              this is where I share my work.
            </p>
            <div className="flex flex-wrap gap-3 text-sm font-medium">
              <a className="rounded-full border border-white/10 px-4 py-2" href="https://github.com/">
                GitHub
              </a>
              <a className="rounded-full border border-white/10 px-4 py-2" href="/">
                LinkedIn
              </a>
              <a
                className="rounded-full border border-white/10 px-4 py-2"
                href="mailto:hello@example.com"
              >
                Email
              </a>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

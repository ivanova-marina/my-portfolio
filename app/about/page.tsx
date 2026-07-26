const contactItems = [
  {
    label: "GitHub",
    value: "github.com/ivanova-marina",
    href: "https://github.com/ivanova-marina",
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/marina-ivanova-a0a04a164",
    href: "https://www.linkedin.com/in/marina-ivanova-a0a04a164/",
  },
  {
    label: "Art email",
    value: "lemonduck.arts@gmail.com",
    href: "mailto:lemonduck.arts@gmail.com",
  },
];

export default function AboutPage() {
  return (
    <main className="flex-1">
      <div className="mx-auto flex w-full max-w-4xl flex-col gap-12 px-6 py-10 sm:px-10 lg:px-16 lg:py-14">
        <header className="space-y-4 border-b border-white/10 pb-6">
          <p className="text-sm uppercase tracking-[0.3em] text-white/55">
            About
          </p>
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
            A little more about me
          </h1>
          <p className="max-w-3xl text-lg leading-8 text-white/70">
            I am a frontend developer based in Japan, working within a
            large-team consulting environment while exploring personal projects
            and illustration outside of work.
          </p>
        </header>

        <section className="space-y-6 rounded-3xl border border-white/10 p-6">
          <h2 className="text-2xl font-semibold tracking-tight">How I work</h2>
          <p className="leading-8 text-white/70">
            I enjoy frontend work that sits close to both product thinking and
            visual detail. I care about interfaces that are clear, reliable,
            and pleasant to use, and I like working through the small decisions
            that make a product feel polished.
          </p>
          <p className="leading-8 text-white/70">
            Professionally, I have worked across product development, design
            systems, and internal tools. What ties those experiences together
            for me is an interest in structure, usability, and building things
            that feel thoughtful rather than just functional.
          </p>
          <p className="leading-8 text-white/70">
            Outside of work, I spend time on personal projects and drawing.
            Both give me space to keep exploring ideas, and both influence how
            I think about visual communication, craft, and the overall feel of
            an interface.
          </p>
        </section>

        <section className="space-y-6 border-t border-white/10 pt-8">
          <div className="space-y-3">
            <p className="text-sm uppercase tracking-[0.3em] text-white/55">
              Contact
            </p>
            <h2 className="text-3xl font-semibold tracking-tight">
              Find me online
            </h2>
            <p className="leading-8 text-white/70">
              You can find more of my work and background through the links
              below. For now, the email address listed here is specifically for
              art-related contact.
            </p>
          </div>

          <div className="grid gap-4">
            {contactItems.map((item) => (
              <article
                key={item.label}
                className="rounded-3xl border border-white/10 p-6"
              >
                <p className="text-sm uppercase tracking-[0.2em] text-white/45">
                  {item.label}
                </p>
                <a
                  className="mt-3 inline-flex text-lg text-white/70 underline underline-offset-4"
                  href={item.href}
                  target={item.href.startsWith("mailto:") ? undefined : "_blank"}
                  rel={item.href.startsWith("mailto:") ? undefined : "noreferrer"}
                >
                  {item.value}
                </a>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}

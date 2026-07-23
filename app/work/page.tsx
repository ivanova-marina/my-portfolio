const workHighlights = [
  {
    title: "Professional Experience",
    description:
      "A place to describe the kinds of frontend and product engineering work you handle in a consulting environment.",
  },
  {
    title: "Selected Achievements",
    description:
      "Use this section for outcomes you are proud of, such as improving usability, shipping features, or supporting a product team.",
  },
  {
    title: "Personal Projects",
    description:
      "Feature a few ongoing GitHub projects here once you decide which ones best represent your interests and strengths.",
  },
];

export default function WorkPage() {
  return (
    <main className="flex-1">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-12 px-6 py-10 sm:px-10 lg:px-16 lg:py-14">
        <header className="space-y-4 border-b border-black/10 pb-6">
          <p className="text-sm uppercase tracking-[0.3em] text-black/55">
            Work
          </p>
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
            Professional work and selected projects
          </h1>
          <p className="max-w-3xl text-lg leading-8 text-black/70">
            This page will collect a mix of professional experience, selected
            achievements, and personal projects. It can stay high-level where
            company work is confidential, while still showing how you think and
            what kind of frontend work you do.
          </p>
        </header>

        <section className="grid gap-5 md:grid-cols-3">
          {workHighlights.map((item) => (
            <article
              key={item.title}
              className="rounded-3xl border border-black/10 p-6"
            >
              <h2 className="text-xl font-semibold">{item.title}</h2>
              <p className="mt-3 leading-7 text-black/70">{item.description}</p>
            </article>
          ))}
        </section>

        <section className="rounded-3xl border border-dashed border-black/20 p-6">
          <p className="text-sm uppercase tracking-[0.2em] text-black/45">
            Placeholder Notes
          </p>
          <ul className="mt-4 space-y-3 text-black/70">
            <li>Add 2-3 professional case-study style entries.</li>
            <li>Link 2-4 GitHub projects you want to feature.</li>
            <li>Keep descriptions focused on problems, decisions, and outcomes.</li>
          </ul>
        </section>
      </div>
    </main>
  );
}

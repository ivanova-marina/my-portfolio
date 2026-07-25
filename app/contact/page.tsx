const contactItems = [
  {
    label: "GitHub",
    value: "Add your GitHub profile link here",
  },
  {
    label: "LinkedIn",
    value: "Add your LinkedIn profile link here",
  },
  {
    label: "Email",
    value: "Add your preferred contact email here",
  },
];

export default function ContactPage() {
  return (
    <main className="flex-1">
      <div className="mx-auto flex w-full max-w-4xl flex-col gap-12 px-6 py-10 sm:px-10 lg:px-16 lg:py-14">
        <header className="space-y-4 border-b border-white/10 pb-6">
          <p className="text-sm uppercase tracking-[0.3em] text-white/55">
            Contact
          </p>
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
            Find me online
          </h1>
          <p className="max-w-3xl text-lg leading-8 text-white/70">
            This page can stay simple. A few clear ways to reach you or find
            more of your work is enough for the first version.
          </p>
        </header>

        <section className="grid gap-4">
          {contactItems.map((item) => (
            <article
              key={item.label}
              className="rounded-3xl border border-white/10 p-6"
            >
              <p className="text-sm uppercase tracking-[0.2em] text-white/45">
                {item.label}
              </p>
              <p className="mt-3 text-lg text-white/70">{item.value}</p>
            </article>
          ))}
        </section>

        <section className="rounded-3xl border border-dashed border-white/20 p-6">
          <p className="leading-8 text-white/70">
            If you do not want to invite commissions yet, you can simply keep
            this page focused on professional contact and public profiles.
          </p>
        </section>
      </div>
    </main>
  );
}

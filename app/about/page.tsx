export default function AboutPage() {
  return (
    <main className="flex-1">
      <div className="mx-auto flex w-full max-w-4xl flex-col gap-12 px-6 py-10 sm:px-10 lg:px-16 lg:py-14">
        <header className="space-y-4 border-b border-black/10 pb-6">
          <p className="text-sm uppercase tracking-[0.3em] text-black/55">
            About
          </p>
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
            A little more about me
          </h1>
          <p className="max-w-3xl text-lg leading-8 text-black/70">
            I am a frontend developer working at Accenture Japan as a Product
            Engineering Specialist. Professionally, I focus on product-minded
            frontend work; personally, I explore ideas through side projects and
            illustration.
          </p>
        </header>

        <section className="space-y-6 rounded-3xl border border-black/10 p-6">
          <h2 className="text-2xl font-semibold tracking-tight">Current shape</h2>
          <p className="leading-8 text-black/70">
            This page can eventually hold your longer-form introduction, your
            working style, what kinds of products you enjoy building, and how
            your interest in drawing connects to your visual sensibility as a
            frontend developer.
          </p>
          <ul className="space-y-3 text-black/70">
            <li>Frontend development in a professional team environment</li>
            <li>Interest in usability, polish, and product details</li>
            <li>Personal projects and illustration outside of work</li>
          </ul>
        </section>
      </div>
    </main>
  );
}

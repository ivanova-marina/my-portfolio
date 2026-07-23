const galleryPlaceholders = [
  "Artwork 01",
  "Artwork 02",
  "Artwork 03",
  "Artwork 04",
  "Artwork 05",
  "Artwork 06",
];

export default function ArtPage() {
  return (
    <main className="flex-1">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-12 px-6 py-10 sm:px-10 lg:px-16 lg:py-14">
        <header className="space-y-4 border-b border-black/10 pb-6">
          <p className="text-sm uppercase tracking-[0.3em] text-black/55">
            Art
          </p>
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
            Art and illustration
          </h1>
          <p className="max-w-3xl text-lg leading-8 text-black/70">
            This page is a home for your drawings, sketches, and finished
            pieces. It gives your creative work its own space while still
            feeling connected to the rest of your portfolio.
          </p>
        </header>

        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {galleryPlaceholders.map((item) => (
            <div
              key={item}
              className="flex aspect-[4/5] items-end rounded-3xl border border-dashed border-black/20 p-4 text-sm uppercase tracking-[0.2em] text-black/45"
            >
              {item}
            </div>
          ))}
        </section>

        <section className="rounded-3xl border border-dashed border-black/20 p-6">
          <p className="text-sm uppercase tracking-[0.2em] text-black/45">
            Placeholder Notes
          </p>
          <ul className="mt-4 space-y-3 text-black/70">
            <li>Start with 6-12 pieces you feel comfortable showing.</li>
            <li>Later we can add categories, captions, or a lightbox.</li>
            <li>No commissions messaging is needed unless you want it.</li>
          </ul>
        </section>
      </div>
    </main>
  );
}

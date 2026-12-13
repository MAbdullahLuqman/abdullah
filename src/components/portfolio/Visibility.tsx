export function Visibility() {
  return (
    <section className="bg-ink px-6 pb-24 pt-8 md:pb-32">
      <div className="mx-auto max-w-6xl border-t border-paper/15 pt-10">
        <p className="text-xs uppercase tracking-[0.2em] text-flame">Search visibility</p>
        <h2 className="mt-6 max-w-3xl font-display text-[clamp(2rem,4.6vw,3.6rem)] leading-[1.05] tracking-tight text-paper">
          Helping the right people find the product.
        </h2>
        <div className="mt-12 grid gap-10 md:grid-cols-2 md:gap-16">
          <div>
            <h3 className="font-display text-3xl text-paper">Pitchside AI</h3>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-paper/65">
              I improved Pitchside&rsquo;s visibility with pages built around the questions players
              and teams ask before choosing a football recording app. People also discovered the
              product through AI tools.
            </p>
            <div className="mt-8 grid grid-cols-2 gap-6 border-t border-paper/15 pt-6">
              <div>
                <p className="font-display text-4xl text-paper">2.4k</p>
                <p className="mt-1 text-sm text-paper/60">active users</p>
              </div>
              <div>
                <p className="font-display text-4xl text-paper">1.4k</p>
                <p className="mt-1 text-sm text-paper/60">from Google organic</p>
              </div>
              <div>
                <p className="font-display text-4xl text-paper">200+</p>
                <p className="mt-1 text-sm text-paper/60">signups through the site</p>
              </div>
            </div>
          </div>
          <div>
            <h3 className="font-display text-3xl text-paper">drifty</h3>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-paper/65">
              I worked on improving drifty&rsquo;s search visibility, connecting buyer questions to
              pages that make the product easier to discover and understand.
            </p>
            <div className="mt-8 grid grid-cols-2 gap-6 border-t border-paper/15 pt-6">
              <div>
                <p className="font-display text-4xl text-paper">21,700</p>
                <p className="mt-1 text-sm text-paper/60">nonbranded impressions</p>
              </div>
              <div>
                <p className="font-display text-4xl text-paper">27</p>
                <p className="mt-1 text-sm text-paper/60">clicks</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

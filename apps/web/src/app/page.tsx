export default function PublicHome() {
  return (
    <main className="shell">
      <section className="panel" aria-labelledby="site-title">
        <div className="brand">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/logo.svg" alt="PMPGenius" />
        </div>
        <p className="eyebrow">DEVELOPMENT SHELL</p>
        <h1 id="site-title">
          Practice project decisions, not memorized answers.
        </h1>
        <p>
          An independent, exam-versioned learning platform being prepared for an
          updated certification experience. Product claims, pricing, accounts,
          and external services are not part of this bootstrap.
        </p>
        <div className="status" role="status">
          <span aria-hidden="true" className="statusDot" />
          Public website workspace ready
        </div>
      </section>
    </main>
  );
}

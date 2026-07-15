export default function AdminHome() {
  return (
    <main className="shell">
      <section className="panel" aria-labelledby="admin-title">
        <div className="brand">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/logo.svg" alt="PMPGenius Admin" />
        </div>
        <p className="eyebrow">INTERNAL ADMINISTRATION</p>
        <h1 id="admin-title">Administration workspace ready</h1>
        <p>
          The App Router workspace is running. Authentication, content authoring
          and review workflows, and publishing controls are intentionally not
          connected in this bootstrap.
        </p>
        <div className="status" role="status">
          <span aria-hidden="true" className="statusDot" />
          Bootstrap verified locally
        </div>
      </section>
    </main>
  );
}

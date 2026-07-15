import { colors } from '@pmpgenius/design-tokens';
import type { CSSProperties } from 'react';

export default function AdminHome() {
  const style = { '--brand-color': colors.brand[600] } as CSSProperties;

  return (
    <main className="shell" style={style}>
      <section className="panel" aria-labelledby="admin-title">
        <p className="eyebrow">INTERNAL ADMINISTRATION</p>
        <h1 id="admin-title">Administration shell ready</h1>
        <p>
          The App Router workspace is running. Authentication, content
          workflows, and publishing controls are intentionally not connected.
        </p>
        <div className="status" role="status">
          <span aria-hidden="true" className="statusDot" />
          Bootstrap verified locally
        </div>
      </section>
    </main>
  );
}

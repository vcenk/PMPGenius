import { colors } from '@pmpgenius/design-tokens';
import type { CSSProperties } from 'react';

export default function PublicHome() {
  const style = { '--brand-color': colors.brand[600] } as CSSProperties;

  return (
    <main className="shell" style={style}>
      <section className="panel" aria-labelledby="site-title">
        <p className="eyebrow">DEVELOPMENT SHELL</p>
        <h1 id="site-title">
          Practice project decisions, not memorized answers.
        </h1>
        <p>
          This independent learning platform is being prepared for an updated
          exam experience. Product claims, pricing, accounts, and external
          services are not part of this bootstrap.
        </p>
        <div className="status" role="status">
          <span aria-hidden="true" className="statusDot" />
          Public website workspace ready
        </div>
      </section>
    </main>
  );
}

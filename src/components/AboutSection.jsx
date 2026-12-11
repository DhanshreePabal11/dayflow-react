export function AboutSection({ onResetDemoData }) {
  return (
    <section className="panel" aria-labelledby="about-heading">
      <div className="section-head">
        <h1 id="about-heading">About This Website</h1>
        <p className="muted">
          Dayflow is a lightweight React + Vite application built entirely on the frontend.
        </p>
      </div>

      <div className="about-grid">
        <div className="about-card">
          <h2>Zero Backend Required</h2>
          <p>
            All tasks, notes, and theme preferences are stored directly in your browser using
            <code> localStorage</code>, so the site works offline or on any static host.
          </p>
        </div>
        <div className="about-card">
          <h2>Clean Component Structure</h2>
          <p>
            Built with standard React hooks (<code>useState</code>, <code>useEffect</code>) and
            modular components inside <code>src/components</code>, making it easy to customize.
          </p>
        </div>
        <div className="about-card">
          <h2>Deploy Anywhere</h2>
          <p>
            Run <code>npm run build</code> to generate a static <code>dist/</code> folder ready
            for Vercel, Netlify, GitHub Pages, or Cloudflare Pages.
          </p>
        </div>
      </div>

      <div className="about-footer">
        <button type="button" className="btn-ghost" onClick={onResetDemoData}>
          Restore Sample Data
        </button>
      </div>
    </section>
  );
}


import Link from 'next/link'
import Planner from '../../Planner'

export const metadata = {
  title: 'Workflow portfolio',
  description: 'A Next.js portfolio with an interactive event-planning example.',
}

export default function Portfolio() {
  return <article className="case-study">
    <Link href="/#projects">← Personal projects</Link>
    <header className="case-hero">
      <small>Personal project · Next.js / TypeScript</small>
      <h1>Workflow portfolio<span>.</span></h1>
      <p>A portfolio for presenting professional experience and personal work. Its event planner is a small, original example of clear feedback in an interactive flow.</p>
      <a href="https://github.com/Utkarsh601/UpdatedPortfolio/tree/feature/workflow-ui">View source code ↗</a>
    </header>
    <div className="case-body">
      <nav className="case-index" aria-label="On this page">
        <a href="#portfolio-demo">Try the example</a>
        <a href="#portfolio-decision">Design decision</a>
        <a href="#portfolio-structure">Page structure</a>
      </nav>
      <div>
        <section id="portfolio-demo">
          <h2>Try the example</h2>
          <p>The event planner checks whether a venue and a date are booked before an invitation is ready. Select the steps, then press “Test invitation” to see what is missing. This example sends no invitation.</p>
          <Planner />
        </section>
        <section id="portfolio-decision">
          <h2>Design decision</h2>
          <p>The result is calculated from the current step selections. Changing a selection clears the previous result, so an earlier “ready” message cannot remain after a requirement changes.</p>
        </section>
        <section id="portfolio-structure">
          <h2>Page structure</h2>
          <p>The portfolio pages render on the server. The planner is a client component because it responds to clicks. Its controls expose their pressed state and announce the result to screen readers.</p>
        </section>
      </div>
    </div>
    <Link className="next-case" href="/projects/notizen">Next project · Notizen →</Link>
  </article>
}

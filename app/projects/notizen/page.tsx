import Link from 'next/link'

export const metadata = {
  title: 'Notizen',
  description: 'A personal note-taking app with search, tags and pinned notes.',
}

export default function Notizen() {
  return <article className="case-study">
    <Link href="/#projects">← Personal projects</Link>
    <header className="case-hero">
      <small>Personal project · React / Express / MongoDB</small>
      <h1>Notizen<span>.</span></h1>
      <p>A note-taking app for writing, organizing and finding notes. I built the React interface and an Express API backed by MongoDB.</p>
      <a href="https://github.com/Utkarsh601/NoteApp">View source code ↗</a>
    </header>
    <div className="case-body">
      <nav className="case-index" aria-label="On this page">
        <a href="#notizen-features">What it does</a>
        <a href="#notizen-build">How it works</a>
        <a href="#notizen-next">Planned improvements</a>
      </nav>
      <div>
        <section id="notizen-features">
          <h2>What it does</h2>
          <p>Users can create, edit and delete notes, then find them through search. Tags group related notes, and pinning keeps important notes easy to reach.</p>
        </section>
        <section id="notizen-build">
          <h2>How it works</h2>
          <p>The React interface calls Express routes for notes, search and pin changes. MongoDB stores notes with their owner and organization fields. Note queries include the signed-in user so each account retrieves its own notes.</p>
          <p>Pinning is stored with the note, which keeps its position after the page reloads. Search runs through the API so results match the stored collection.</p>
        </section>
        <section id="notizen-next">
          <h2>Planned improvements</h2>
          <p>I plan to update password storage and account handling, restore and test the live demo with separate accounts, and improve the README with setup steps and screenshots. TypeScript and richer editing can follow once the core app is reliable.</p>
        </section>
      </div>
    </div>
    <Link className="next-case" href="/projects/portfolio">Next project · Workflow portfolio →</Link>
  </article>
}

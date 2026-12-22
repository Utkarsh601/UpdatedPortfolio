import Link from 'next/link'
import Planner from '../../Planner'

export const metadata = {
  title: 'Workflow portfolio',
  description: 'A Next.js portfolio with a small interactive workflow simulator.',
}

export default function Portfolio() {
  return <article>
    <Link href="/#projects">← Personal projects</Link>
    <small>Personal project / Next.js · TypeScript</small>
    <h1>Workflow<span>.</span></h1>
    <p>I built this portfolio around a question that comes up when designing workflow editors. How do you show someone exactly what’s stopping a process from running?</p>
    <h2>Try the invitation check</h2>
    <p>Test the invitation with the date pending. Then book the date and test again. You can also switch off the venue to see how the message changes.</p>
    <Planner/>
    <h2>Keeping feedback accurate</h2>
    <p>The planner derives missing steps from the current selections. Changing either step clears the last result so a successful check never stays on screen after a requirement changes.</p>
    <h2>Keeping the page small</h2>
    <p>Only the planner needs React state. The surrounding page renders on the server, and the work list uses native disclosure controls. Each toggle exposes its state to screen readers, and the result is announced without moving focus.</p>
    <a href="https://github.com/Utkarsh601/UpdatedPortfolio/tree/feature/workflow-ui">View source on GitHub ↗</a>
  </article>
}

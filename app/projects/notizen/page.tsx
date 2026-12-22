import Link from 'next/link'

export const metadata = {
  title: 'Notizen',
  description: 'How Notizen organizes personal notes with search, tags and pinning.',
}

export default function Notizen() {
  return <article>
    <Link href="/#projects">← Personal projects</Link>
    <small>Personal project / React · Express · MongoDB</small>
    <h1>Notizen<span>.</span></h1>
    <p>Remember a phrase from a note, but forgot where you put it? Notizen lets you search your collection, group related notes with tags and pin the ones you keep coming back to.</p>
    <h2>Three ways back to a note</h2>
    <p>Imagine planning a trip. A packing list needs to stay within reach, so you pin it. You tag the itinerary and restaurant ideas together. Weeks later, you can find an address by searching for the restaurant’s name.</p>
    <h2>Under the hood</h2>
    <p>The React interface sends note edits, search queries and pin changes to an Express API. MongoDB stores each note with its owner, tags and pin state. Keeping the pin state on the note means it survives a page reload.</p>
    <h2>Planned improvements</h2>
    <p>These are planned changes to the personal project. They are not part of the current application.</p>
    <ul>
      <li>Update password storage and account handling before reopening public sign-ups.</li>
      <li>Restore the live demo and test notes, search, tags and pinning across separate accounts.</li>
      <li>Improve the README with setup steps, screenshots and verified links.</li>
      <li>Consider TypeScript and richer editing after the core application is reliable.</li>
    </ul>
    <Link className="action" href="/projects/portfolio">Next project · Workflow portfolio →</Link>
  </article>
}

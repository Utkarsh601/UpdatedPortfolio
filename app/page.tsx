import Link from 'next/link'
import Planner from './Planner'

export default function Home() {
  return <>
    <section className="hero">
      <div>
        <small>Utkarsh Mishra / Full-stack engineer</small>
        <h1>From a visual<br/>flow to a<br/><span>working app.</span></h1>
        <p>I build React editors and the backend services that run them. At Qualtech, I work on AI-assisted onboarding for financial services.</p>
        <a className="action" href="#work">See experience ↓</a>
      </div>
      <Planner/>
    </section>
    <section id="work" aria-label="Selected work">
      <div className="row"><small>Selected work</small><small>Expand to read ↓</small></div>
      <details>
        <summary><small>01 / Employment</small>Qualtech Consultants</summary>
        <div>
          <strong>Associate Engineering Analyst · August 2025 – present</strong>
          <p>I contributed to a visual editor that lets teams design onboarding flows. I built tools to validate and simulate workflows before publication, and worked on document review interfaces for analysts.</p>
          <strong>Trainee · May – August 2025</strong>
          <p>I built a drag-and-drop page editor with configurable forms in React, Node.js and MongoDB.</p>
        </div>
      </details>
      <details>
        <summary><small>02 / Personal</small>Notizen</summary>
        <div><p>A note-taking app with tags, search and pinned notes, built with React, Express and MongoDB.</p>
          <Link href="/projects/notizen">Explore Notizen →</Link></div>
      </details>
      <details>
        <summary><small>03 / Personal</small>Workflow portfolio</summary>
        <div><p>A Next.js portfolio with an interactive event planner. Try the simulator above or see how the page works.</p>
          <Link href="/projects/portfolio">Explore the build →</Link></div>
      </details>
      <details>
        <summary><small>04 / Internship</small>Telaverge</summary>
        <div><strong>Software Engineering Intern · October 2024 – February 2025</strong>
          <p>I developed and tested 5G core components, integrated APIs into a test automation platform and deployed services using Docker and Kubernetes.</p></div>
      </details>
    </section>
    <section id="about">
      <div><small>About / India</small><h2>Utkarsh Mishra</h2></div>
      <div>
        <p>I like working where interface design meets backend logic. A workflow editor is a good example. What should happen if two steps depend on each other? How can the editor explain the problem before someone runs the flow?</p>
        <p>I work with React, TypeScript, Node.js and PostgreSQL. I graduated from G.L. Bajaj Institute of Technology and Management in 2025 with a B.Tech in Computer Science and Engineering.</p>
        <a href="https://leetcode.com/u/UtkarshM01/">LeetCode ↗</a>
      </div>
    </section>
  </>
}

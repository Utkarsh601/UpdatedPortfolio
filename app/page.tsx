import Link from 'next/link'

export default function Home() {
  return <>
    <section className="hero">
      <small>Full-stack engineer · India</small>
      <h1>Utkarsh Mishra<span>.</span></h1>
      <p>I build web applications with React, TypeScript and Node.js. At Qualtech, I work on AI-assisted onboarding and document review tools for financial services.</p>
      <div className="hero-actions">
        <a className="action" href="#experience">View experience ↓</a>
        <a href="#projects">View personal projects →</a>
      </div>
    </section>
    <section id="experience" aria-labelledby="experience-heading">
      <h2 id="experience-heading">Professional Experience</h2>
      <details>
        <summary><small>Employment</small>Qualtech Consultants</summary>
        <div>
          <strong>Associate Engineering Analyst · August 2025 – present</strong>
          <p>I contributed to a visual editor that lets teams design onboarding flows. I built tools to validate and simulate workflows before publication, and worked on document review interfaces for analysts.</p>
          <strong>Trainee · May – August 2025</strong>
          <p>I built a drag-and-drop page editor with configurable forms in React, Node.js and MongoDB.</p>
        </div>
      </details>
      <details>
        <summary><small>Internship</small>Telaverge</summary>
        <div><strong>Software Engineering Intern · October 2024 – February 2025</strong>
          <p>I developed and tested 5G core components, integrated APIs into a test automation platform and deployed services using Docker and Kubernetes.</p></div>
      </details>
    </section>
    <section id="projects" aria-labelledby="projects-heading">
      <h2 id="projects-heading">Personal Projects</h2>
      <div className="project-grid">
        <div className="project-card">
          <h3>Notizen</h3>
          <p>A note-taking app with tags, search and pinned notes, built with React, Express and MongoDB.</p>
          <Link href="/projects/notizen">Explore Notizen →</Link>
        </div>
        <div className="project-card">
          <h3>Workflow portfolio</h3>
          <p>A Next.js portfolio with a small event-planning demo on its project page.</p>
          <Link href="/projects/portfolio">Explore the build →</Link>
        </div>
      </div>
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

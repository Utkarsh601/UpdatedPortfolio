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
      <ol className="career-timeline">
        <li className="career-entry">
          <div className="career-heading">
            <h3>Qualtech Consultants</h3>
            <span className="career-date">May 2025 – present</span>
          </div>
          <div className="career-role">
            <h4>Associate Engineering Analyst</h4>
            <span className="career-date">August 2025 – present</span>
            <p>Contributed to a visual editor for financial onboarding. Built workflow validation and simulation tools and worked on document review interfaces for analysts.</p>
          </div>
          <div className="career-role">
            <h4>Trainee</h4>
            <span className="career-date">May – August 2025</span>
            <p>Built a drag-and-drop page editor with configurable forms using React, Node.js and MongoDB.</p>
          </div>
        </li>
        <li className="career-entry">
          <div className="career-heading">
            <h3>Telaverge</h3>
            <span className="career-date">October 2024 – February 2025</span>
          </div>
          <div className="career-role">
            <h4>Software Engineering Intern</h4>
            <p>Developed and tested 5G core components, integrated APIs into a test automation platform and deployed services using Docker and Kubernetes.</p>
          </div>
        </li>
      </ol>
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

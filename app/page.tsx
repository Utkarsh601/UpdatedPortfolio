import Link from 'next/link'

export default function Home() {
  return <>
    <section className="hero">
      <div className="hero-copy">
        <small>Full-stack engineer · India</small>
        <h1>Utkarsh<br/>Mishra<span>.</span></h1>
        <p className="hero-lead">I build interfaces and backend systems for complex workflows.</p>
        <p>At Qualtech, I work on AI-assisted onboarding and document review tools for financial services.</p>
        <div className="hero-actions">
          <a className="action" href="#experience">Explore my work ↓</a>
          <Link href="/contact">Get in touch ↗</Link>
        </div>
      </div>
      <div className="hero-visual" role="img" aria-label="Illustration of a workflow connected to document review and analysis">
        <div className="visual-top"><span>Onboarding flow</span><span>Overview</span></div>
        <div className="visual-flow">
          <div className="visual-step"><span className="visual-icon">01</span><div><strong>Collect details</strong><small>Customer input</small></div></div>
          <div className="visual-connector" />
          <div className="visual-step"><span className="visual-icon">02</span><div><strong>Review documents</strong><small>Extraction &amp; checks</small></div></div>
          <div className="visual-connector" />
          <div className="visual-step"><span className="visual-icon">03</span><div><strong>Decision</strong><small>Ready for review</small></div></div>
        </div>
        <div className="visual-footer"><span><i /> Workflow connected</span><span>React · Node.js</span></div>
      </div>
    </section>
    <section id="experience" aria-labelledby="experience-heading">
      <h2 id="experience-heading">Professional Experience</h2>
      <div className="featured-experience">
        <div className="featured-intro">
          <small>Current role · May 2025 – present</small>
          <h3>Qualtech Consultants</h3>
          <p>Building tools for financial onboarding and document review, from visual editors to the services behind them.</p>
          <div className="experience-stack"><span>React</span><span>TypeScript</span><span>Node.js</span><span>PostgreSQL</span></div>
        </div>
        <div className="experience-contributions">
          <div><span>01</span><h4>Visual workflows</h4><p>Worked on an editor that lets teams design AI-assisted onboarding journeys. Built validation and simulation features to check flows before publication.</p></div>
          <div><span>02</span><h4>Document review</h4><p>Built interfaces for extracting and comparing document information, and for reviewing findings within a case.</p></div>
          <div><span>03</span><h4>From trainee to analyst</h4><p>Started in May 2025 building a drag-and-drop page editor with configurable forms. Moved into the Associate Engineering Analyst role in August 2025.</p></div>
        </div>
      </div>
      <div className="previous-experience">
        <div><small>Earlier experience · October 2024 – February 2025</small><h3>Telaverge Communications</h3><strong>Software Engineering Intern</strong></div>
        <p>Developed and tested 5G core components, integrated APIs into a test automation platform and deployed services using Docker and Kubernetes.</p>
      </div>
    </section>
    <section id="projects" aria-labelledby="projects-heading">
      <h2 id="projects-heading">Personal Projects</h2>
      <div className="project-grid">
        <div className="project-card">
          <h3>Notizen</h3>
          <p>A note-taking app with tags, search and pinned notes, built with React, Express and MongoDB.</p>
          <Link href="/projects/notizen">Explore Notizen →</Link>
        </div>
      </div>
    </section>
    <section id="about" aria-labelledby="about-heading">
      <div>
        <small>About</small>
        <h2 id="about-heading">I work across the interface and the services behind it.</h2>
      </div>
      <div className="about-copy">
        <p>I’m a full-stack engineer based in India. At Qualtech, I work on visual workflows and document review tools for financial services. Earlier, I tested and integrated 5G systems at Telaverge.</p>
        <p>I earned a B.Tech in Computer Science and Engineering from G.L. Bajaj Institute of Technology and Management in 2025.</p>
        <a href="https://leetcode.com/u/UtkarshM01/">See my LeetCode profile ↗</a>
      </div>
    </section>
    <section id="skills" aria-labelledby="skills-heading">
      <div className="section-heading">
        <small>What I use</small>
        <h2 id="skills-heading">Technical skills</h2>
      </div>
      <div className="skills-grid">
        <div className="skill-group"><h3>Frontend</h3><p>React, Next.js, TypeScript, React Flow, Zustand and Tailwind CSS</p><span>Visual workflow editor at Qualtech</span></div>
        <div className="skill-group"><h3>Backend</h3><p>Node.js, Express, REST APIs and Socket.IO</p><span>Onboarding services at Qualtech</span></div>
        <div className="skill-group"><h3>Data</h3><p>PostgreSQL, Prisma, MongoDB and Redis</p><span>Professional work and Notizen</span></div>
        <div className="skill-group"><h3>Applied AI</h3><p>Agent workflows, OCR integration and document intelligence</p><span>Financial services work at Qualtech</span></div>
      </div>
    </section>
  </>
}

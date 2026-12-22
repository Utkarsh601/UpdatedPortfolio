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
      <div className="journey" aria-label="Career journey from Telaverge to Qualtech">
        <div className="journey-heading"><small>My journey</small><span>2024 — Today</span></div>
        <ol>
          <li><span className="journey-year">2024</span><div><strong>Telaverge Communications</strong><p>Software Engineering Intern</p></div></li>
          <li><span className="journey-year">2025</span><div><strong>Qualtech Consultants</strong><p>Trainee</p></div></li>
          <li><span className="journey-year">Today</span><div><strong>Qualtech Consultants</strong><p>Associate Engineering Analyst<br/>AI-assisted financial services</p></div></li>
        </ol>
      </div>
    </section>
    <section id="experience" aria-labelledby="experience-heading">
      <h2 id="experience-heading">Professional Experience</h2>
      <div className="featured-experience">
        <div className="featured-intro">
          <small>Current role · May 2025 – present</small>
          <h3>Qualtech Consultants</h3>
          <p>Building tools for financial onboarding and document review, from visual editors to the services behind them.</p>
          <div className="experience-stack" aria-label="Technologies used at Qualtech">
            <span>React</span><span>Next.js</span><span>TypeScript</span><span>React Flow</span>
            <span>Node.js</span><span>Express</span><span>PostgreSQL</span><span>Prisma</span>
            <span>Redis</span><span>Socket.IO</span><span>AWS S3</span>
          </div>
        </div>
        <div className="experience-contributions">
          <div><span>01 / Team project</span><h4>Frida AI Agent</h4><p>Contributed to the visual flow builder for financial onboarding. Built the flow export pipeline, graph validation, versioning and real-time simulation used before publishing an agent.</p></div>
          <div><span>02 / Independent contribution</span><h4>IRIS Document Intelligence</h4><p>Built configurable document extraction and cross-document anomaly detection, then integrated the results into Frida’s fraud review workflow.</p></div>
          <div><span>03 / Analytics interface</span><h4>Bank Statement Analyzer</h4><p>Built batch upload and status tracking interfaces, 13+ analytics views and PDF report generation for bank statement review.</p></div>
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
    <section id="education" aria-labelledby="education-heading">
      <div className="section-heading">
        <small>Education and achievements</small>
        <h2 id="education-heading">The foundations behind the work.</h2>
      </div>
      <div className="education-grid">
        <div className="education-card education-card--wide">
          <small>2021 – 2025</small>
          <h3>B.Tech in Computer Science and Engineering</h3>
          <p>G.L. Bajaj Institute of Technology and Management</p>
        </div>
        <div className="education-card">
          <small>Problem solving</small>
          <h3>380+</h3>
          <p>LeetCode problems solved in Java</p>
          <a href="https://leetcode.com/u/UtkarshM01/">View profile ↗</a>
        </div>
        <div className="education-card">
          <small>Cloud learning</small>
          <h3>15+</h3>
          <p>Google Cloud Skill Badges</p>
        </div>
      </div>
      <div className="certifications">
        <div><small>Certifications</small></div>
        <ul>
          <li><span>Artificial Intelligence with RAG - NamasteDev</span><time>Aug – Dec 2026</time></li>
          <li><span>ReactJS · NamasteDev</span><time>Mar – Jun 2024</time></li>
          <li><span>Artificial Intelligence -Ducat</span><time>Jul 2023 – Jul 2024</time></li>
          <li><span>Web Development Master Course -Dot Batch</span><time>Jan – Jun 2023</time></li>
          <li><span>Java + DSA - Alpha</span><time>Aug – Nov 2022</time></li>
        </ul>
      </div>
    </section>
  </>
}

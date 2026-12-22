import Link from 'next/link'

export const metadata = {
  title: 'Experience',
  description: 'Professional experience in full-stack engineering, financial services and telecommunications.',
}

export default function Experience() {
  return <article className="experience-page">
    <Link href="/">← Home</Link>
    <header className="case-hero">
      <small>Professional experience</small>
      <h1>Building products across <span>interfaces and services.</span></h1>
      <p>My work has covered financial services, document intelligence, interactive workflow tools and telecommunications testing.</p>
    </header>

    <section className="experience-page-section" aria-labelledby="qualtech-heading">
      <div className="experience-page-heading">
        <small>May 2025 – present</small>
        <span>Current role</span>
      </div>
      <h2 id="qualtech-heading">Qualtech Consultants</h2>
      <p className="experience-page-lead">Associate Engineering Analyst</p>
      <p>I contribute to enterprise financial services products as part of an engineering team. My work spans interactive interfaces, backend integrations and tools that help business users configure and review customer journeys.</p>
      <div className="experience-work-grid">
        <div>
          <small>Contribution area</small>
          <h3>Frida and the Basil visual builder</h3>
          <p>Frida follows conversation flows designed and published in Basil. I worked on the visual editor and its validation and simulation tools, so administrators can check the customer journey before an agent goes live.</p>
          <p>Administrators can choose a voice and language for each agent. Customers can talk to the agent on the customer site, where they answer questions, fill out forms, complete verification, and submit documents.</p>
        </div>
        <div>
          <small>Contribution area</small>
          <h3>Document intelligence</h3>
          <p>Built document extraction and review capabilities that help analysts compare information across documents and identify possible inconsistencies.</p>
        </div>
        <div>
          <small>Contribution area</small>
          <h3>Financial analytics</h3>
          <p>Built interfaces for bank statement uploads, processing status and financial analysis views, including report generation for review workflows.</p>
        </div>
        <div>
          <small>Previous role</small>
          <h3>Trainee · May – August 2025</h3>
          <p>Built a full-stack fintech application with a drag-and-drop page editor for creating dynamic web pages. Added a configurable form widget with dynamic fields and pincode-based state and district autofill through an external API, using React, Node.js and MongoDB.</p>
        </div>
      </div>
      <div className="experience-page-stack"><span>React</span><span>Next.js</span><span>TypeScript</span><span>Node.js</span><span>PostgreSQL</span><span>Prisma</span><span>React Flow</span><span>Redis</span><span>Socket.IO</span></div>
    </section>

    <section className="experience-page-section" aria-labelledby="telaverge-heading">
      <div className="experience-page-heading">
        <small>October 2024 – February 2025</small>
        <span>Earlier experience</span>
      </div>
      <h2 id="telaverge-heading">Telaverge Communications</h2>
      <p className="experience-page-lead">Software Engineering Intern · Research and Development</p>
      <p>Worked on 5G core development and testing, API integration and service deployment within a telecommunications engineering environment.</p>
      <div className="experience-work-grid experience-work-grid--two">
        <div>
          <small>Testing</small>
          <h3>5G core validation</h3>
          <p>Developed and tested 5G core components with varied test cases, then helped move testing toward black-box validation.</p>
        </div>
        <div>
          <small>Automation</small>
          <h3>API and deployment work</h3>
          <p>Integrated APIs into an AI-assisted testing platform and deployed services using Docker and Kubernetes.</p>
        </div>
      </div>
      <div className="experience-page-stack"><span>JavaScript</span><span>Python</span><span>Docker</span><span>Kubernetes</span><span>Swagger</span><span>Open5GS</span><span>Free5GC</span></div>
    </section>

    <Link className="next-case" href="/contact">Discuss an opportunity →</Link>
  </article>
}

export default function ProjectDetails({ project }: { project: { title: string; summary: string; description: string; technologies: string[]; repository_url: string | null; demo_url: string | null } }) {
  return <div className="project-details">
    <div className="project-details-intro">
      <h1>{project.title}</h1>
      <p>{project.summary}</p>
    </div>
    <div className="project-details-grid">
      <section>
        <h2>About this project</h2>
        <p style={{ whiteSpace: 'pre-wrap' }}>{project.description}</p>
      </section>
      <section>
        <h2>Technologies</h2>
        <div className="admin-project-tech">{[...new Set(project.technologies)].map(technology => <span key={technology}>{technology}</span>)}</div>
      </section>
    </div>
    <div className="hero-actions">
      {[['Repository', project.repository_url], ['Live demo', project.demo_url]].map(([label, url]) =>
        url && ['http:', 'https:'].includes(URL.parse(url)?.protocol ?? '') ? <a key={label} href={url}>{label} ↗</a> : null
      )}
    </div>
  </div>
}

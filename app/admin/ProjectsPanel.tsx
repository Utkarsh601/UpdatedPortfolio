'use client'

import { FormEvent, useEffect, useRef, useState } from 'react'

type Project = { id: string; slug: string; title: string; summary: string; description: string; technologies: string[]; repository_url?: string; demo_url?: string; published: boolean }

export default function ProjectsPanel() {
  const [projects, setProjects] = useState<Project[]>([])
  const [status, setStatus] = useState('Loading projects…')
  const [saving, setSaving] = useState(false)
  const [editing, setEditing] = useState<Project | null>(null)
  const editor = useRef<HTMLFormElement>(null)

  useEffect(() => {
    if (editing) editor.current?.focus()
  }, [editing])

  async function loadProjects() {
    const response = await fetch('/api/admin/projects', { cache: 'no-store' })
    if (!response.ok) { setStatus('Unable to reload projects. Refresh to check the saved changes.'); return }
    const result = await response.json() as { projects: Project[] }
    setProjects(result.projects)
    setStatus(result.projects.length ? '' : 'No projects have been added yet.')
  }

  useEffect(() => {
    let active = true
    fetch('/api/admin/projects', { cache: 'no-store' }).then(async response => {
      if (!active) return
      if (!response.ok) { setStatus((await response.json()).error ?? 'Unable to load projects.'); return }
      const result = await response.json() as { projects: Project[] }
      if (!active) return
      setProjects(result.projects)
      setStatus(result.projects.length ? '' : 'No projects have been added yet.')
    }).catch(() => { if (active) setStatus('Unable to load projects.') })
    return () => { active = false }
  }, [])

  async function createProject(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    setSaving(true)
    setStatus('')
    const values = Object.fromEntries(new FormData(form))
    try {
      const response = await fetch('/api/admin/projects', { method: editing ? 'PATCH' : 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...values, id: editing?.id, technologies: String(values.technologies).split(',').map(item => item.trim()).filter(Boolean), published: (event.nativeEvent as SubmitEvent).submitter?.getAttribute('value') === 'publish' }) })
      const result = await response.json() as { error?: string }
      if (!response.ok) { setStatus(result.error ?? 'Project could not be saved.'); return }
      form.reset()
      setEditing(null)
      await loadProjects()
    } catch {
      setStatus('Unable to complete the request. Refresh to check your projects before trying again.')
    } finally {
      setSaving(false)
    }
  }

  return <section className="admin-projects">
    <div className="admin-section-heading"><div><small>Content management</small><h2>Projects</h2><p className="admin-section-help">Create and review the projects that can appear on your public portfolio. Private drafts stay hidden from visitors.</p></div><span role="status">{status}</span></div>
    <div className="admin-project-layout">
      <form ref={editor} tabIndex={-1} key={editing?.id ?? 'new'} id="project-editor" className="admin-project-form" onSubmit={createProject}>
        <div className="project-editor-heading">
          <h3>{editing ? `Edit ${editing.title}` : 'Add project'}</h3>
          {editing && <button type="button" disabled={saving} onClick={() => setEditing(null)}>Cancel</button>}
        </div>
        <label>Slug<span className="field-help">Used in the project URL. Use lowercase letters and hyphens.</span><input name="slug" defaultValue={editing?.slug ?? ''} required pattern="[a-z0-9]+(?:-[a-z0-9]+)*" placeholder="my-project" /></label>
        <label>Title<span className="field-help">The project name visitors will see.</span><input name="title" defaultValue={editing?.title ?? ''} required placeholder="Project title" /></label>
        <label>Summary<span className="field-help">A short sentence for project cards.</span><input name="summary" defaultValue={editing?.summary ?? ''} required placeholder="One sentence about the project" /></label>
        <label>Description<span className="field-help">Explain the problem, your contribution, and the result.</span><textarea name="description" defaultValue={editing?.description ?? ''} required rows={4} placeholder="The longer project description" /></label>
        <label>Technologies<span className="field-help">Separate each technology with a comma.</span><input name="technologies" defaultValue={editing?.technologies.join(', ') ?? ''} required placeholder="React, TypeScript, Node.js" /></label>
        <label>Repository URL<span className="field-help">Optional public source code link.</span><input name="repositoryUrl" defaultValue={editing?.repository_url ?? ''} type="url" placeholder="https://github.com/..." /></label>
        <label>Demo URL<input name="demoUrl" type="url" defaultValue={editing?.demo_url ?? ''} /></label>
        <div className="project-editor-actions">
          <button className="secondary-action" type="submit" value="draft" disabled={saving}>{editing?.published ? 'Save and unpublish' : 'Save draft'}</button>
          <button className="action" type="submit" value="publish" disabled={saving}>{editing?.published ? 'Update published project' : 'Publish project'}</button>
        </div>
      </form>
      <div className="admin-project-list">
        {projects.map(project => <article key={project.id}>
          <div className="admin-project-card-heading">
            <span className="admin-project-badge" data-published={project.published}>{project.published ? 'Published' : 'Private draft'}</span>
            <code>/{project.slug}</code>
          </div>
          <div className="admin-project-card-title"><h3>{project.title}</h3><p>{project.summary}</p></div>
          <div className="admin-project-card-body"><p><span className="admin-card-label">Description</span>{project.description}</p><div><span className="admin-card-label">Technologies</span><div className="admin-project-tech">{project.technologies.map(technology => <span key={technology}>{technology}</span>)}</div></div></div>
          <div className="admin-project-links">
            <button className="secondary-action" type="button" disabled={saving} onClick={() => { setEditing(project); editor.current?.focus() }}>Edit project</button>
            <a href={`/admin/preview/${project.id}`}>Preview →</a>
          </div>
        </article>)}
      </div>
    </div>
  </section>
}

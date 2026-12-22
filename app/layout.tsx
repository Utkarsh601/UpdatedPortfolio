import Link from 'next/link'
import './style.css'

export const metadata = {
  title: { default: 'Utkarsh Mishra · Full-stack engineer', template: '%s · Utkarsh Mishra' },
  description: 'Full-stack engineer building visual workflow editors and backend services with React, TypeScript and Node.js.',
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>
    <a className="skip" href="#main">Skip to content</a>
    <header id="top">
      <Link className="logo" href="/" aria-label="Utkarsh Mishra home"><span className="logo-mark" aria-hidden="true">UM</span><span className="brand-name">Utkarsh Mishra</span></Link>
      <nav aria-label="Main navigation">
        <Link href="/experience">Experience</Link>
        <Link href="/#projects">Projects</Link>
        <Link href="/#skills">Skills</Link>
        <Link className="nav-education" href="/#education">Education</Link>
        <Link className="nav-contact" href="/contact">Contact <span aria-hidden="true">↗</span></Link>
      </nav>
    </header>
    <main id="main">{children}</main>
    <footer id="contact">
      <small>Contact</small>
      <h2>Let’s talk.</h2>
      <div className="row">
        <Link href="/contact">Get in touch ↗</Link>
        <a href="https://github.com/Utkarsh601">GitHub ↗</a>
        <a href="https://www.linkedin.com/in/utkarshm01/">LinkedIn ↗</a>
        <a href="#top">Back to top ↑</a>
      </div>
    </footer>
  </body></html>
}

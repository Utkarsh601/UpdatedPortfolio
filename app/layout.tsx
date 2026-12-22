import Link from 'next/link'
import ThemeToggle from './ThemeToggle'
import './style.css'

export const metadata = {
  title: { default: 'Utkarsh Mishra · Full-stack engineer', template: '%s · Utkarsh Mishra' },
  description: 'Full-stack engineer building visual workflow editors and backend services with React, TypeScript and Node.js.',
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="en" suppressHydrationWarning><head>
    <script dangerouslySetInnerHTML={{ __html: "try{var theme=localStorage.getItem('portfolio-theme');if(theme==='light'||theme==='dark')document.documentElement.dataset.theme=theme}catch{}" }} />
  </head><body>
    <a className="skip" href="#main">Skip to content</a>
    <header id="top">
      <Link className="logo" href="/" aria-label="Utkarsh Mishra home"><span className="logo-mark" aria-hidden="true">UM</span><span className="brand-name">Utkarsh Mishra</span></Link>
      <nav aria-label="Main navigation">
        <Link href="/experience">Experience</Link>
        <Link href="/#projects">Projects</Link>
        <Link href="/#skills">Skills</Link>
        <Link className="nav-education" href="/#education">Education</Link>
        <ThemeToggle />
        <Link className="nav-contact" href="/contact">Contact <span aria-hidden="true">↗</span></Link>
      </nav>
    </header>
    <main id="main">{children}</main>
    <footer id="contact" className="site-footer">
      <div className="footer-grid">
        <div>
          <h2>Let’s talk.</h2>
          <p>Get in touch about engineering roles, collaborations, or the work featured here.</p>
          <Link href="/contact" className="action">Contact me →</Link>
        </div>
        <div>
          <h3>Explore</h3>
          <Link href="/experience">Experience</Link>
          <Link href="/#projects">Projects</Link>
          <Link href="/#education">Education</Link>
        </div>
        <div>
          <h3>Connect</h3>
          <a href="https://github.com/Utkarsh601">GitHub ↗</a>
          <a href="https://www.linkedin.com/in/utkarshm01/">LinkedIn ↗</a>
          <a href="https://leetcode.com/u/UtkarshM01/">LeetCode ↗</a>
        </div>
      </div>
      <div className="footer-bottom">
        <span>Utkarsh Mishra · Full-stack engineer</span>
        <a href="#top">Back to top ↑</a>
      </div>
    </footer>
  </body></html>
}

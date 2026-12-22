import ContactForm from './ContactForm'

export const metadata = {
  title: 'Contact',
  description: 'Contact Utkarsh Mishra about full-stack engineering opportunities and collaborations.',
}

export default function Contact() {
  return <section className="contact-page">
    <div>
      <small>Contact</small>
      <h1>Let’s build something <span>useful.</span></h1>
      <p>Have a role or project in mind? Send me a short note about what you’re building and how I can help.</p>
      <a className="action" href="mailto:utkarshmishra6102@gmail.com?subject=Hello%20Utkarsh">Email me ↗</a>
    </div>
    <div className="contact-card">
      <span>Email</span>
      <a href="mailto:utkarshmishra6102@gmail.com">utkarshmishra6102@gmail.com ↗</a>
      <span>Elsewhere</span>
      <a href="https://www.linkedin.com/in/utkarshm01/">LinkedIn ↗</a>
      <a href="https://github.com/Utkarsh601">GitHub ↗</a>
      <p>Based in India.</p>
    </div>
    <div className="contact-form-wrap">
      <small>Send a message</small>
      <ContactForm />
    </div>
  </section>
}

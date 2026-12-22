import LoginForm from './LoginForm'

export const metadata = { title: 'Admin login' }

export default function AdminLogin() {
  return <main className="admin-login"><div className="admin-panel">
    <small>Private area</small>
    <h1>Admin login<span>.</span></h1>
    <p>Sign in to manage portfolio content.</p>
    <LoginForm />
  </div></main>
}

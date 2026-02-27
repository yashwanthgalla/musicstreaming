import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../state/auth'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [mode, setMode] = useState('login')
  const navigate = useNavigate()
  const { login } = useAuth()

  function handleSubmit(e) {
    e.preventDefault()
    // very simple mock auth: accept any non-empty credentials
    if (email && password) {
      const user = { email }
      login(user)
      navigate('/')
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-tabs">
          <button className={mode === 'login' ? 'active' : ''} onClick={() => setMode('login')}>Log in</button>
          <button className={mode === 'signup' ? 'active' : ''} onClick={() => setMode('signup')}>Sign up</button>
        </div>
        <h2>{mode === 'login' ? 'Welcome back' : 'Create an account'}</h2>
        <p>{mode === 'login' ? 'Log in to continue to Music Streaming' : 'Sign up for a new account'}</p>
        <form onSubmit={handleSubmit} className="auth-form">
          <input aria-label="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
          <input aria-label="password" placeholder="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} />
          <button type="submit">{mode === 'login' ? 'Log in' : 'Create account'}</button>
        </form>
      </div>
    </div>
  )
}

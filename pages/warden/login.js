import React, {useState} from 'react'
import { useRouter } from 'next/router'

export default function WardenLogin(){
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  async function submit(e){
    e.preventDefault()
    setLoading(true)
    setError('')
    try{
      const res = await fetch('/api/login', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ password }), credentials:'same-origin' })
      const json = await res.json()
      if (res.ok && json.success) router.push('/dashboard')
      else setError('Invalid password')
    }catch(err){ setError('Network error') }
    setLoading(false)
  }

  return (
    <div className="container">
      <div className="card">
        <h2>Warden Login</h2>
        <form onSubmit={submit} style={{display:'flex',flexDirection:'column',gap:8}}>
          <input placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
          {error && <div style={{color:'crimson'}}>{error}</div>}
          <div style={{display:'flex',gap:8}}>
            <button className="btn" type="submit" disabled={loading}>{loading ? 'Checking...' : 'Login'}</button>
            <a className="btn alt" href="/">Public View</a>
          </div>
        </form>
      </div>
    </div>
  )
}

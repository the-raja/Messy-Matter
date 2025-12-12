import React, {useEffect, useState, useRef} from 'react'
import { useRouter } from 'next/router'
import 'chart.js/auto'
import useSWR from 'swr'
import dynamic from 'next/dynamic'
const Bar = dynamic(() => import('react-chartjs-2').then(mod => mod.Bar), { ssr: false })

const fetcher = (url) => fetch(url).then(r=>r.json())

export default function Dashboard(){
  const { data, mutate } = useSWR('/api/stats', fetcher)
  const [authed, setAuthed] = useState(false)
  const [checkingAuth, setCheckingAuth] = useState(true)
  const [day, setDay] = useState('monday')
  const [meal, setMeal] = useState('lunch')
  const [items, setItems] = useState('')
  const router = useRouter()

  useEffect(()=>{
    // check auth cookie via API on mount. If not authed, redirect to /warden/login
    fetch('/api/auth', { credentials: 'same-origin' }).then(r=>r.json()).then(json => {
      if (json.authed) setAuthed(true)
      else router.push('/warden/login')
    }).finally(()=>setCheckingAuth(false))
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // logout function clears cookie via API and redirects to login
  async function logout(){
    await fetch('/api/logout', { method:'POST', credentials:'same-origin' })
    setAuthed(false)
    router.push('/warden/login')
  }

  async function saveMenu(e){
    e.preventDefault()
    const list = items.split(',').map(s=>s.trim()).filter(Boolean)
    await fetch('/api/menu', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ day, meal, items: list }) })
    setItems('')
    mutate()
    // refresh public menu as well
    await fetch('/api/menu')
  }

  // compute chart data and ensure chart hooks are always registered
  const labels = data ? Object.keys(data.byMeal) : []
  const avgs = data ? labels.map(k=>Number(data.byMeal[k].avg.toFixed(2))) : []
  const chartRef = useRef(null)
  const chartKey = labels.join('|') + '::' + avgs.join('|')

  useEffect(()=>{
    return () => {
      try{ if (chartRef.current && typeof chartRef.current.destroy === 'function') chartRef.current.destroy() }catch(e){}
    }
  }, [chartKey])

  if (checkingAuth) return (
    <div className="container">
      <div className="card">Checking authentication...</div>
    </div>
  )

  if (!authed) return (
    <div className="container">
      <div className="card">
        <h2>Access Denied</h2>
        <div className="muted">You must be a warden to view this page.</div>
        <div style={{marginTop:8}}>
          <a className="btn" href="/warden/login">Go to Warden Login</a>
        </div>
      </div>
    </div>
  )

  

  return (
    <div className="container">
      <div className="header">
        <h1>Warden Dashboard</h1>
        <div className="controls">
          <a className="btn alt" href="/">Open Public View</a>
          <button className="btn alt" onClick={logout}>Logout</button>
        </div>
      </div>

      <div className="card">
        <h3>Average Ratings</h3>
        {data ? (
          <div style={{height:300}}>
            <Bar key={chartKey} ref={chartRef} options={{ responsive:true, maintainAspectRatio:false, scales:{ y:{ min:0, max:5 } } }} data={{ labels, datasets:[{ label:'Avg Rating', data: avgs, backgroundColor:'#0ea5a4' }] }} />
          </div>
        ) : 'Loading...'}
      </div>

      <div className="card">
        <h3>Frequent Complaints</h3>
        <div className="feedback-list">
          {data?.feedback?.slice().reverse().map(f=> (
            <div key={f.id} className="card">
              <div className="muted">{f.day} • {f.meal} • {f.rating}★ • {f.name}</div>
              <div>{f.comment || <span className="muted">(no comment)</span>}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="card">
        <h3>Update Menu</h3>
        <form onSubmit={saveMenu} style={{display:'flex',flexDirection:'column',gap:8}}>
          <div style={{display:'flex',gap:8}}>
            <select value={day} onChange={e=>setDay(e.target.value)}>
              {['monday','tuesday','wednesday','thursday','friday','saturday','sunday'].map(d=> <option key={d} value={d}>{d}</option>)}
            </select>
            <select value={meal} onChange={e=>setMeal(e.target.value)}>
              {['breakfast','lunch','snacks','dinner'].map(m => <option key={m} value={m}>{m}</option>)}
            </select>
          </div>
          <input placeholder="Comma separated items e.g. Rice, Dal, Salad" value={items} onChange={e=>setItems(e.target.value)} />
          <div><button className="btn" type="submit">Save Menu</button></div>
        </form>
      </div>

    </div>
  )
}

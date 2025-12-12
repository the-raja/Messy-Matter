import React, { useState } from 'react'
import useSWR from 'swr'
import MenuCard from '../components/MenuCard'

const fetcher = (url) => fetch(url).then(r => r.json())

export default function Home(){
  const { data: menu, mutate } = useSWR('/api/menu', fetcher)
  const { data: stats } = useSWR('/api/stats', fetcher)
  const [day, setDay] = useState('monday')
  const days = ['monday','tuesday','wednesday','thursday','friday','saturday','sunday']

  if (!menu) return <div className="container">Loading...</div>

  const dayMenu = menu.week?.[day] || {}

  return (
    <div className="container">
      <div className="header">
        <h1>Messy Matters — Smart Mess Feedback</h1>
        <div className="controls">
          <select value={day} onChange={e=>setDay(e.target.value)}>
            {days.map(d => <option key={d} value={d}>{d}</option>)}
          </select>
          <a className="btn" href="/warden/login">Warden Login</a>
        </div>
      </div>

      <div className="card">
        <h2>Menu for {day.charAt(0).toUpperCase()+day.slice(1)}</h2>
        <div className="muted">Average ratings for day: {(() => {
          const keys = stats ? Object.keys(stats.byMeal).filter(k => k.startsWith(day+'|')) : []
          if (!stats || keys.length === 0) return 'No ratings yet'
          const avg = keys.reduce((acc,k)=> acc + Number(stats.byMeal[k].avg), 0) / keys.length
          return (avg || 0).toFixed(2) + '★'
        })()}</div>
        <div className="menu-grid">
          {['breakfast','lunch','snacks','dinner'].map(meal => (
            <MenuCard key={meal} day={day} meal={meal} items={dayMenu[meal] || ['No menu set']} />
          ))}
        </div>
      </div>

    </div>
  )
}

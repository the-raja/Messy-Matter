import React, {useState} from 'react'

export default function FeedbackForm({ day='monday', meal='lunch', onSubmitted }){
  const [rating, setRating] = useState(4)
  const [comment, setComment] = useState('')
  const [name, setName] = useState('')
  const [anonymous, setAnonymous] = useState(true)
  const [loading, setLoading] = useState(false)

  async function submit(e){
    e.preventDefault()
    setLoading(true)
    try{
      const res = await fetch('/api/feedback', {
        method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ day, meal, rating, comment, name, anonymous })
      })
      if (res.ok){
        setComment('')
        setName('')
        onSubmitted?.()
      }
    }catch(err){
      console.error(err)
    }finally{ setLoading(false) }
  }

  return (
    <form onSubmit={submit} className="card">
      <div style={{display:'flex',alignItems:'center',gap:12}}>
        <label>Rating</label>
        <div style={{display:'flex',gap:6}}>
          {[1,2,3,4,5].map(i=> (
            <button key={i} type="button" className={i===rating? 'btn' : 'btn alt'} onClick={()=>setRating(i)}>{i}★</button>
          ))}
        </div>
      </div>
      <div style={{marginTop:8}}>
        <textarea placeholder="Feedback (optional)" value={comment} onChange={e=>setComment(e.target.value)} style={{width:'100%',minHeight:80}} />
      </div>
      <div style={{display:'flex',gap:8,alignItems:'center',marginTop:8}}>
        <input placeholder="Your name" value={name} onChange={e=>setName(e.target.value)} />
        <label className="muted"><input type="checkbox" checked={anonymous} onChange={e=>setAnonymous(e.target.checked)} /> Submit anonymously</label>
      </div>
      <div style={{marginTop:8}}>
        <button className="btn" type="submit" disabled={loading}>{loading ? 'Sending...' : 'Submit Feedback'}</button>
      </div>
    </form>
  )
}

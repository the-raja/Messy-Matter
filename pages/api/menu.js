import fs from 'fs';
import path from 'path';

const file = path.join(process.cwd(), 'data', 'menu.json')

export default function handler(req, res) {
  if (req.method === 'GET') {
    const raw = fs.readFileSync(file, 'utf8')
    const data = JSON.parse(raw)
    res.status(200).json(data)
    return
  }

  if (req.method === 'POST') {
    // check cookie for warden auth before allowing menu edits
    const cookie = req.headers.cookie || ''
    const isWarden = cookie.split(';').map(c=>c.trim()).some(c => c === 'warden=1')
    if (!isWarden) return res.status(401).json({ error: 'unauthorized' })
    try {
      const raw = fs.readFileSync(file, 'utf8')
      const data = JSON.parse(raw)
      const { day, meal, items } = req.body
      if (!data.week) data.week = {}
      if (!data.week[day]) data.week[day] = {}
      data.week[day][meal] = items
      fs.writeFileSync(file, JSON.stringify(data, null, 2))
      res.status(200).json({ success: true })
    } catch (err) {
      res.status(500).json({ error: 'failed to update' })
    }
    return
  }

  res.setHeader('Allow', ['GET','POST'])
  res.status(405).end(`Method ${req.method} Not Allowed`)
}

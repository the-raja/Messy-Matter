import fs from 'fs';
import path from 'path';

const file = path.join(process.cwd(), 'data', 'feedback.json')

export default function handler(req, res) {
  if (req.method === 'GET') {
    const raw = fs.readFileSync(file, 'utf8')
    res.status(200).json(JSON.parse(raw))
    return
  }

  if (req.method === 'POST') {
    try {
      const raw = fs.readFileSync(file, 'utf8')
      const data = JSON.parse(raw)
      const { day, meal, rating, comment, name, anonymous } = req.body
      const entry = { id: Date.now(), day, meal, rating, comment, name: anonymous ? 'Anonymous' : name || 'Anonymous', createdAt: new Date().toISOString() }
      data.feedback = data.feedback || []
      data.feedback.push(entry)
      fs.writeFileSync(file, JSON.stringify(data, null, 2))
      res.status(200).json({ success: true, entry })
    } catch (err) {
      console.error(err)
      res.status(500).json({ error: 'failed to save feedback' })
    }
    return
  }

  res.setHeader('Allow', ['GET','POST'])
  res.status(405).end(`Method ${req.method} Not Allowed`)
}

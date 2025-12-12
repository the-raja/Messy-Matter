import fs from 'fs';
import path from 'path';

const file = path.join(process.cwd(), 'data', 'feedback.json')

export default function handler(req, res) {
  const raw = fs.readFileSync(file, 'utf8')
  const data = JSON.parse(raw)
  const feedback = data.feedback || []

  const byMeal = {}
  feedback.forEach(f => {
    const key = `${f.day || 'unknown'}|${f.meal || 'unknown'}`
    if (!byMeal[key]) byMeal[key] = { count:0, sum:0, comments: [] }
    byMeal[key].count++
    byMeal[key].sum += (Number(f.rating) || 0)
    if (f.comment) byMeal[key].comments.push(f.comment)
  })

  const avg = {}
  Object.keys(byMeal).forEach(k=>{
    avg[k] = { avg: byMeal[k].sum / Math.max(1, byMeal[k].count), ...byMeal[k] }
  })

  res.status(200).json({ total: feedback.length, byMeal: avg, feedback })
}

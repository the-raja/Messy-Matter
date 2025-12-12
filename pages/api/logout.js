export default function handler(req, res){
  const attrs = ['Path=/','HttpOnly','Max-Age=0']
  if (process.env.NODE_ENV === 'production') attrs.push('Secure','SameSite=Lax')
  res.setHeader('Set-Cookie', `warden=; ${attrs.join('; ')}`)
  res.status(200).json({ success: true })
}

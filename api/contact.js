/**
 * Vercel serverless function: POST /api/contact
 * Receives the contact form and emails it to your inbox. Logic lives in server/contact.js.
 */
import { handleContact } from '../server/contact.js'

/** Read a JSON body whether or not Vercel has already parsed it. */
async function readBody(req) {
  if (req.body && typeof req.body === 'object') return req.body
  if (typeof req.body === 'string') return JSON.parse(req.body || '{}')
  const chunks = []
  let size = 0
  for await (const chunk of req) {
    size += chunk.length
    if (size > 64 * 1024) throw new Error('Body too large')
    chunks.push(chunk)
  }
  const raw = Buffer.concat(chunks).toString('utf8')
  return raw ? JSON.parse(raw) : {}
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store')
  let body
  try {
    body = await readBody(req)
  } catch {
    res.statusCode = 400
    res.setHeader('Content-Type', 'application/json')
    res.end(JSON.stringify({ error: 'bad_request' }))
    return
  }

  const forwarded = req.headers['x-forwarded-for']
  const ip = (Array.isArray(forwarded) ? forwarded[0] : forwarded || '').split(',')[0].trim() || req.socket?.remoteAddress

  const result = await handleContact({
    method: req.method,
    origin: req.headers.origin,
    host: req.headers['x-forwarded-host'] || req.headers.host,
    ip,
    body,
    env: process.env,
  })
  res.statusCode = result.status
  res.setHeader('Content-Type', 'application/json')
  res.end(JSON.stringify(result.body))
}

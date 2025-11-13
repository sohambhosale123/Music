import express from 'express'
import { query } from '../db.js'
import { authMiddleware, adminMiddleware } from '../middleware/auth.js'

const router = express.Router()

router.use(authMiddleware, adminMiddleware)

router.get('/stats', async (req, res) => {
  const [u, m, top] = await Promise.all([
    query('select count(*)::int as users from users'),
    query('select count(*)::int as tracks from music'),
    query(`select m.id, m.title, m.artist, coalesce(avg(f.rating),0)::float as avg_rating, count(f.*)::int as cnt
           from music m left join feedback f on f.track_id = m.id
           group by m.id order by cnt desc, avg_rating desc limit 10`)
  ])
  res.json({ users: u.rows[0]?.users || 0, tracks: m.rows[0]?.tracks || 0, topTracks: top.rows })
})

router.get('/music', async (req, res) => {
  const r = await query('select id, title, artist, genre, mood_tags, activity_tags, cover_url, audio_url from music order by created_at desc limit 200')
  res.json(r.rows)
})

router.post('/music', async (req, res) => {
  const { title, artist, genre, mood_tags = [], activity_tags = [], cover_url, audio_url } = req.body || {}
  if (!title || !artist || !audio_url) return res.status(400).json({ error: 'title, artist, audio_url required' })
  const r = await query(
    `insert into music (title, artist, genre, mood_tags, activity_tags, cover_url, audio_url)
     values ($1,$2,$3,$4,$5,$6,$7) returning *`,
    [title, artist, genre || null, mood_tags, activity_tags, cover_url || null, audio_url]
  )
  res.status(201).json(r.rows[0])
})

router.put('/music/:id', async (req, res) => {
  const { title, artist, genre, mood_tags = [], activity_tags = [], cover_url, audio_url } = req.body || {}
  const r = await query(
    `update music set title=$1, artist=$2, genre=$3, mood_tags=$4, activity_tags=$5, cover_url=$6, audio_url=$7 where id=$8 returning *`,
    [title, artist, genre || null, mood_tags, activity_tags, cover_url || null, audio_url, req.params.id]
  )
  if (!r.rowCount) return res.status(404).json({ error: 'Not found' })
  res.json(r.rows[0])
})

router.delete('/music/:id', async (req, res) => {
  const r = await query('delete from music where id=$1', [req.params.id])
  if (!r.rowCount) return res.status(404).json({ error: 'Not found' })
  res.status(204).end()
})

router.get('/feedback', async (req, res) => {
  const r = await query(`select f.id, f.rating, f.comment, f.created_at, m.title, m.artist, f.track_id
                         from feedback f join music m on m.id = f.track_id
                         order by f.created_at desc limit 100`)
  res.json(r.rows)
})

router.get('/feedback/export', async (req, res) => {
  const r = await query(`select f.id, f.user_id, f.track_id, f.rating, coalesce(f.comment,'') as comment, f.created_at
                         from feedback f order by f.created_at desc`)
  const fields = ['id','user_id','track_id','rating','comment','created_at']
  const lines = [fields.join(',')]
  for (const row of r.rows) {
    const line = fields.map(k => {
      const val = row[k]
      const s = val == null ? '' : String(val).replaceAll('"','""')
      return `"${s}"`
    }).join(',')
    lines.push(line)
  }
  res.setHeader('Content-Type', 'text/csv')
  res.setHeader('Content-Disposition', 'attachment; filename="feedback.csv"')
  res.send(lines.join('\n'))
})

export default router





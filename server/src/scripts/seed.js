import dotenv from 'dotenv'
import { query, pool } from '../db.js'

dotenv.config()

const samples = [
  { title: 'Sunrise Drive', artist: 'A. Nova', album: 'Journeys', duration_seconds: 180, genre: 'pop', mood_tags: ['happy','upbeat'], activity_tags: ['commute'], cover_url: '/covers/cover1.svg', audio_url: 'https://samplelib.com/lib/preview/mp3/sample-3s.mp3' },
  { title: 'Moonlight Chill', artist: 'L. Shade', album: 'Nightfall', duration_seconds: 240, genre: 'lofi', mood_tags: ['chill','calm'], activity_tags: ['study','relax'], cover_url: '/covers/cover2.svg', audio_url: 'https://samplelib.com/lib/preview/mp3/sample-6s.mp3' },
  { title: 'Focus Flow', artist: 'K. Beam', album: 'Deep Work', duration_seconds: 210, genre: 'instrumental', mood_tags: ['focus'], activity_tags: ['study'], cover_url: '/covers/cover3.svg', audio_url: 'https://samplelib.com/lib/preview/mp3/sample-9s.mp3' }
]

async function main() {
  for (const s of samples) {
    await query(
      `insert into music (title, artist, album, duration_seconds, genre, mood_tags, activity_tags, cover_url, audio_url)
       values ($1,$2,$3,$4,$5,$6,$7,$8,$9)
       on conflict do nothing`,
      [s.title, s.artist, s.album, s.duration_seconds, s.genre, s.mood_tags, s.activity_tags, s.cover_url, s.audio_url]
    )
  }
  console.log('Seed complete')
  await pool.end()
}

main().catch(async (e) => { console.error(e); await pool.end(); process.exit(1) })





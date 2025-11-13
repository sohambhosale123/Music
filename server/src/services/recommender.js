import fs from 'node:fs'
import path from 'node:path'

function defaultTextEmotionClassifier(text = '') {
  const t = text.toLowerCase()
  if (/(happy|joy|excited|energetic|😀|🤩)/.test(t)) return ['happy']
  if (/(sad|blue|down|😢)/.test(t)) return ['sad']
  if (/(angry|mad|furious|😡)/.test(t)) return ['angry']
  if (/(chill|calm|relax|peaceful|😌)/.test(t)) return ['calm']
  if (/(focus|study|deep work)/.test(t)) return ['focus']
  return ['neutral']
}

function weightMerge(target, addMap, factor = 1) {
  for (const [k, v] of Object.entries(addMap || {})) {
    target[k] = (target[k] || 0) + v * factor
  }
  return target
}

export class RecommendationEngine {
  constructor({ dbQuery, mappingsDir, useExternalAPI = false, textEmotionClassifier = defaultTextEmotionClassifier } = {}) {
    this.dbQuery = dbQuery
    this.mappingsDir = mappingsDir || path.resolve(path.dirname(new URL(import.meta.url).pathname), './mappings')
    this.useExternalAPI = useExternalAPI
    this.textEmotionClassifier = textEmotionClassifier
    this._loadMappings()
  }

  _loadMappings() {
    const rulesPath = path.resolve(this.mappingsDir, 'rules.json')
    const emotionTagsPath = path.resolve(this.mappingsDir, 'emotion_to_tags.json')
    this.rules = fs.existsSync(rulesPath) ? JSON.parse(fs.readFileSync(rulesPath, 'utf8')) : {}
    this.emotionToTags = fs.existsSync(emotionTagsPath) ? JSON.parse(fs.readFileSync(emotionTagsPath, 'utf8')) : {}
  }

  async recommend({ userId, moodText = '', activity = 'none', faceEmotion = '' } = {}) {
    const emotions = this.textEmotionClassifier(moodText) || []
    const tagsWeights = {}

    for (const e of emotions) {
      const base = this.emotionToTags[e] || {}
      weightMerge(tagsWeights, base, 1)
    }

    const key = `${(emotions[0] || 'neutral')}:${String(activity).toLowerCase()}`
    if (this.rules[key]) weightMerge(tagsWeights, this.rules[key], 1.5)

    const faceKey = String(faceEmotion).toLowerCase()
    if (faceKey && this.emotionToTags[faceKey]) weightMerge(tagsWeights, this.emotionToTags[faceKey], 0.8)

    const sorted = Object.entries(tagsWeights).sort((a, b) => b[1] - a[1])
    const topTags = sorted.slice(0, 6).map(([k]) => k)

    let tracks = []
    if (this.dbQuery) {
      tracks = await this._queryTracks(topTags)
    }

    if (tracks.length < 15 && this.useExternalAPI) {
      const ext = await this._fetchFromExternal(topTags, 15 - tracks.length)
      tracks = tracks.concat(ext)
    }

    tracks = tracks.slice(0, 15)

    const name = `For your ${activity || 'mood'}`
    const description = `Generated using rule-based tags: ${topTags.join(', ')}`
    return {
      id: 'rec-' + Date.now(),
      name,
      description,
      tracks: tracks.map(t => ({
        id: t.id,
        title: t.title,
        artist: t.artist,
        duration: t.duration_seconds || t.duration || null,
        uri: t.audio_url || t.uri || null,
        cover_url: t.cover_url || null
      })),
      meta: { source: 'rule-based' }
    }
  }

  async _queryTracks(tags) {
    // Try to rank using popularity or feedback average if available
    const sql = `
      select m.id, m.title, m.artist, m.duration_seconds, m.cover_url, m.audio_url,
             coalesce(m.popularity, 0) 
             + coalesce(avg_f.avg_rating, 0) * 10 as score
      from music m
      left join (
        select track_id, avg(rating) as avg_rating
        from feedback
        group by track_id
      ) as avg_f on avg_f.track_id = m.id
      where (m.genre = any($1)) or (m.mood_tags && $1) or (m.activity_tags && $1)
      group by m.id, avg_f.avg_rating
      order by score desc nulls last
      limit 30
    `
    try {
      const r = await this.dbQuery(sql, [tags])
      return r.rows || []
    } catch (e) {
      // Fallback simpler query if schema differs
      const r = await this.dbQuery(
        `select id, title, artist, duration_seconds, cover_url, audio_url
         from music where (genre = any($1)) or (mood_tags && $1) or (activity_tags && $1)
         order by random() limit 30`,
        [tags]
      )
      return r.rows || []
    }
  }

  async _fetchFromExternal(tags, needed) {
    // Stub for future Spotify/other integration
    void tags; void needed
    return []
  }

  // Placeholder for future collaborative filtering
  async collaborativeFilter(userId) {
    void userId
    return []
  }
}

export function textEmotionClassifier(text) {
  return defaultTextEmotionClassifier(text)
}


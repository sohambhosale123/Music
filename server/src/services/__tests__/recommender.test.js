import { RecommendationEngine } from '../recommender.js'
import path from 'node:path'

function createEngine() {
  return new RecommendationEngine({
    dbQuery: async () => ({ rows: [] }),
    mappingsDir: path.resolve(path.dirname(new URL(import.meta.url).pathname), '../mappings')
  })
}

test('calm + study maps to lofi/ambient bucket', async () => {
  const engine = createEngine()
  const res = await engine.recommend({ moodText: 'calm and focused', activity: 'study' })
  expect(res.description).toMatch(/lofi|ambient|instrumental/i)
})

test('happy + travel maps to pop/indie/upbeat bucket', async () => {
  const engine = createEngine()
  const res = await engine.recommend({ moodText: 'feeling happy', activity: 'travel' })
  expect(res.description).toMatch(/pop|indie|upbeat/i)
})

test('angry + workout maps to rock/metal/electronic bucket', async () => {
  const engine = createEngine()
  const res = await engine.recommend({ moodText: 'angry', activity: 'workout' })
  expect(res.description).toMatch(/rock|metal|electronic/i)
})





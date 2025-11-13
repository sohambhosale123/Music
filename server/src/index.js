import express from 'express'
import cors from 'cors'
import morgan from 'morgan'
import multer from 'multer'
import adminRoutes from './routes/admin.js'

const app = express()
const port = Number(process.env.PORT || 4000)

app.use(cors())
app.use(express.json())
app.use(morgan('dev'))

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'server', port })
})

app.get('/api', (req, res) => {
  res.json({ message: 'Welcome to Mood Music API' })
})

app.use('/api/admin', adminRoutes)

// Privacy-first face analyze stub: accepts image multipart, returns derived label only.
const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 5 * 1024 * 1024 } })
app.post('/api/face-analyze', upload.single('image'), async (req, res) => {
  // NOTE: Images are not stored by default. Integrate a library like DeepFace or a cloud service here.
  // Example integration point:
  // const result = await deepface.analyze(req.file.buffer)
  // return res.json({ emotion: result.topLabel, confidence: result.score })
  return res.json({ emotion: 'neutral', confidence: 0.8 })
})

app.listen(port, () => {
  console.log(`Server listening on http://localhost:${port}`)
})

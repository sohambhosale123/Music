import express from 'express'
import cors from 'cors'
import morgan from 'morgan'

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

app.listen(port, () => {
  console.log(`Server listening on http://localhost:${port}`)
})

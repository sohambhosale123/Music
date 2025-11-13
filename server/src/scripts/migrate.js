import fs from 'node:fs'
import path from 'node:path'
import url from 'node:url'
import dotenv from 'dotenv'
import { pool } from '../db.js'

dotenv.config()

const __filename = url.fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

async function main() {
  const schemaPath = path.resolve(__dirname, '../../migrations/schema.sql')
  const sql = fs.readFileSync(schemaPath, 'utf8')
  await pool.query(sql)
  console.log('Migration applied')
  await pool.end()
}

main().catch(async (e) => { console.error(e); await pool.end(); process.exit(1) })





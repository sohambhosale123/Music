import dotenv from 'dotenv'
import pkg from 'pg'

dotenv.config()

const { Pool } = pkg
export const pool = new Pool({ connectionString: process.env.DATABASE_URL })

export function query(text, params) {
  return pool.query(text, params)
}





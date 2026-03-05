import { Pool } from '@neondatabase/serverless'

// Create a singleton pool instance
const pool = new Pool({ connectionString: process.env.DATABASE_URL })

export default pool

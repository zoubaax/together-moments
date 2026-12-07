import 'dotenv/config'
import { defineConfig } from 'drizzle-kit'

const url = (process.env.DIRECT_URL || process.env.DATABASE_URL || '').trim()

if (process.argv.includes('migrate') && !url) {
  throw new Error(
    'Set DATABASE_URL or DIRECT_URL in backend/.env before running db:migrate.',
  )
}
if (url && !/^postgres(ql)?:\/\//.test(url)) {
  throw new Error(
    'DATABASE_URL and DIRECT_URL must be PostgreSQL connection URLs.',
  )
}

export default defineConfig({
  schema: './src/db/schema.js',
  out: './drizzle',
  dialect: 'postgresql',
  ...(url ? { dbCredentials: { url } } : {}),
})

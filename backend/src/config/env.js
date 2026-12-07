import 'dotenv/config'
import { z } from 'zod'

const schema = z.object({
  PORT: z.coerce.number().default(5000),
  FRONTEND_URL: z.string().url(),
  CLERK_PUBLISHABLE_KEY: z.string().min(1),
  CLERK_SECRET_KEY: z.string().min(1),
  DATABASE_URL: z.string().min(1),
  SUPABASE_URL: z.string().url(),
  SUPABASE_SECRET_KEY: z.string().min(1),
  SUPABASE_PHOTOS_BUCKET: z.string().min(1),
})

const result = schema.safeParse(process.env)
if (!result.success) {
  const fields = [
    ...new Set(result.error.issues.map((issue) => issue.path.join('.'))),
  ]
  throw new Error(
    `Invalid backend configuration: ${fields.join(', ')}. Set these values in backend/.env.`,
  )
}

export const env = result.data

import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import { rateLimit } from 'express-rate-limit'
import { clerkMiddleware } from '@clerk/express'
import { env } from './config/env.js'
import { RATE_LIMIT_PER_MINUTE, API_JSON_LIMIT } from './config/limits.js'
import { stripRouter } from './modules/strips/strip.routes.js'
import { errorHandler } from './middleware/errors.js'
export const app = express()
app.disable('x-powered-by')
app.use(helmet())
app.use(cors({ origin: env.FRONTEND_URL }))
app.use(clerkMiddleware())
app.use(
  '/api/v1',
  rateLimit({ windowMs: 60000, limit: RATE_LIMIT_PER_MINUTE }),
  express.json({ limit: API_JSON_LIMIT }),
)
app.get('/api/v1/health', (req, res) => res.json({ status: 'ok' }))
app.use('/api/v1/strips', stripRouter)
app.use(errorHandler)

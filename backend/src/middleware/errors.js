import { ZodError } from 'zod'
export class HttpError extends Error {
  constructor(status, message) {
    super(message)
    this.status = status
  }
}
export const asyncRoute = (handler) => (req, res, next) =>
  Promise.resolve(handler(req, res)).catch(next)
export function errorHandler(error, req, res, next) {
  if (res.headersSent) return next(error)
  if (error instanceof ZodError)
    return res
      .status(400)
      .json({ error: 'Invalid request', details: error.flatten() })
  if (!error.status || error.status >= 500) console.error(error)
  res.status(error.status || 500).json({
    error:
      error.status && error.status < 500
        ? error.message
        : 'Internal server error',
  })
}

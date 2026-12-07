import { stripService } from '../modules/strips/strip.service.js'
import { pool } from '../db/index.js'
try {
  const count = await stripService.cleanupExpired()
  console.log(`Removed ${count} expired strips`)
} catch (error) {
  console.error(error)
  process.exitCode = 1
} finally {
  await pool.end()
}

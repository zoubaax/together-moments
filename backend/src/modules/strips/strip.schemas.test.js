import test from 'node:test'
import assert from 'node:assert/strict'
import { createStripSchema, completeStripSchema } from './strip.schemas.js'
const tinyJpeg = 'data:image/jpeg;base64,/9j/2Q=='
test('strip requests require exactly four JPEG photos and an allowed template', () => {
  assert.equal(
    createStripSchema.safeParse({
      template: 'classic',
      photos: Array(4).fill(tinyJpeg),
    }).success,
    true,
  )
  assert.equal(
    createStripSchema.safeParse({
      template: 'unknown',
      photos: Array(4).fill(tinyJpeg),
    }).success,
    false,
  )
  assert.equal(
    completeStripSchema.safeParse({ photos: Array(3).fill(tinyJpeg) }).success,
    false,
  )
  assert.equal(
    completeStripSchema.safeParse({
      photos: Array(4).fill('data:text/html;base64,PHNjcmlwdD4='),
    }).success,
    false,
  )
})

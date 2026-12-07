import { z } from 'zod'
import { PHOTO_COUNT, MAX_PHOTO_DATA_URL_LENGTH } from '../../config/limits.js'
const photo = z
  .string()
  .regex(/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/)
  .max(MAX_PHOTO_DATA_URL_LENGTH)
const photos = z.array(photo).length(PHOTO_COUNT)
export const createStripSchema = z.object({
  template: z.enum(['classic', 'postcard']),
  caption: z.string().max(80).default(''),
  photos,
})
export const completeStripSchema = z.object({ photos })
export const idSchema = z.uuid()

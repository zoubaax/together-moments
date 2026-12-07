import { createHash, randomBytes } from 'node:crypto'
import { storage } from '../../config/clients.js'
import { stripRepository } from './strip.repository.js'
import { HttpError } from '../../middleware/errors.js'
import {
  PHOTO_COUNT,
  MAX_PHOTO_BYTES,
  STRIP_LIFETIME_MS,
  SIGNED_URL_LIFETIME_SECONDS,
} from '../../config/limits.js'
const hash = (token) => createHash('sha256').update(token).digest('hex')
const token = () => randomBytes(32).toString('base64url')
async function uploadPhotos(id, participant, images) {
  const uploaded = []
  try {
    for (let slot = 0; slot < images.length; slot++) {
      const path = `${id}/${participant}/${slot}.jpg`
      const raw = Buffer.from(images[slot].split(',')[1], 'base64')
      if (raw.length > MAX_PHOTO_BYTES)
        throw new HttpError(413, 'Photo is too large')
      if (
        raw.length < 4 ||
        raw[0] !== 0xff ||
        raw[1] !== 0xd8 ||
        raw[2] !== 0xff
      )
        throw new HttpError(400, 'Invalid JPEG photo')
      const { error } = await storage.upload(path, raw, {
        contentType: 'image/jpeg',
        upsert: false,
      })
      if (error) throw error
      uploaded.push(path)
    }
    return uploaded.map((storagePath, slot) => ({
      stripId: id,
      participant,
      slot,
      storagePath,
    }))
  } catch (error) {
    if (uploaded.length) await storage.remove(uploaded)
    throw error
  }
}
export const stripService = {
  async create(creatorId, input) {
    const inviteToken = token()
    const strip = await stripRepository.create({
      creatorClerkId: creatorId,
      inviteHash: hash(inviteToken),
      template: input.template,
      caption: input.caption,
      expiresAt: new Date(Date.now() + STRIP_LIFETIME_MS),
    })
    let uploaded = []
    try {
      uploaded = await uploadPhotos(strip.id, 'creator', input.photos)
      await stripRepository.addPhotos(uploaded)
    } catch (error) {
      if (uploaded.length)
        await storage.remove(uploaded.map((photo) => photo.storagePath))
      await stripRepository.remove(strip.id)
      throw error
    }
    return { id: strip.id, inviteToken }
  },
  async get(id, creatorId, inviteToken) {
    const strip = await stripRepository.find(id)
    if (!strip || strip.expiresAt <= new Date())
      throw new HttpError(404, 'Strip unavailable')
    const creator = creatorId && strip.creatorClerkId === creatorId
    const partner = inviteToken && strip.inviteHash === hash(inviteToken)
    if (!creator && !partner) throw new HttpError(403, 'Access denied')
    const urls = await Promise.all(
      strip.photos.map(async (photo) => {
        const { data, error } = await storage.createSignedUrl(
          photo.storagePath,
          SIGNED_URL_LIFETIME_SECONDS,
        )
        if (error) throw error
        return {
          participant: photo.participant,
          slot: photo.slot,
          url: data.signedUrl,
        }
      }),
    )
    return {
      id: strip.id,
      template: strip.template,
      caption: strip.caption,
      status: strip.status,
      createdAt: strip.createdAt,
      role: creator ? 'creator' : 'partner',
      creator: Array.from(
        { length: PHOTO_COUNT },
        (_, i) =>
          urls.find((p) => p.participant === 'creator' && p.slot === i)?.url,
      ),
      partner:
        strip.status === 'completed'
          ? Array.from(
              { length: PHOTO_COUNT },
              (_, i) =>
                urls.find((p) => p.participant === 'partner' && p.slot === i)
                  ?.url,
            )
          : null,
    }
  },
  async complete(id, inviteToken, images) {
    const strip = await stripRepository.find(id)
    if (!strip || strip.expiresAt <= new Date())
      throw new HttpError(404, 'Strip unavailable')
    if (!inviteToken || strip.inviteHash !== hash(inviteToken))
      throw new HttpError(403, 'Access denied')
    if (strip.status !== 'waiting')
      throw new HttpError(409, 'Strip already completed')
    const photos = await uploadPhotos(id, 'partner', images)
    let success
    try {
      success = await stripRepository.complete(id, photos)
    } catch (error) {
      await storage.remove(photos.map((p) => p.storagePath))
      throw error
    }
    if (!success) {
      await storage.remove(photos.map((p) => p.storagePath))
      throw new HttpError(409, 'Strip already completed')
    }
    return { completed: true }
  },
  async renewInvite(id, creatorId) {
    const strip = await stripRepository.find(id)
    if (!strip || strip.expiresAt <= new Date())
      throw new HttpError(404, 'Strip unavailable')
    if (strip.creatorClerkId !== creatorId)
      throw new HttpError(403, 'Access denied')
    if (strip.status !== 'waiting')
      throw new HttpError(409, 'Strip already completed')
    const inviteToken = token()
    const updated = await stripRepository.updateInvite(id, hash(inviteToken))
    if (!updated) throw new HttpError(409, 'Strip already completed or expired')
    return { inviteToken }
  },
  async cleanupExpired() {
    const expired = await stripRepository.expired()
    let removed = 0
    for (const row of expired) {
      const strip = await stripRepository.find(row.id)
      if (!strip) continue
      const { error } = await storage.remove(
        strip.photos.map((photo) => photo.storagePath),
      )
      if (error) throw error
      await stripRepository.remove(row.id)
      removed++
    }
    return removed
  },
  async remove(id, creatorId) {
    const strip = await stripRepository.find(id)
    if (!strip) throw new HttpError(404, 'Strip unavailable')
    if (strip.creatorClerkId !== creatorId)
      throw new HttpError(403, 'Access denied')
    const { error } = await storage.remove(
      strip.photos.map((p) => p.storagePath),
    )
    if (error) throw error
    await stripRepository.remove(id)
    return { deleted: true }
  },
}

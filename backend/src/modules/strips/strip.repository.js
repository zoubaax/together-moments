import { and, eq, gt, lt } from 'drizzle-orm'
import { db } from '../../db/index.js'
import { strips, photos as photoTable } from '../../db/schema.js'

export const stripRepository = {
  async create(data) {
    const [strip] = await db.insert(strips).values(data).returning()
    return strip
  },
  async addPhotos(records) {
    await db.insert(photoTable).values(records)
  },
  async find(id) {
    const [strip] = await db
      .select()
      .from(strips)
      .where(eq(strips.id, id))
      .limit(1)
    if (!strip) return null
    const photos = await db
      .select()
      .from(photoTable)
      .where(eq(photoTable.stripId, id))
    return { ...strip, photos }
  },
  complete: (id, photoRecords) =>
    db.transaction(async (tx) => {
      const [updated] = await tx
        .update(strips)
        .set({ status: 'completed' })
        .where(
          and(
            eq(strips.id, id),
            eq(strips.status, 'waiting'),
            gt(strips.expiresAt, new Date()),
          ),
        )
        .returning({ id: strips.id })
      if (!updated) return false
      await tx.insert(photoTable).values(photoRecords)
      return true
    }),
  async expired() {
    return db
      .select({ id: strips.id })
      .from(strips)
      .where(lt(strips.expiresAt, new Date()))
  },
  async remove(id) {
    await db.delete(strips).where(eq(strips.id, id))
  },
  async updateInvite(id, inviteHash) {
    const [updated] = await db
      .update(strips)
      .set({ inviteHash })
      .where(
        and(
          eq(strips.id, id),
          eq(strips.status, 'waiting'),
          gt(strips.expiresAt, new Date()),
        ),
      )
      .returning({ id: strips.id })
    return Boolean(updated)
  },
}

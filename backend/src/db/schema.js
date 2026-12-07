import {
  pgTable,
  uuid,
  text,
  timestamp,
  integer,
  uniqueIndex,
} from 'drizzle-orm/pg-core'

export const strips = pgTable('strips', {
  id: uuid('id').primaryKey().defaultRandom(),
  creatorClerkId: text('creator_clerk_id').notNull(),
  template: text('template').notNull(),
  caption: text('caption').notNull().default(''),
  status: text('status').notNull().default('waiting'),
  inviteHash: text('invite_hash').notNull().unique(),
  createdAt: timestamp('created_at', { withTimezone: true })
    .notNull()
    .defaultNow(),
  expiresAt: timestamp('expires_at', { withTimezone: true }).notNull(),
})

export const photos = pgTable(
  'photos',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    stripId: uuid('strip_id')
      .notNull()
      .references(() => strips.id, { onDelete: 'cascade' }),
    slot: integer('slot').notNull(),
    participant: text('participant').notNull(),
    storagePath: text('storage_path').notNull().unique(),
    createdAt: timestamp('created_at', { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => [
    uniqueIndex('photos_strip_id_participant_slot_key').on(
      table.stripId,
      table.participant,
      table.slot,
    ),
  ],
)

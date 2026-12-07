import { getAuth } from '@clerk/express'
import { stripService } from './strip.service.js'
import {
  createStripSchema,
  completeStripSchema,
  idSchema,
} from './strip.schemas.js'
import { HttpError } from '../../middleware/errors.js'
const creatorId = (req) => {
  const id = getAuth(req).userId
  if (!id) throw new HttpError(401, 'Sign in to create a strip')
  return id
}
const invite = (req) => req.get('x-invite-token')
export const stripController = {
  create: async (req, res) =>
    res
      .status(201)
      .json(
        await stripService.create(
          creatorId(req),
          createStripSchema.parse(req.body),
        ),
      ),
  get: async (req, res) =>
    res.json(
      await stripService.get(
        idSchema.parse(req.params.id),
        getAuth(req).userId,
        invite(req),
      ),
    ),
  complete: async (req, res) =>
    res.json(
      await stripService.complete(
        idSchema.parse(req.params.id),
        invite(req),
        completeStripSchema.parse(req.body).photos,
      ),
    ),
  renewInvite: async (req, res) =>
    res.json(
      await stripService.renewInvite(
        idSchema.parse(req.params.id),
        creatorId(req),
      ),
    ),
  remove: async (req, res) =>
    res.json(
      await stripService.remove(idSchema.parse(req.params.id), creatorId(req)),
    ),
}

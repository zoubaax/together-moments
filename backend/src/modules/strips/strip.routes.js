import { Router } from 'express'
import { asyncRoute } from '../../middleware/errors.js'
import { stripController } from './strip.controller.js'
export const stripRouter = Router()
stripRouter.post('/', asyncRoute(stripController.create))
stripRouter.get('/:id', asyncRoute(stripController.get))
stripRouter.post('/:id/photos', asyncRoute(stripController.complete))
stripRouter.post('/:id/invites', asyncRoute(stripController.renewInvite))
stripRouter.delete('/:id', asyncRoute(stripController.remove))

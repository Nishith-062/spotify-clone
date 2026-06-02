import express from 'express'
import { checkAdmin, createAlbum, createSong, deleteAlbum, deleteSong } from '../controller/admin.controller.js'
import { ProtectRoute, requireAdmin } from '../middleware/auth.middleware.js'

const router=express.Router()

router.use(ProtectRoute,requireAdmin)

router.get('/checkAdmin',checkAdmin)

router.post('/songs',createSong)
router.delete('/songs/:id',deleteSong)

router.post('/albums',createAlbum)
router.delete('/albums/:id',deleteAlbum)

export default router
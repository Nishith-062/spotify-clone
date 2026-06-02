import express from 'express'
import { ProtectRoute, requireAdmin } from '../middleware/auth.middleware.js'
import { getAllSongs, getFeaturedSongs, getMadeForYouSongs, getTrendingSongs } from '../controller/song.controller.js'

const router=express.Router()

router.get('/',ProtectRoute,requireAdmin,getAllSongs)
router.get('/featured',getFeaturedSongs)
router.get('/made-for-you',getMadeForYouSongs)
router.get('/trending',getTrendingSongs)

export default router
import express from 'express'
import { ProtectRoute } from '../middleware/auth.middleware.js';
import { getAllUsers, getMessages } from '../controller/user.controller.js';

const router=express.Router()

router.get('/',ProtectRoute,getAllUsers)
router.get('/messages/:id',ProtectRoute,getMessages)

export default router
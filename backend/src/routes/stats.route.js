import express from 'express'
import { ProtectRoute, requireAdmin } from '../middleware/auth.middleware.js'
import { Song } from '../models/song.model.js'
import { User } from '../models/user.model.js'
import { Album } from '../models/album.model.js'

const router=express.Router()

router.get('/',ProtectRoute,requireAdmin,async (req,res,next) => {
    try {
        // const totalSongs=await Song.countDocuments()
        // const totalUsers=await User.countDocuments()
        // const totalAlbums=await Album.countDocuments()

        const [totalSongs,totalAlbums,totalUsers,totalArtists]=await Promise.all([
            Song.countDocuments(),
            Album.countDocuments(),
            User.countDocuments(),
            Song.aggregate([
                
                   {$unionWith:{
                        coll:"albums",
                        pipeline:[]
                    }},
                    {
                        $group:{
                            _id:'$artist'
                        }
                    },
                    {
                        $count:'count'
                    }

                
            ])
        ])

        res.json({
            totalAlbums,
            totalSongs,
            totalUsers,
            totalArtists:uniqueArtists[0]?.count || 0
        })
        
    } catch (error) {
        next(error)
        
    }
})

export default router
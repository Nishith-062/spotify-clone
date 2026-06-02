import {Album} from "../models/album.model.js";
export const getAllAlbums = async (req, res, next) => {
  try {
    const albums = await Album.find();
    if (!albums) {
      res.status(404).json({ message: "Album is not found" });
    }
    res.status(200).json(albums);
  } catch (error) {
    console.log("get all albums", error);
    next(error);
  }
};

export const getAlbumById=async (req,res,next) => {
    try {
        const {albumId}=req.params
        const album=await Album.findById(albumId).populate('songs')
        res.status(200).json(album)
    } catch (error) {
        console.log('error in getablumbyid',error);
        next(error)
        
    }
    
}

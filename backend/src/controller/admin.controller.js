import { Song } from "../models/song.model.js";
import { Album } from "../models/album.model.js";
import cloudinary from "../lib/cloudinary.js";

const uploadCloudinary = async (file) => {
  try {
    const result = await cloudinary.uploader.upload(file.tempFilePath, {
      resource_type: "auto",
    });
    return result.secure_url;
  } catch (error) {
    console.log(error);
  }
};

export const createSong = async (req, res, next) => {
  try {
    if (!req.files && !req.files.audioFile && !req.files.imageFile) {
      return res.status(400).json({ message: "please upload all the files" });
    }

    const { title, artist, albumId, duration } = req.body;
    const audioFile = req.files.audioFile;
    const imageFile = req.files.imageFile;

    const imageUrl = uploadCloudinary(imageFile);
    const audioUrl = uploadCloudinary(audioFile);

    const song = new Song({
      title,
      artist,
      imageUrl,
      audioUrl,
      duration,
      albumId: albumId || null,
    });
    song.save();
    if (albumId) {
      await Album.findByIdAndUpdate(albumId, {
        $push: {
          songs: song._id,
        },
      });
    }
    return res.status(200).json({ message: "Successfully added" });
  } catch (error) {
    console.log(error);
    next(error);
  }
};

export const deleteSong = async (req, res, next) => {
  try {
    const { id } = req.params;
    const song = Song.findById(id);

    if (song.albumId) {
      Album.findByIdAndUpdate(song.albumId, {
        $pull: { songs: song._id },
      });
    }
    await Song.findByIdAndDelete(id);
    res.status(200).json({ message: "Song deleted successfully" });
  } catch (error) {
    console.log("error in deleting Song", error);
    next(error);
  }
};

export const createAlbum=async (req,res,next) => {
    try {
        const {title,artist,releaseYear}=req.body
        const imageFile=req.files.imageFile
        const imageUrl=await uploadCloudinary(imageFile)
        const newAlbum=new Album({
            title,
            imageUrl,
            artist,
            releaseYear,
        })
        await newAlbum.save()

        res.status(200).json({message:'successfully Created new album'})
    } catch (error) {
        console.log('error in creating album',error)
        next(error)
        
    }
}

export const deleteAlbum=async (req,res,next) => {
    try {
        const {id}=req.params
        await Song.deleteMany({albumId:id})
        await Album.findByIdAndDelete(id)
        res.status(200).json({message:'Album deleted successfully'})

    } catch (error) {
        console.log('error in deleting album',error);
        next(error)
        
        
    }
    
}

export const checkAdmin=async (req,res,next) => {
    res.status(200).json({admin:true})
}

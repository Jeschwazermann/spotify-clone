import { uploadToCloudinary } from "../lib/cloudinary.js";
import { Album } from "../models/album.model.js";
import { Song } from "../models/song.model.js";

export const createSong = async (req, res, next) => {
  const { title, artist, albumId, duration } = req.body;
  const audioFile = req.files.audioFile;
  const imageFile = req.files.imageFile;

  try {
    if (!req.files || !req.files.audioFile || !req.files.imageFile) {
      return res.status(400).json({ message: "Please upload all files" });
    }

    const audioUrl = await uploadToCloudinary(audioFile);
    const imageUrl = await uploadToCloudinary(imageFile);

    const song = new Song.create({
      title,
      artist,
      audioUrl,
      imageUrl,
      duration,
      albumId: albumId || null,
    });

    await song.save();

    //if songs belong to an album., update the album's songs array

    if (albumId) {
      await Album.findByIdAndUpdate(albumId, {
        $push: { songs: song._id },
      });
    }
    res.status(201).json(song);
  } catch (error) {
    console.log();
    next(error);
  }
};

export const deleteSong = async (req, res) => {
  const { id } = req.params;
  try {
    const song = await Song.findById(id);

    //if song belongs to an album, update the album's songs array
    if (song.albumId) {
      await Album.findByIdAndUpdate(song.albumId, {
        $pull: { songs: song._id },
      });
    }

    await Song.findByIdAndDelete(id);
    res.status(200).json({ message: "song deleted successfully" });
  } catch (error) {
    console.log("Error in deleteSong controller", error);

    next(error);
  }
};
export const createAlbum = async (req, res) => {
  const { title, artist, releaseYear } = req.body;
  const { imageFile } = req.files;

  try {
    const imageUrl = await uploadToCloudinary(imageFile);

    const album = new Album.create({
      title,
      artist,
      imageUrl,
      releaseYear,
    });

    await album.save();

    res.status(200).json({ message: " Album created", album });
  } catch (error) {
    console.log("Error in createAlbum", error);
    next(error);
  }
};
export const deleteAlbum = async (req, res, next) => {
  const id = req.params.id;

  try {
    await Song.deleteMany({ albumId: id });
    await Album.findByIdAndDelete(id);
    res.status(200).json({ message: "Album deleted successfully" });
  } catch (error) {
    console.log("Error in deleteAlbum", error);
    next(error);
  }
};

export const checkAdmin = async (req, res, next) => {
  res.status(200).json({ admin: true });
};

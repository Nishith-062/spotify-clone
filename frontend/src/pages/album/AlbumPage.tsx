import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import useMusicStore from "@/stores/useMusicStore";
import usePlayStore from "@/stores/usePlayStore";
import { Music, Pause, Play, Timer } from "lucide-react";
import { useEffect } from "react";
import { useParams } from "react-router-dom";

const findDuration = (time: number): string => {
  const minutes = Math.floor(time / 60);
  const seconds = time % 60;

  return `${minutes}:${seconds.toString().padStart(2, "0")}`;
};

const AlbumPage = () => {
  const { albumId } = useParams();
  const { fetchAlbumById, currentAlbum } = useMusicStore();
  const { currentSong, playAlbum, togglePlay, isPlaying } = usePlayStore();
  useEffect(() => {
    if (albumId) fetchAlbumById(albumId);
    if (!currentAlbum) return;
  }, [fetchAlbumById, albumId]);
  // console.log(currentAlbum);

  const handlePlayAlbum = () => {
    
    if (!currentAlbum) return;

    const isCurrentAlbumPlaying = currentAlbum?.songs.some(
      (song) => song._id === currentSong?._id
    );
    if (isCurrentAlbumPlaying) togglePlay();
    else {
      // start playing the album from the beginning
      playAlbum(currentAlbum?.songs, 0);
    }
  };

  const handlePlaySong = (index: number) => {
    
    if (!currentAlbum) return;
    

    playAlbum(currentAlbum?.songs, index);
  };

  return (
    <div className="h-full flex flex-col">
      <ScrollArea className="h-full rounded-md">
        <div className="relative min-h-full">
          <div
            className="absolute w-full bg-gradient-to-b from-[#5038a0]/80 via-zinc-900/80
					 to-zinc-900 pointer-events-none"
            aria-hidden="true"
          >
            <div className="flex flex-col p-4 gap-3">
              <div className="flex gap-8 flex-wrap">
                <img
                  className="size-70"
                  src={currentAlbum?.imageUrl}
                  alt={currentAlbum?.title}
                />

                <div className="flex flex-col gap-4 self-end">
                  <p className="font-bold text-md">Album</p>
                  <p className="text-7xl font-bold">{currentAlbum?.title}</p>
                  <div className="flex gap-2">
                    <span className="font-bold text-md">Various Artists</span>
                    <span>• {currentAlbum?.songs.length} songs</span>
                    <span>• {currentAlbum?.releaseYear}</span>
                  </div>
                </div>
              </div>

              <div>
                <div className="pointer-events-auto">
                  <Button
                    onClick={handlePlayAlbum}
                    size="icon"
                    className="w-14 h-14 rounded-full bg-green-500 hover:bg-green-400 
                hover:scale-105 transition-all"
                  >
                    {isPlaying &&
                    currentAlbum?.songs.some(
                      (song) => song._id === currentSong?._id
                    ) ? (
                      <Pause className="h-7 w-7 text-black" />
                    ) : (
                      <Play className="h-7 w-7 text-black" />
                    )}
                  </Button>{" "}
                  </div>
              </div>
            </div>

            {/* table  */}

            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[100px]">#</TableHead>
                  <TableHead>Title</TableHead>
                  <TableHead>Released Date</TableHead>
                  <TableHead className="text-right">
                    <Timer />
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody className="pointer-events-auto">
                {currentAlbum?.songs.map((song, i) => (
                  //   <div>{song.imageUrl}</div>

                  <TableRow onClick={() => handlePlaySong(i)} key={i}>
                    <TableCell>{currentSong?._id===song._id?<Music/>:i+1}</TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        <img src={song.imageUrl} className="size-10" alt="" />
                        <div>
                          <p className="">{song.title}</p>
                          <p>{song.artist}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>{song.createdAt.split("T")[0]}</TableCell>
                    <TableCell>{findDuration(song.duration)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>
      </ScrollArea>
    </div>
  );
};

export default AlbumPage;

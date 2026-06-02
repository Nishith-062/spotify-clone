import usePlayStore from "@/stores/usePlayStore";
import { Slider } from "@/components/ui/slider";
import  { useEffect, useRef, useState } from "react";
import {
  Laptop2,
  ListMusic,
  Mic2,
  Pause,
  Play,
  Repeat,
  Shuffle,
  SkipBack,
  SkipForward,
  Volume1,
} from "lucide-react";
import { Button } from "@/components/ui/button";


const formatTime=(time:number)=>{
  const seconds=Math.floor(time%60)
  const minutes=Math.floor(time/60)
  return `${minutes}:${seconds} `

}

const PlayBackControls = () => {
  const { currentSong, isPlaying, togglePlay, playNext, playPrevious } =
    usePlayStore();
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [volume, setVolume] = useState<number>(50);
  const [time, setTime] = useState(0);
  const [duration, setDurartion] = useState(0);

  useEffect(() => {
    audioRef.current = document.querySelector("audio");

    const audio = audioRef.current;

    if (!audio) return;
    const updateTime = () => setTime(audio.currentTime);
    const updateDuration = () => setDurartion(audio.duration);

    audio.addEventListener("timeupdate", updateTime);
    audio.addEventListener("loadedmetadata", updateDuration);

    const handleEnded = () => {
      usePlayStore.setState({ isPlaying: false });
    };

    audio.addEventListener("ended", handleEnded);

    return () => {
      audio.removeEventListener("timeupdate", updateTime);
      audio.removeEventListener("timeupdate", updateDuration);
      audio.removeEventListener("timeupdate", handleEnded);
    };
  }, [currentSong]);

  const handleSeek=(value:number[])=>{
    if(!audioRef.current) return
    audioRef.current.currentTime=value[0]
  }

  return (
    <footer className="p-4 h-25 bg-zinc-900 flex">
      {/* image song */}
      <div className="hidden sm:flex flex-1  gap-2">
        {currentSong && (
          <img
            className="size-12 rounded-xs"
            src={currentSong?.imageUrl}
            alt=""
          />
        )}{" "}
        <div className="flex flex-col">
          <span className="text-sm font-medium">{currentSong?.title}</span>
          <span className="text-xs text-zinc-400">{currentSong?.artist}</span>
        </div>
      </div>

      {/* controls */}
      <div className="flex-2 flex flex-col gap-4">
        <div className="flex gap-10 justify-center">
          <Button className="hidden sm:flex" disabled={!currentSong}>
            <Shuffle className="size-5" />
          </Button>
          <Button onClick={()=>{console.log('asdf'); playPrevious()}} disabled={!currentSong}>
            <SkipBack className="size-5" />
          </Button>
          <Button onClick={togglePlay} disabled={!currentSong} className="p-0">
            {isPlaying ? (
              <Pause className="size-5 p-0 m-0" />
            ) : (
              <Play className="size-5 p-0 m-0" />
            )}{" "}
          </Button>
          <Button disabled={!currentSong} onClick={()=>{playNext()}}>
            <SkipForward className="size-5" />
          </Button>

          <Button className="hidden sm:flex" disabled={!currentSong}>
            <Repeat className="size-5" />
          </Button>
        </div>
        <div className="flex gap-2">
          <span>{formatTime(time)}</span>
          <Slider
            value={[time]}
            max={duration}
            onValueChange={handleSeek}
          />
          <span>{formatTime(duration)}</span>

        </div>
      </div>

      {/* volume */}
      <div className="hidden flex-1 sm:flex justify-center items-center gap-2">
        <Button
          size="icon"
          variant="ghost"
          className="hover:text-white text-zinc-400"
        >
          <Mic2 className="h-4 w-4" />
        </Button>
        <Button
          size="icon"
          variant="ghost"
          className="hover:text-white text-zinc-400"
        >
          <ListMusic className="h-4 w-4" />
        </Button>
        <Button
          size="icon"
          variant="ghost"
          className="hover:text-white text-zinc-400"
        >
          <Laptop2 className="h-4 w-4" />
        </Button>

        <div className="flex items-center gap-2">
          <Button
            size="icon"
            variant="ghost"
            className="hover:text-white text-zinc-400"
          >
            <Volume1 className="h-4 w-4" />
          </Button>

          <Slider
            value={[volume]}
            max={100}
            step={1}
            onValueChange={(value) => {
              if (!audioRef.current) return;

              setVolume(value[0]);
              audioRef.current.volume = value[0] / 100;
            }}
            className="w-24 hover:cursor-grab active:cursor-grabbing"
          />
        </div>
      </div>
    </footer>
  );
};

export default PlayBackControls;

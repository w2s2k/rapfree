import AudioPlayer, {
  ActiveUI,
  InterfaceGridTemplateArea,
  PlayerPlacement,
  PlayListPlacement,
  ProgressUI,
  VolumeSliderPlacement
} from "react-modern-audio-player";
import { useEffect, useRef, useState } from "react";
import { playList } from "./playList";
import {isMobile} from 'react-device-detect';

export default function App({isPlaying, audioRef,setIsPlaying,seekTime, onEnded, onTimeUpdate, onLoadedData}) {
  const [progressType, setProgressType] = useState<ProgressUI>("bar");
  const [playerPlacement, setPlayerPlacement] = useState<PlayerPlacement>(
    "bottom-left"
  );
  const [interfacePlacement, setInterfacePlacement] = useState<
    InterfaceGridTemplateArea
  >(isMobile ? {
      "artwork": "row1-2",
      "playList": "row1-3",
      "trackInfo": "row2-2",
      "trackTimeCurrent": "row3-1",
      "progress": "row3-2",
      "trackTimeDuration": "row3-3",
      "playButton": "row4-2",
      "repeatType": "row4-1",
      "volume": "row4-3"
  } : {});
  const [playListPlacement, setPlayListPlacement] = useState<PlayListPlacement>(
    "top"
  );
  const [volumeSliderPlacement, setVolumeSliderPlacement] = useState<
    VolumeSliderPlacement
  >();
  const [theme, setTheme] = useState<"dark" | "light" | undefined>();
  const [width, setWidth] = useState("100vw");
  const [activeUI, setActiveUI] = useState<ActiveUI>({ all: true });
  
  
  const placement = {
    interface: {
      customComponentsArea: {
        playerCustomComponent: "row1-10",
      },
    } as InterfacePlacement<11>,
    /**
     * you should set generic value of `InterfacePlacement` as interfaces max length for auto-complete aria type such as "row-1-10"
     * generic value must plus 1 than interfaces length because of 0 index
    */
  };

  if (audioRef.current) {
    if (isPlaying) {
      audioRef.current.play();
    } else {
      audioRef.current.pause();
    }
  }

  useEffect(() => {
    const audio = audioRef.current;
    window.audio=audio
    const handlePlay = () => {
      setIsPlaying(true)
      console.log("Audio track started playing.");
    };

    const handlePause = () => {
      setIsPlaying(false)
      console.log("Audio track was paused.");
    };

    const handleEnded = () => {
      alert("Audio track was Ended.");
      setIsEnded(true)
    };
    const handleKeyDownSpace = (event)=>{
      if (event.code === "Space") {
        // Perform your desired action here
        if(audio.paused){
          audio.play()
        }else{
          audio.pause()
        }
      }
    }
    document.addEventListener("keydown", handleKeyDownSpace);
    audio.addEventListener("play", handlePlay);
    audio.addEventListener("pause", handlePause);
    audio.addEventListener("loadeddata",onLoadedData)
    audio.addEventListener("timeupdate", onTimeUpdate);

    return () => {
      audio.removeEventListener("play", handlePlay);
      audio.removeEventListener("pause", handlePause);
      document.removeEventListener("keydown", handleKeyDownSpace);
    };
  }, []);

  return (
    <AudioPlayer
    audioInitialState={{
      isPlaying:isPlaying,
      curPlayId:1
    }}
    audioRef={audioRef}
    playList={playList}
    activeUI={{
      ...activeUI,
      progress: progressType
    }}
    placement={{
      player: playerPlacement,
      interface: {
        templateArea: interfacePlacement
      },
      playList: playListPlacement,
      volumeSlider: volumeSliderPlacement
    }}
    rootContainerProps={{
      colorScheme: theme,
      width
    }}
/>

  );
}

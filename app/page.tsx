"use client"
import React, { useState } from 'react';
import { Box } from '@mui/material';
import { makeStyles } from '@mui/styles';
import Lyrics from '@/ui/lyrics';
import dynamic from 'next/dynamic';
const Player = dynamic(() => import('../ui/player'), {
  ssr: false
});

const useStyles = makeStyles({
  root: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    height: '100%',
    
  },
});
export default () => {
  const classes = useStyles();
  const [isPlaying, setIsPlaying] =useState(false);
  const [duration, setDuration] = useState(90);
  const [seekTime, setSeekTime] = useState(0);
  const [secondsEachWord, setSecondsEachWord] = useState(7);
  const [appTime, setAppTime] = useState(-1);
  const audioRef = React.useRef(null);

  console.log({isPlaying,audio:audioRef.current,appTime,duration})
  return (
   <div className={classes.root}>
      <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: "center",justifyContent: "center",p:3 }}>
        <Lyrics audioRef={audioRef} isPlaying={isPlaying} appTime={appTime} duration={duration} secondsEachWord={secondsEachWord} /> 
      </Box>
      <div className={classes.player}>
        <Player 
          seekTime={seekTime} 
          isPlaying={isPlaying} 
          audioRef={audioRef} 
          setIsPlaying={setIsPlaying} 
          onTimeUpdate={(event) => setAppTime(event.target.currentTime)}
          onLoadedData={(event) => setDuration(event.target.duration)}
        />
      </div>
    </div>
  )
}
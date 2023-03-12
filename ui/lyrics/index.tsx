
import React, { MutableRefObject } from "react"
import Lyrics from "./lyrics"
import {getRandomSubject,getRandomWordBySubject} from './utility'
import { useEffect, useState } from "react";
import { Card, CardContent, CircularProgress, IconButton, Tooltip, Typography } from "@mui/material";
import { Box } from "@mui/system";
import { isMobile } from 'react-device-detect';
import RefreshIcon from '@mui/icons-material/Refresh';
import randomPick from "@/utility/random.generation";
import MovingText from 'react-moving-text'
import stopTexts from './stop.text.json'
import defaultWords from './words.json';

import { iterateArray } from '@/utility/random.generation';

export default ({audioRef,isPlaying,appTime,duration,secondsEachWord}:{audioRef:any,isPlaying:boolean,appTime:number,duration:GLfloat,secondsEachWord:number})=>{
    
    const [subject,setSubject] = useState("");
    const [words,setWords] = useState([]);
    const [stopText,setstopText] = useState("");

    const handleSubjectChange = ()=>{
        console.log("CHANING SUBJECT")
        const randomSubject = getRandomSubject();
        const wordsBySubject = defaultWords.filter(word => word.subject === randomSubject)
        const RandomWordsBySeconds:any = iterateArray(wordsBySubject,secondsEachWord,duration)
        console.log({RandomWordsBySeconds,randomSubject,wordsBySubject})
        setSubject(randomSubject);
        setWords(RandomWordsBySeconds)
    }

    useEffect(() => {
        handleSubjectChange();
        const randomStopText:any = randomPick(stopTexts);
        setstopText(randomStopText)
      }, []);

      console.log("NEW SUBJECT",{subject,appTime,words})
    return (
        <>
            <Card sx={{display: 'flex',alignItems: "center",justifyContent: "center", width: isMobile ? "75vw" : "50vw",height:"40vh" }}>
                <CardContent sx={{ display: 'flex',alignItems: "center",justifyContent: "center" }}>
                {!audioRef.current && appTime===-1 
                    ?
                    <Typography align="center" fontFamily="poppins" fontSize={isMobile ? "10px" :"30px" } color="white">
                        {stopText || <CircularProgress  color="inherit" size={"50px"} />}
                    </Typography>
                    :
                    isPlaying ? 
                    <Lyrics words={words} appTime={appTime}/> 
                    :
                    <Typography align="center" fontFamily="poppins" fontSize={isMobile ? "20px" :"30px" }  color="white">
                        Why not playing?
                    </Typography>
                }
                </CardContent>
            </Card>
            {isPlaying ? <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: "center",justifyContent: "center",p:3 }}>
                <MovingText
                    type="slideInFromBottom"
                    duration="1000ms"
                    delay="0s"
                    direction="normal"
                    timing="ease-in"
                    iteration="1"
                    fillMode="both">
                    <Tooltip title="Change to random subject">
                        <IconButton onClick={(e)=>handleSubjectChange()} size="large" color='primary' sx={{ color: "white"}}  aria-label="Change word" >
                            <RefreshIcon fontSize='large' />
                        </IconButton>
                    </Tooltip>
                </MovingText>
            </Box> : null} 
        </>
    )
}
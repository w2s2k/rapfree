import  React, { useEffect, useState } from 'react';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import {isMobile} from 'react-device-detect';

import CardContent from '@mui/material/CardContent';

import Typography from '@mui/material/Typography';
import MovingText from 'react-moving-text'
import RefreshIcon from '@mui/icons-material/Refresh';
import { IconButton } from '@mui/material';

import {getRandomWordFromSubject} from './utility'
function getWordAtTime(words, time) {
  for (let i = 0; i < words.length; i++) {
    if (words[i].start <= time && (i == words.length - 1 || time < words[i + 1].start)) {
      return words[i];
    }
  }
  return null;
}
export default function BasicCard({words,appTime}) {
  const currentWord = getWordAtTime(words,appTime)
  
  console.log({currentWord})
  
  
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: "center",justifyContent: "center",p:3 }}>
        <Typography fontFamily="poppins" variant="caption" sx={{ fontSize: 14,mb:1 }} color="white" gutterBottom>
            <MovingText
                type="slideInFromBottom"
                duration="1000ms"
                delay="0s"
                direction="normal"
                timing="ease-in"
                iteration="1"
                fillMode="both">
                {currentWord.subject}
            </MovingText>
        </Typography>
        <Typography fontFamily="poppins" id="current-word" variant="h2" component="div" color="white">
            <MovingText
                id={"current-word-tip"}
                type="slideInFromBottom"
                duration="1000ms"
                delay="100ms"
                direction="normal"
                timing="ease-in"
                iteration="1"
                fillMode="both">
                {currentWord.word}
            </MovingText>
        </Typography>
    </Box>
  );
}
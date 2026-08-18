"use client";

import React, { createContext, useContext, useEffect, useRef, useState } from "react";

interface AudioContextType {
  isPlaying: boolean;
  toggleAudio: () => void;
  frequencyData: Uint8Array | null;
  getAverageFrequency: () => number;
}

const AudioVisualContext = createContext<AudioContextType>({
  isPlaying: false,
  toggleAudio: () => {},
  frequencyData: null,
  getAverageFrequency: () => 0,
});

export function AudioVisualProvider({ children }: { children: React.ReactNode }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyzerRef = useRef<AnalyserNode | null>(null);
  const dataArrayRef = useRef<Uint8Array | null>(null);
  const audioElRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Create audio element for the cinematic dark synth track
    const audio = new Audio("https://cdn.pixabay.com/audio/2022/10/25/audio_248c82ebfc.mp3");
    audio.loop = true;
    audio.crossOrigin = "anonymous";
    audioElRef.current = audio;

    return () => {
      audio.pause();
      if (audioContextRef.current) {
        audioContextRef.current.close();
      }
    };
  }, []);

  const toggleAudio = () => {
    if (!audioElRef.current) return;

    if (!audioContextRef.current) {
      // Initialize Web Audio API on first interaction to bypass browser autoplay blocks
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const analyzer = audioCtx.createAnalyser();
      analyzer.fftSize = 256;
      
      const source = audioCtx.createMediaElementSource(audioElRef.current);
      source.connect(analyzer);
      analyzer.connect(audioCtx.destination);
      
      const bufferLength = analyzer.frequencyBinCount;
      const dataArray = new Uint8Array(bufferLength);
      
      audioContextRef.current = audioCtx;
      analyzerRef.current = analyzer;
      dataArrayRef.current = dataArray;
    }

    if (isPlaying) {
      audioElRef.current.pause();
      setIsPlaying(false);
    } else {
      audioContextRef.current.resume();
      audioElRef.current.play().catch(e => console.error("Audio play blocked", e));
      setIsPlaying(true);
    }
  };

  const getAverageFrequency = () => {
    if (!analyzerRef.current || !dataArrayRef.current) return 0;
    analyzerRef.current.getByteFrequencyData(dataArrayRef.current);
    
    let sum = 0;
    for (let i = 0; i < dataArrayRef.current.length; i++) {
      sum += dataArrayRef.current[i];
    }
    return sum / dataArrayRef.current.length;
  };

  return (
    <AudioVisualContext.Provider value={{
      isPlaying,
      toggleAudio,
      frequencyData: dataArrayRef.current,
      getAverageFrequency
    }}>
      {children}
    </AudioVisualContext.Provider>
  );
}

export const useAudioVisual = () => useContext(AudioVisualContext);

import React, { useState, useEffect, useRef } from 'react'
import AudioControls from './AudioControls';

const AudioPlayer = ({ song }) => {
    const [trackIndex, setTrackIndex] = useState(0);
    const [isPlaying, setIsPlaying] = useState(false);

    // Destructure for conciseness
    const { by, name, music, img } = song[trackIndex];

    // Refs
    const audioRef = useRef(new Audio(music));
    const intervalRef = useRef();
    const isReady = useRef(false);

    const startTimer = () => {
        // Clear any timers already running
        clearInterval(intervalRef.current);

        intervalRef.current = setInterval(() => {
            if (audioRef.current.ended) {
                toNextTrack();
            }
        }, [1000]);
    };

    const toPrevTrack = () => {
        if (trackIndex - 1 < 0) {
            setTrackIndex(song.length - 1);
        } else {
            setTrackIndex(trackIndex - 1);
        }
    };

    const toNextTrack = () => {
        if (trackIndex < song.length - 1) {
            setTrackIndex(trackIndex + 1);
        } else {
            setTrackIndex(0);
        }
    };

    useEffect(() => {
        if (isPlaying) {
            audioRef.current.play();
            startTimer();
        }
        else {
            audioRef.current.pause();
        }
    }, [isPlaying]);

    // Handles cleanup and setup when changing tracks
    useEffect(() => {
        audioRef.current.pause();

        audioRef.current = new Audio(music);

        if (isReady.current) {
            audioRef.current.play();
            setIsPlaying(true);
            startTimer();
        } else {
            // Set the isReady ref as true for the next pass
            isReady.current = true;
        }
    }, [trackIndex]);

    useEffect(() => {
        // Pause and clean up on unmount
        return () => {
            audioRef.current.pause();
            clearInterval(intervalRef.current);
        };
    }, []);
    return (
        <div className="audio-player">
            <div className="flex gap-20">
                <div className='w-20 border p-2 rounded-lg'>
                    <img
                        className="object-contain"
                        src={img}
                        alt={`track artwork for ${name} by ${by}`}
                    />
                </div>
                <div className='flex flex-col justify-center items-center gap-1'>
                    <h2 className="font-epilogue font-bold text-lg capitalize">{name}</h2>
                    <h3 className="font-epilogue text-sm text-gray-400">{by}</h3>
                    <AudioControls
                        isPlaying={isPlaying}
                        onPrevClick={toPrevTrack}
                        onNextClick={toNextTrack}
                        onPlayPauseClick={setIsPlaying}
                    />
                </div>
            </div>
        </div>
    )
}

export default AudioPlayer
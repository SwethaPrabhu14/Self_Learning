import { Play, Pause, SkipBack, SkipForward, Volume2 } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { useState, useEffect, useRef } from 'react';

interface Song {
  id: number;
  title: string;
  artist: string;
  album: string;
  filename?: string;
  duration: number;
  url?: string;
}

export const MediaPlayer = () => {
  const [songs, setSongs] = useState<Song[]>([]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState([50]); // Start with 50% volume
  const [progress, setProgress] = useState([0]);
  const [currentSongIndex, setCurrentSongIndex] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [loading, setLoading] = useState(true);
  const [audioError, setAudioError] = useState<string>("");
  
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // Enable audio on first user interaction
  const enableAudio = () => {
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    if (audioContext.state === 'suspended') {
      audioContext.resume();
    }
  };

  // Load songs from JSON
  useEffect(() => {
    const loadSongs = async () => {
      try {
        const response = await fetch('/songs/songs.json');
        const data = await response.json();
        if (data.songs && data.songs.length > 0) {
          setSongs(data.songs);
          setLoading(false);
        }
      } catch (error) {
        console.error('Failed to load songs:', error);
        setLoading(false);
      }
    };

    loadSongs();
  }, []);

  // Create audio element
  useEffect(() => {
    if (!audioRef.current) {
      audioRef.current = new Audio();
      audioRef.current.volume = 0.5; // Set initial volume to 50%
      audioRef.current.addEventListener('ended', handleNext);
    }

    return () => {
      if (audioRef.current) {
        audioRef.current.removeEventListener('ended', handleNext);
      }
    };
  }, []);

  // Load current song
  useEffect(() => {
    if (songs.length > 0 && audioRef.current) {
      const song = songs[currentSongIndex];
      const audioPath = song.url
        ? song.url
        : song.filename && /^https?:\/\//i.test(song.filename)
          ? song.filename
          : `/songs/${song.filename ?? ""}`;
      setAudioError("");
      audioRef.current.src = audioPath;
      setCurrentTime(0);
      setProgress([0]);
      
      // Update duration when metadata is loaded
      const handleLoadedMetadata = () => {
        if (audioRef.current) {
          const newDuration = audioRef.current.duration;
          setSongs(prevSongs => 
            prevSongs.map((s, idx) => 
              idx === currentSongIndex ? { ...s, duration: newDuration } : s
            )
          );
        }
      };

      const handleError = (e: any) => {
        console.error('Audio loading error:', e);
        if (/^https?:\/\//i.test(audioPath)) {
          setAudioError(`Unable to play internet audio: ${audioPath}`);
        } else {
          setAudioError(`Unable to play: ${audioPath}. Please ensure the file exists in 'public/songs/'.`);
        }
      };

      audioRef.current.addEventListener('loadedmetadata', handleLoadedMetadata);
      audioRef.current.addEventListener('error', handleError);
      
      return () => {
        if (audioRef.current) {
          audioRef.current.removeEventListener('loadedmetadata', handleLoadedMetadata);
          audioRef.current.removeEventListener('error', handleError);
        }
      };
    }
  }, [currentSongIndex, songs]);

  // Handle play/pause
  useEffect(() => {
    if (audioRef.current && songs.length > 0) {
      if (isPlaying) {
        // Create audio context to bypass autoplay restrictions
        const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
        
        audioRef.current.play().then(() => {
          setIsPlaying(true);
        }).catch(err => {
          console.error('Play error:', err);
          // Try to resume audio context
          if (audioContext.state === 'suspended') {
            audioContext.resume().then(() => {
              audioRef.current?.play();
            });
          }
        });
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, songs]);

  // Update volume
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume[0] / 100;
    }
  }, [volume]);

  // Update progress
  useEffect(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }

    if (isPlaying && audioRef.current && songs.length > 0) {
      intervalRef.current = setInterval(() => {
        if (audioRef.current) {
          setCurrentTime(audioRef.current.currentTime);
          const duration = songs[currentSongIndex]?.duration || audioRef.current.duration;
          if (duration) {
            setProgress([(audioRef.current.currentTime / duration) * 100]);
          }
        }
      }, 100);
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isPlaying, currentSongIndex, songs]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handlePlayPause = () => {
    enableAudio(); // Enable audio on first interaction
    setIsPlaying(!isPlaying);
  };

  const handleNext = () => {
    setCurrentSongIndex((prev) => (prev + 1) % songs.length);
    setCurrentTime(0);
    setProgress([0]);
  };

  const handlePrev = () => {
    setCurrentSongIndex((prev) => (prev - 1 + songs.length) % songs.length);
    setCurrentTime(0);
    setProgress([0]);
  };

  const handleProgressChange = (value: number[]) => {
    const newProgress = value[0];
    setProgress([newProgress]);
    if (audioRef.current && songs.length > 0) {
      const duration = songs[currentSongIndex]?.duration || 0;
      audioRef.current.currentTime = (newProgress / 100) * duration;
    }
  };

  if (loading || songs.length === 0) {
    return (
      <Card className="dashboard-widget">
        <div className="flex items-center justify-center p-8">
          <p className="text-sm text-muted-foreground">
            {loading ? 'Loading songs...' : 'No songs found. Upload songs to /public/songs/ folder and add them to songs.json'}
          </p>
        </div>
      </Card>
    );
  }

  const currentSong = songs[currentSongIndex];

  return (
    <Card className="dashboard-widget">
      {audioError && (
        <div className="mb-3 rounded-md border border-destructive/40 bg-destructive/5 p-3 text-sm text-destructive">
          {audioError}
        </div>
      )}
      <div className="flex items-center space-x-4">
        {/* Album Art Placeholder */}
        <div className="w-16 h-16 bg-gradient-primary rounded-lg flex items-center justify-center">
          <div className="text-2xl">🎵</div>
        </div>
        
        {/* Song Info */}
        <div className="flex-1 min-w-0">
          <div className="text-sm font-semibold text-foreground truncate">
            {currentSong.title}
          </div>
          <div className="text-xs text-muted-foreground truncate">
            {currentSong.artist}
          </div>
          <div className="text-xs text-muted-foreground truncate">
            {currentSong.album}
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mt-4 space-y-2">
        <Slider
          value={progress}
          onValueChange={handleProgressChange}
          max={100}
          step={0.1}
          className="w-full"
        />
        <div className="flex justify-between text-xs text-muted-foreground font-mono">
          <span>{formatTime(currentTime)}</span>
          <span>{formatTime(currentSong.duration)}</span>
        </div>
      </div>

      {/* Controls */}
      <div className="mt-4 flex items-center justify-center space-x-4">
        <Button
          variant="ghost"
          size="sm"
          onClick={handlePrev}
          className="h-8 w-8 p-0"
        >
          <SkipBack className="h-4 w-4" />
        </Button>
        
        <Button
          onClick={handlePlayPause}
          className="h-10 w-10 rounded-full"
        >
          {isPlaying ? (
            <Pause className="h-5 w-5" />
          ) : (
            <Play className="h-5 w-5 ml-0.5" />
          )}
        </Button>
        
        <Button
          variant="ghost"
          size="sm"
          onClick={handleNext}
          className="h-8 w-8 p-0"
        >
          <SkipForward className="h-4 w-4" />
        </Button>
      </div>

      {/* Volume */}
      <div className="mt-4 flex items-center space-x-2">
        <Volume2 className="h-4 w-4 text-muted-foreground" />
        <Slider
          value={volume}
          onValueChange={setVolume}
          max={100}
          step={1}
          className="flex-1"
        />
        <span className="text-xs text-muted-foreground w-8">
          {volume[0]}%
        </span>
      </div>

      {/* Song Counter */}
      <div className="mt-3 text-xs text-muted-foreground text-center">
        Song {currentSongIndex + 1} of {songs.length}
      </div>
    </Card>
  );
};
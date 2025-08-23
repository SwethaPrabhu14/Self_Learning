import { Play, Pause, SkipBack, SkipForward, Volume2 } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { useState } from 'react';

export const MediaPlayer = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState([75]);
  const [progress, setProgress] = useState([45]);

  const currentSong = {
    title: "Highway Dreams",
    artist: "Electric Roadtrip",
    album: "Journey Forward"
  };

  return (
    <Card className="dashboard-widget">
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
          onValueChange={setProgress}
          max={100}
          step={1}
          className="w-full"
        />
        <div className="flex justify-between text-xs text-muted-foreground font-mono">
          <span>2:34</span>
          <span>5:42</span>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-center space-x-4 mt-4">
        <Button variant="ghost" size="sm">
          <SkipBack className="h-4 w-4" />
        </Button>
        
        <Button
          variant="default"
          size="sm"
          onClick={() => setIsPlaying(!isPlaying)}
          className="h-10 w-10 rounded-full"
        >
          {isPlaying ? (
            <Pause className="h-4 w-4" />
          ) : (
            <Play className="h-4 w-4 ml-0.5" />
          )}
        </Button>
        
        <Button variant="ghost" size="sm">
          <SkipForward className="h-4 w-4" />
        </Button>
      </div>

      {/* Volume Control */}
      <div className="flex items-center space-x-2 mt-4">
        <Volume2 className="h-4 w-4 text-muted-foreground" />
        <Slider
          value={volume}
          onValueChange={setVolume}
          max={100}
          step={1}
          className="flex-1"
        />
        <span className="text-xs text-muted-foreground font-mono w-8">
          {volume[0]}
        </span>
      </div>
    </Card>
  );
};
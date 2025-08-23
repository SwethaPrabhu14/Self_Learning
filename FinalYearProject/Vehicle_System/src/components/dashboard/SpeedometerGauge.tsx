import { useEffect, useState } from 'react';

interface SpeedometerProps {
  speed: number;
  maxSpeed?: number;
}

export const SpeedometerGauge = ({ speed, maxSpeed = 180 }: SpeedometerProps) => {
  const [animatedSpeed, setAnimatedSpeed] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => setAnimatedSpeed(speed), 100);
    return () => clearTimeout(timer);
  }, [speed]);

  const percentage = Math.min((animatedSpeed / maxSpeed) * 100, 100);
  const rotation = (percentage / 100) * 240 - 120; // -120 to 120 degrees

  return (
    <div className="dashboard-widget relative w-64 h-64 flex items-center justify-center">
      {/* Outer ring */}
      <div className="absolute inset-4 border-4 border-muted rounded-full" />
      
      {/* Speed markings */}
      <div className="absolute inset-0">
        {Array.from({ length: 7 }, (_, i) => {
          const angle = -120 + (i * 40);
          const speedValue = (i * maxSpeed) / 6;
          return (
            <div
              key={i}
              className="absolute w-full h-full"
              style={{ transform: `rotate(${angle}deg)` }}
            >
              <div className="absolute top-6 left-1/2 transform -translate-x-1/2 w-0.5 h-6 bg-muted" />
              <div 
                className="absolute top-14 left-1/2 transform -translate-x-1/2 text-xs text-muted-foreground font-mono"
                style={{ transform: `rotate(${-angle}deg)` }}
              >
                {Math.round(speedValue)}
              </div>
            </div>
          );
        })}
      </div>

      {/* Needle */}
      <div
        className="absolute w-1 bg-primary origin-bottom transition-transform duration-700 ease-gauge"
        style={{
          height: '100px',
          transform: `translateX(-50%) rotate(${rotation}deg)`,
          boxShadow: '0 0 10px hsl(var(--primary))',
        }}
      />
      
      {/* Center dot */}
      <div className="absolute w-4 h-4 bg-primary rounded-full shadow-glow-primary" />
      
      {/* Speed display */}
      <div className="absolute bottom-16 text-center">
        <div className="text-3xl font-bold text-primary glow-text font-mono">
          {Math.round(animatedSpeed)}
        </div>
        <div className="text-sm text-muted-foreground">MPH</div>
      </div>
    </div>
  );
};
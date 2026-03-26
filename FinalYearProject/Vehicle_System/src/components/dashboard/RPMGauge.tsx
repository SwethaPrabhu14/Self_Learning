import { useEffect, useState } from 'react';

interface RPMGaugeProps {
  rpm: number;
  maxRPM?: number;
}

export const RPMGauge = ({ rpm, maxRPM = 8000 }: RPMGaugeProps) => {
  const [animatedRPM, setAnimatedRPM] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => setAnimatedRPM(rpm), 150);
    return () => clearTimeout(timer);
  }, [rpm]);

  const percentage = Math.min((animatedRPM / maxRPM) * 100, 100);
  const rotation = (percentage / 100) * 240 - 120;

  // Determine needle color based on RPM range
  const getNeedleColor = () => {
    if (percentage > 90) return 'hsl(var(--destructive))';
    if (percentage > 75) return 'hsl(var(--warning))';
    return 'hsl(var(--primary))';
  };

  return (
    <div className="dashboard-widget relative w-64 h-64 flex items-center justify-center">
      {/* Outer ring */}
      <div className="absolute inset-4 border-4 border-muted rounded-full" />
      
      {/* RPM markings */}
      <div className="absolute inset-0">
        {Array.from({ length: 9 }, (_, i) => {
          const angle = -120 + (i * 30);
          const rpmValue = (i * maxRPM) / 8;
          const isRedline = i >= 7;
          return (
            <div
              key={i}
              className="absolute w-full h-full"
              style={{ transform: `rotate(${angle}deg)` }}
            >
              <div className={`absolute top-6 left-1/2 transform -translate-x-1/2 w-0.5 h-6 ${
                isRedline ? 'bg-destructive' : 'bg-white'
              }`} />
              <div 
                className={`absolute top-14 left-1/2 transform -translate-x-1/2 text-xs font-mono ${
                  isRedline ? 'text-destructive' : 'text-muted-foreground'
                }`}
                style={{ transform: `rotate(${-angle}deg)` }}
              >
                {i}
              </div>
            </div>
          );
        })}
      </div>

      {/* Redline zone */}
      <div className="absolute inset-8 rounded-full">
        <div 
          className="absolute inset-0 rounded-full"
          style={{
            background: `conic-gradient(from ${120}deg, transparent 0deg, transparent 210deg, hsl(var(--destructive) / 0.2) 210deg, hsl(var(--destructive) / 0.2) 240deg, transparent 240deg)`
          }}
        />
      </div>

      {/* Needle */}
      <div
        className="absolute w-1 origin-bottom transition-all duration-700 ease-gauge"
        style={{
          height: '100px',
          backgroundColor: getNeedleColor(),
          transform: `translateX(-50%) rotate(${rotation}deg)`,
          boxShadow: `0 0 10px ${getNeedleColor()}`,
        }}
      />
      
      {/* Center dot */}
      <div className="absolute w-4 h-4 bg-primary rounded-full shadow-glow-primary" />
      
      {/* RPM display */}
      <div className="absolute bottom-16 text-center">
        <div className="text-2xl font-bold glow-text font-mono" style={{ color: getNeedleColor() }}>
          {Math.round(animatedRPM / 1000 * 10) / 10}
        </div>
        <div className="text-sm text-muted-foreground">x1000 RPM</div>
      </div>
    </div>
  );
};
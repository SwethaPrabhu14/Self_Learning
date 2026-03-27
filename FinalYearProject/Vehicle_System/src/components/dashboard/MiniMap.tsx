import { Navigation, MapPin, Compass } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { useState, useEffect } from 'react';

export const MiniMap = () => {
  const [location, setLocation] = useState({ lat: 28.7041, lng: 77.1025 });
  const [locationError, setLocationError] = useState<string | null>(null);

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          });
          setLocationError(null);
        },
        (error) => {
          console.warn('Geolocation error:', error);
          setLocationError('Location access denied');
          // Keep default location
        }
      );
    } else {
      setLocationError('Geolocation not supported');
    }
  }, []);

  return (
    <Card className="dashboard-widget h-64">
      <div className="h-full relative overflow-hidden rounded-lg bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-900">
        {/* Mock map background */}
        <div className="absolute inset-0">
          {/* Streets */}
          <div className="absolute top-1/2 left-0 w-full h-0.5 bg-slate-300 dark:bg-slate-600" />
          <div className="absolute top-0 left-1/2 w-0.5 h-full bg-slate-300 dark:bg-slate-600" />
          <div className="absolute top-1/4 left-0 w-3/4 h-0.5 bg-slate-400 dark:bg-slate-700" />
          <div className="absolute top-3/4 left-1/4 w-full h-0.5 bg-slate-400 dark:bg-slate-700" />
          
          {/* Buildings */}
          <div className="absolute top-6 left-6 w-8 h-6 bg-slate-400 dark:bg-slate-700 rounded-sm" />
          <div className="absolute top-16 right-8 w-6 h-8 bg-slate-400 dark:bg-slate-700 rounded-sm" />
          <div className="absolute bottom-16 left-12 w-10 h-6 bg-slate-400 dark:bg-slate-700 rounded-sm" />
          
          {/* Vehicle position (center) */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
            <div className="w-3 h-6 bg-primary rounded-full shadow-glow-primary" 
                 style={{ clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)' }} />
          </div>
        </div>
        
        {/* Compass */}
        <div className="absolute top-4 right-4">
          <div className="w-8 h-8 bg-white/80 dark:bg-card/80 rounded-full flex items-center justify-center border border-slate-300 dark:border-border">
            <Compass className="h-4 w-4 text-slate-800 dark:text-primary" />
          </div>
        </div>
        
        {/* Navigation info overlay */}
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-white/90 to-transparent dark:from-card/90 dark:to-transparent p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Navigation className="h-4 w-4 text-primary" />
            <span className="text-sm font-semibold text-slate-800 dark:text-foreground">
              {locationError ? 'Location Unavailable' : 'Current Location'}
            </span>
          </div>
          <div className="text-xs text-slate-600 dark:text-muted-foreground">
            {locationError ? locationError : `Lat: ${location.lat.toFixed(4)}, Lng: ${location.lng.toFixed(4)}`}
          </div>
          <div className="flex items-center justify-between mt-2 text-xs">
            <span className="text-slate-600 dark:text-muted-foreground">
              {locationError ? 'GPS Offline' : 'GPS Active'}
            </span>
            <span className="text-slate-600 dark:text-muted-foreground">
              {locationError ? '--' : 'Real-time'}
            </span>
          </div>
        </div>
      </div>
    </Card>
  );
};
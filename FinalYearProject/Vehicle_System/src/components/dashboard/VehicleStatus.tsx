import { Battery, Fuel, Thermometer, Navigation, Music, Wind } from 'lucide-react';
import { Card } from '@/components/ui/card';

interface VehicleStatusProps {
  fuelLevel: number;
  batteryLevel: number;
  temperature: number;
  odometer: number;
  tripDistance: number;
}

export const VehicleStatus = ({ 
  fuelLevel, 
  batteryLevel, 
  temperature,
  odometer,
  tripDistance 
}: VehicleStatusProps) => {
  const getFuelColor = () => {
    if (fuelLevel > 50) return 'text-success';
    if (fuelLevel > 25) return 'text-warning';
    return 'text-destructive';
  };

  const getTempColor = () => {
    if (temperature > 85) return 'text-destructive';
    if (temperature > 70) return 'text-warning';
    return 'text-success';
  };

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {/* Fuel Level */}
      <Card className="dashboard-widget">
        <div className="flex items-center space-x-3">
          <Fuel className={`h-6 w-6 ${getFuelColor()}`} />
          <div>
            <div className={`text-2xl font-bold ${getFuelColor()}`}>
              {fuelLevel}%
            </div>
            <div className="text-sm text-muted-foreground">Fuel</div>
          </div>
        </div>
        <div className="mt-2 w-full bg-white rounded-full h-2">
          <div 
            className={`h-full rounded-full transition-all duration-500 ${
              fuelLevel > 50 ? 'bg-success' : fuelLevel > 25 ? 'bg-warning' : 'bg-destructive'
            }`}
            style={{ width: `${fuelLevel}%` }}
          />
        </div>
      </Card>

      {/* Battery Level */}
      <Card className="dashboard-widget">
        <div className="flex items-center space-x-3">
          <Battery className="h-6 w-6 text-primary" />
          <div>
            <div className="text-2xl font-bold text-primary">
              {batteryLevel}%
            </div>
            <div className="text-sm text-muted-foreground">Battery</div>
          </div>
        </div>
        <div className="mt-2 w-full bg-white rounded-full h-2">
          <div 
            className="h-full bg-primary rounded-full transition-all duration-500"
            style={{ width: `${batteryLevel}%` }}
          />
        </div>
      </Card>

      {/* Temperature */}
      <Card className="dashboard-widget">
        <div className="flex items-center space-x-3">
          <Thermometer className={`h-6 w-6 ${getTempColor()}`} />
          <div>
            <div className={`text-2xl font-bold ${getTempColor()}`}>
              {temperature}°F
            </div>
            <div className="text-sm text-muted-foreground">Engine</div>
          </div>
        </div>
        <div className="flex items-center mt-1">
          <div className={`status-indicator ${getTempColor()}`} />
          <span className="ml-2 text-xs text-muted-foreground">
            {temperature > 85 ? 'Hot' : temperature > 70 ? 'Warm' : 'Normal'}
          </span>
        </div>
      </Card>

      {/* Trip Computer */}
      <Card className="dashboard-widget">
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Odometer</span>
            <span className="font-mono text-sm">{odometer.toLocaleString()} mi</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Trip A</span>
            <span className="font-mono text-sm">{tripDistance.toFixed(1)} mi</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Avg MPG</span>
            <span className="font-mono text-sm">32.5</span>
          </div>
        </div>
      </Card>
    </div>
  );
};
import { Thermometer, Wind, Snowflake, Sun } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { useState } from 'react';

export const ClimateControl = () => {
  const [temperature, setTemperature] = useState([72]);
  const [fanSpeed, setFanSpeed] = useState([3]);
  const [acOn, setAcOn] = useState(true);
  const [heatOn, setHeatOn] = useState(false);

  return (
    <Card className="dashboard-widget">
      <div className="space-y-4">
        {/* Temperature Display */}
        <div className="text-center">
          <div className="text-3xl font-bold text-primary glow-text">
            {temperature[0]}°F
          </div>
          <div className="text-sm text-muted-foreground">Target Temperature</div>
        </div>

        {/* Temperature Slider */}
        <div className="space-y-2">
          <Slider
            value={temperature}
            onValueChange={setTemperature}
            min={60}
            max={85}
            step={1}
            className="w-full"
          />
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>60°</span>
            <span>85°</span>
          </div>
        </div>

        {/* Climate Controls */}
        <div className="grid grid-cols-2 gap-2">
          <Button
            variant={acOn ? "default" : "outline"}
            size="sm"
            onClick={() => setAcOn(!acOn)}
            className="h-12"
          >
            <Snowflake className={`h-4 w-4 mr-2 ${acOn ? 'text-blue-300' : ''}`} />
            A/C
          </Button>
          
          <Button
            variant={heatOn ? "default" : "outline"}
            size="sm"
            onClick={() => setHeatOn(!heatOn)}
            className="h-12"
          >
            <Sun className={`h-4 w-4 mr-2 ${heatOn ? 'text-orange-300' : ''}`} />
            Heat
          </Button>
        </div>

        {/* Fan Speed */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Wind className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">Fan Speed</span>
            </div>
            <span className="text-sm font-mono">{fanSpeed[0]}</span>
          </div>
          <Slider
            value={fanSpeed}
            onValueChange={setFanSpeed}
            min={0}
            max={5}
            step={1}
            className="w-full"
          />
        </div>

        {/* Quick Controls */}
        <div className="grid grid-cols-3 gap-1 text-xs">
          <div className="text-center p-2 border border-border rounded">
            <div className="text-muted-foreground">Mode</div>
            <div className="font-semibold">Auto</div>
          </div>
          <div className="text-center p-2 border border-border rounded">
            <div className="text-muted-foreground">Zone</div>
            <div className="font-semibold">Driver</div>
          </div>
          <div className="text-center p-2 border border-border rounded">
            <div className="text-muted-foreground">Recirc</div>
            <div className="font-semibold">Off</div>
          </div>
        </div>
      </div>
    </Card>
  );
};